function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    
    if (lines.length < 2) {
        throw new Error('CSV file is empty or contains only headers');
    }

    // Detect delimiter (comma or semicolon)
    const delimiter = detectDelimiter(lines[0]);

    // Parse header
    const headers = lines[0].split(delimiter).map(h => h.trim().toLowerCase());
    
    // Validate required columns
    const requiredColumns = ['date', 'start', 'end', 'title', 'location', 'description'];
    const missingColumns = requiredColumns.filter(col => !headers.includes(col));
    
    if (missingColumns.length > 0) {
        throw new Error(`Missing required columns: ${missingColumns.join(', ')}. Expected: ${requiredColumns.join(', ')}`);
    }

    // Validate no extra unknown columns
    const unknownColumns = headers.filter(h => !requiredColumns.includes(h) && h !== '');
    if (unknownColumns.length > 0) {
        throw new Error(`Unknown columns found: ${unknownColumns.join(', ')}. Only these columns are supported: ${requiredColumns.join(', ')}`);
    }

    // Parse data rows
    const events = [];
    const errors = [];
    
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue; // Skip empty lines

        const values = parseCSVLine(line, delimiter);
        
        if (values.length !== headers.length) {
            errors.push(`Row ${i + 1}: Incorrect number of columns (expected ${headers.length}, got ${values.length})`);
            continue;
        }

        const event = {};
        headers.forEach((header, index) => {
            event[header] = values[index]?.trim() || '';
        });

        // Validate required fields are not empty
        if (!event.date || !event.start || !event.end || !event.title) {
            const missingFields = [];
            if (!event.date) missingFields.push('date');
            if (!event.start) missingFields.push('start');
            if (!event.end) missingFields.push('end');
            if (!event.title) missingFields.push('title');
            errors.push(`Row ${i + 1}: Missing required fields: ${missingFields.join(', ')}`);
            continue;
        }

        // Validate and parse date format (supports YYYY-MM-DD and DD-MM-YYYY)
        let parsedDate;
        try {
            parsedDate = parseDate(event.date);
            event.date = parsedDate; // Store in YYYY-MM-DD format
        } catch (error) {
            errors.push(`Row ${i + 1}: ${error.message}`);
            continue;
        }

        // Calculate duration
        try {
            const startTime = parseTime(event.start);
            const endTime = parseTime(event.end);
            event.duration = calculateDuration(startTime, endTime);

            // Validate duration is positive
            if (event.duration <= 0) {
                errors.push(`Row ${i + 1}: End time '${event.end}' must be after start time '${event.start}'`);
                continue;
            }

            // Validate reasonable duration (e.g., less than 24 hours)
            if (event.duration > 1440) {
                errors.push(`Row ${i + 1}: Duration exceeds 24 hours. Please check start time '${event.start}' and end time '${event.end}'`);
                continue;
            }
        } catch (error) {
            errors.push(`Row ${i + 1}: Error calculating duration - ${error.message}`);
            continue;
        }

        events.push(event);
    }

    // If there are errors but no valid events, throw error with all issues
    if (events.length === 0 && errors.length > 0) {
        console.error('CSV parsing failed - No valid events found:', errors);
        throw new Error(`No valid events found. Issues:\n${errors.slice(0, 5).join('\n')}${errors.length > 5 ? `\n...and ${errors.length - 5} more errors` : ''}`);
    }

    // If there are some valid events but also errors, log warnings
    if (errors.length > 0) {
        console.warn(`CSV parsing completed with ${events.length} valid event(s) and ${errors.length} error(s):`);
        errors.forEach(error => console.warn(`  - ${error}`));
    }

    return events;
}

function detectDelimiter(headerLine) {
    // Count occurrences of comma and semicolon
    const commaCount = (headerLine.match(/,/g) || []).length;
    const semicolonCount = (headerLine.match(/;/g) || []).length;
    
    // Return the delimiter with more occurrences
    return semicolonCount > commaCount ? ';' : ',';
}

function parseCSVLine(line, delimiter = ',') {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === delimiter && !inQuotes) {
            values.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    
    values.push(current.trim());
    return values;
}

