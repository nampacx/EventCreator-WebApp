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
        throw new Error(`Missing required columns: ${missingColumns.join(', ')}`);
    }

    // Parse data rows
    const events = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue; // Skip empty lines

        const values = parseCSVLine(line, delimiter);
        
        if (values.length !== headers.length) {
            console.warn(`Row ${i + 1} has incorrect number of columns, skipping`);
            continue;
        }

        const event = {};
        headers.forEach((header, index) => {
            event[header] = values[index];
        });

        // Validate event data
        if (!event.date || !event.start || !event.end || !event.title) {
            console.warn(`Row ${i + 1} missing required fields, skipping`);
            continue;
        }

        // Calculate duration
        const startTime = parseTime(event.start);
        const endTime = parseTime(event.end);
        event.duration = calculateDuration(startTime, endTime);

        events.push(event);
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

function parseTime(timeStr) {
    // Expected format: HH:MM
    const [hours, minutes] = timeStr.split(':').map(Number);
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
