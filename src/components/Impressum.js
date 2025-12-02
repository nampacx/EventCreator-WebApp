import React from 'react';

const Impressum = () => {
    return (
        <div className="legal-page">
            <h1>Impressum</h1>
            <p><strong>Information according to § 5 TMG:</strong></p>
            
            <h2>Contact</h2>
            <p>
                [Your Full Name]<br />
                [Your Street Address]<br />
                [Postal Code] [City]<br />
                [Country]
            </p>
            
            <h2>Contact Information</h2>
            <p>
                Email: [your-email@example.com]<br />
            </p>

            <h2>Nature of Service</h2>
            <p>
                This website provides a free, non-commercial service for creating ICS calendar event files. 
                No commercial interests are pursued through this service.
            </p>

            <h2>Disclaimer</h2>
            <h3>Liability for Content</h3>
            <p>
                The content of our pages has been created with the utmost care. However, we cannot guarantee 
                the accuracy, completeness, or timeliness of the content. As a service provider, we are 
                responsible for our own content on these pages according to § 7 Abs.1 TMG.
            </p>

            <h3>Liability for Links</h3>
            <p>
                Our website contains links to external third-party websites over whose content we have no 
                influence. Therefore, we cannot assume any liability for this external content. The respective 
                provider or operator of the pages is always responsible for the content of the linked pages.
            </p>
        </div>
    );
};

export default Impressum;