function parseDate(dateStr) {
    // Support both YYYY-MM-DD and DD-MM-YYYY formats with - or / as separator
    const isoRegex = /^\d{4}[-\/]\d{2}[-\/]\d{2}$/;
    const europeanRegex = /^\d{2}[-\/]\d{2}[-\/]\d{4}$/;
    
    let year, month, day;
    
    // Detect separator (- or /)
    const separator = dateStr.includes('/') ? '/' : '-';
    
    if (isoRegex.test(dateStr)) {
        // YYYY-MM-DD or YYYY/MM/DD format
        [year, month, day] = dateStr.split(separator).map(Number);
    } else if (europeanRegex.test(dateStr)) {
        // DD-MM-YYYY or DD/MM/YYYY format
        [day, month, year] = dateStr.split(separator).map(Number);
    } else {
        throw new Error(`Invalid date format '${dateStr}'. Expected format: YYYY-MM-DD, DD-MM-YYYY, YYYY/MM/DD, or DD/MM/YYYY (e.g., 2025-12-31 or 31/12/2025)`);
    }
    
    // Validate date values
    if (year < 1900 || year > 2100) {
        throw new Error(`Invalid year in date '${dateStr}'. Year must be between 1900 and 2100.`);
    }
    
    if (month < 1 || month > 12) {
        throw new Error(`Invalid month in date '${dateStr}'. Month must be between 01 and 12.`);
    }
    
    if (day < 1 || day > 31) {
        throw new Error(`Invalid day in date '${dateStr}'. Day must be between 01 and 31.`);
    }
    
    // Create date object and validate it's a real date
    const dateObj = new Date(year, month - 1, day);
    
    if (dateObj.getFullYear() !== year || 
        dateObj.getMonth() !== month - 1 || 
        dateObj.getDate() !== day) {
        throw new Error(`Invalid date '${dateStr}'. Please use a valid calendar date.`);
    }
    
    // Return in ISO format (YYYY-MM-DD)
    const paddedMonth = String(month).padStart(2, '0');
    const paddedDay = String(day).padStart(2, '0');
    return `${year}-${paddedMonth}-${paddedDay}`;
}

function parseTime(timeStr) {
    // Support 24-hour (HH:MM or HH:MM:SS) and 12-hour (HH:MM AM/PM or HH:MM:SS AM/PM) formats
    const timeStr24Regex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/;
    const timeStr12Regex = /^(0?[1-9]|1[0-2]):[0-5][0-9](:[0-5][0-9])?\s*(AM|PM|am|pm)$/;
    
    let hours, minutes;
    
    if (timeStr24Regex.test(timeStr.trim())) {
        // 24-hour format: HH:MM or HH:MM:SS
        const parts = timeStr.trim().split(':');
        hours = parseInt(parts[0], 10);
        minutes = parseInt(parts[1], 10);
        // Ignore seconds if present (parts[2])
    } else if (timeStr12Regex.test(timeStr.trim())) {
        // 12-hour format: HH:MM AM/PM or HH:MM:SS AM/PM
        const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(:\d{2})?\s*(AM|PM|am|pm)$/);
        if (match) {
            hours = parseInt(match[1], 10);
            minutes = parseInt(match[2], 10);
            const period = match[4].toUpperCase();
            // Ignore seconds if present (match[3])
            
            // Convert to 24-hour format
            if (period === 'AM') {
                if (hours === 12) {
                    hours = 0; // 12 AM is 00:00
                }
            } else { // PM
                if (hours !== 12) {
                    hours += 12; // 1 PM is 13:00, but 12 PM stays 12:00
                }
            }
        } else {
            throw new Error(`Invalid time format: ${timeStr}`);
        }
    } else {
        throw new Error(`Invalid time format '${timeStr}'. Expected format: HH:MM or HH:MM:SS (24-hour) or HH:MM AM/PM (12-hour), e.g., 14:30, 14:30:00, or 2:30 PM`);
    }
    
    if (isNaN(hours) || isNaN(minutes)) {
        throw new Error(`Invalid time values: ${timeStr}`);
    }
    
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        throw new Error(`Time out of range: ${timeStr}`);
    }
    
    return { hours, minutes };
}

function calculateDuration(startTime, endTime) {
    const startMinutes = startTime.hours * 60 + startTime.minutes;
    const endMinutes = endTime.hours * 60 + endTime.minutes;
    return endMinutes - startMinutes;
}

function generateSampleCSV() {
    const sampleData = `date,start,end,title,location,description
2025-12-15,09:00,10:30,Team Meeting,Conference Room A,Monthly team sync and planning session
2025-12-16,14:00,15:00,Client Presentation,Virtual - Zoom,Q4 results presentation for client
2025-12-20,10:00,12:00,Workshop,Training Center,Product training workshop for new features`;

    const blob = new Blob([sampleData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_events.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

export { parseCSV, generateSampleCSV };
