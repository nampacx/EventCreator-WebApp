import React, { useState } from 'react';
import EventForm from './components/EventForm';
import './App.css'; // Import the CSS file

const App = () => {
    const [eventDetails, setEventDetails] = useState({
        title: '',
        date: '',
        time: '',
        description: ''
    });

    const handleEventDetailsChange = (details) => {
        setEventDetails(details);
    };

    return (
        <div className="card"> {/* Apply the card class */}
            <h1>Create Event</h1>
            <EventForm eventDetails={eventDetails} onEventDetailsChange={handleEventDetailsChange} />
        </div>
    );
};

export default App;