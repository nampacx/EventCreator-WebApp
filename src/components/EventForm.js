import React, { useState } from 'react';
import { generateICS } from '../utils/icsGenerator';

const EventForm = ({ eventDetails, onEventDetailsChange }) => {
    const [title, setTitle] = useState(eventDetails.title);
    const [date, setDate] = useState(eventDetails.date);
    const [time, setTime] = useState(eventDetails.time);
    const [description, setDescription] = useState(eventDetails.description);
    const [location, setLocation] = useState('');
    const [duration, setDuration] = useState(90); // Default value of 90 minutes

    const handleDownload = () => {
       generateICS(title, description, location, date, time, duration);
    };

    return (
        <div>
            <form onSubmit={(e) => { e.preventDefault(); handleDownload(); }}>
                <div>
                    <label>Event Title:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div>
                    <label>Date:</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div>
                    <label>Time:</label>
                    <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                </div>
                <div>
                    <label>Duration (min):</label>
                    <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} required />
                </div>
                <div>
                    <label>Location:</label>
                    <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required/>
                </div>
                <div>
                    <label>Description:</label>
                    <textarea className="description-field" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                </div>
                <button type="submit">Download ICS</button>
            </form>
        </div>
    );
};

export default EventForm;