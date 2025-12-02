import React, { useState } from 'react';
import { generateICS, generateBatchICS } from '../utils/icsGenerator';
import { parseCSV, generateSampleCSV } from '../utils/csvParser';

const EventForm = ({ eventDetails, onEventDetailsChange }) => {
    const [activeTab, setActiveTab] = useState('single');
    const [title, setTitle] = useState(eventDetails.title);
    const [date, setDate] = useState(eventDetails.date);
    const [time, setTime] = useState(eventDetails.time);
    const [description, setDescription] = useState(eventDetails.description);
    const [location, setLocation] = useState('');
    const [duration, setDuration] = useState(90); // Default value of 90 minutes
    const [csvFile, setCsvFile] = useState(null);
    const [uploadStatus, setUploadStatus] = useState('');
    const [isDragging, setIsDragging] = useState(false);

    const handleDownload = () => {
       generateICS(title, description, location, date, time, duration);
    };

    const processCSVFile = (file) => {
        if (!file) return;

        // Validate file type
        if (!file.name.endsWith('.csv')) {
            setUploadStatus('❌ Please upload a CSV file');
            setTimeout(() => setUploadStatus(''), 3000);
            return;
        }

        setCsvFile(file);
        setUploadStatus('Processing...');

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const csvText = event.target.result;
                const events = parseCSV(csvText);
                
                if (events.length === 0) {
                    setUploadStatus('❌ No valid events found in CSV');
                    return;
                }

                setUploadStatus(`✅ Successfully parsed ${events.length} event(s)`);
                
                // Generate ICS file for all events
                generateBatchICS(events);
                
                // Reset file input
                setTimeout(() => {
                    setCsvFile(null);
                    setUploadStatus('');
                }, 3000);
            } catch (error) {
                setUploadStatus(`❌ Error: ${error.message}`);
                setTimeout(() => {
                    setUploadStatus('');
                }, 5000);
            }
        };

        reader.onerror = () => {
            setUploadStatus('❌ Error reading file');
            setTimeout(() => setUploadStatus(''), 3000);
        };

        reader.readAsText(file);
    };

    const handleCSVUpload = (e) => {
        const file = e.target.files[0];
        processCSVFile(file);
        e.target.value = '';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        processCSVFile(file);
    };

    const handleSampleDownload = () => {
        generateSampleCSV();
    };
    return (
        <div style={{ minHeight: '500px' }}>
            <div className="tabs">
                <button 
                    className={`tab ${activeTab === 'single' ? 'active' : ''}`}
                    onClick={() => setActiveTab('single')}
                >
                    📅 Create Single Event
                </button>
                <button 
                    className={`tab ${activeTab === 'csv' ? 'active' : ''}`}
                    onClick={() => setActiveTab('csv')}
                >
                    📊 Create from CSV
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'single' && (
                    <form onSubmit={(e) => { e.preventDefault(); handleDownload(); }}>
                        <div>
                            <label>📅 Event Title</label>
                            <input 
                                type="text" 
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)} 
                                placeholder="Enter event title"
                                required 
                            />
                        </div>
                        <div className="form-row">
                            <div>
                                <label>📆 Date</label>
                                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                            </div>
                            <div>
                                <label>🕐 Time</label>
                                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                            </div>
                        </div>
                        <div>
                            <label>⏱️ Duration (minutes)</label>
                            <input 
                                type="number" 
                                value={duration} 
                                onChange={(e) => setDuration(e.target.value)} 
                                placeholder="90"
                                min="1"
                                required 
                            />
                        </div>
                        <div>
                            <label>📍 Location</label>
                            <input 
                                type="text" 
                                value={location} 
                                onChange={(e) => setLocation(e.target.value)} 
                                placeholder="Enter event location"
                                required
                            />
                        </div>
                        <div>
                            <label>📝 Description</label>
                            <textarea 
                                className="description-field" 
                                value={description} 
                                onChange={(e) => setDescription(e.target.value)} 
                                placeholder="Add event details and description"
                                required
                            ></textarea>
                        </div>
                        <button type="submit">📥 Download Calendar Event</button>
                    </form>
                )}

                {activeTab === 'csv' && (
                    <div className="csv-upload-section">
                        <h3>📊 Batch Upload via CSV</h3>
                        <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
                            Upload a CSV file with multiple events to generate a batch calendar file.
                        </p>
                        
                        <div style={{ marginBottom: '20px' }}>
                            <label 
                                htmlFor="csv-upload"
                                className="upload-button"
                            >
                                📤 Convert CSV File
                            </label>
                            <input
                                id="csv-upload"
                                type="file"
                                accept=".csv"
                                onChange={handleCSVUpload}
                                style={{ display: 'none' }}
                            />
                        </div>

                        <div>
                            <button 
                                type="button" 
                                onClick={handleSampleDownload}
                                className="sample-button"
                            >
                                📄 Download Sample CSV
                            </button>
                        </div>

                        {uploadStatus && (
                            <div className={`upload-status ${uploadStatus.includes('✅') ? 'success' : 'error'}`}>
                                {uploadStatus}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventForm;