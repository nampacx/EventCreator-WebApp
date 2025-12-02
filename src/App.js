import React, { useState } from 'react';
import EventForm from './components/EventForm';
import Impressum from './components/Impressum';
import PrivacyPolicy from './components/PrivacyPolicy';
import './App.css'; // Import the CSS file

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [eventDetails, setEventDetails] = useState({
        title: '',
        date: '',
        time: '',
        description: ''
    });

    const handleEventDetailsChange = (details) => {
        setEventDetails(details);
    };

    const renderPage = () => {
        switch(currentPage) {
            case 'impressum':
                return <Impressum />;
            case 'privacy':
                return <PrivacyPolicy />;
            default:
                return (
                    <>
                        <h1>Create Event</h1>
                        <EventForm eventDetails={eventDetails} onEventDetailsChange={handleEventDetailsChange} />
                    </>
                );
        }
    };

    return (
        <div className="app-container">
            <div className="card">
                {renderPage()}
            </div>
            <footer className="footer">
                <button onClick={() => setCurrentPage('home')} className="footer-link">Home</button>
                {' | '}
                <button onClick={() => setCurrentPage('impressum')} className="footer-link">Impressum</button>
                {' | '}
                <button onClick={() => setCurrentPage('privacy')} className="footer-link">Privacy Policy</button>
            </footer>
        </div>
    );
};

export default App;