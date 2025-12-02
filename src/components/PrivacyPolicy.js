import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="legal-page">
            <h1>Privacy Policy (Datenschutzerklärung)</h1>
            
            <h2>1. Data Protection at a Glance</h2>
            
            <h3>General Information</h3>
            <p>
                The following information provides a simple overview of what happens to your personal data 
                when you visit this website.
            </p>

            <h2>2. Data Collection on This Website</h2>
            
            <h3>Who is responsible for data collection on this website?</h3>
            <p>
                Data processing on this website is carried out by the website operator. You can find their 
                contact details in the Impressum of this website.
            </p>

            <h3>How do we collect your data?</h3>
            <p>
                <strong>No personal data is collected or stored by this website.</strong> This service processes 
                all data locally in your browser. The event information you enter is:
            </p>
            <ul>
                <li>Processed entirely client-side (in your browser)</li>
                <li>Never transmitted to our servers</li>
                <li>Never stored in any database</li>
                <li>Only used to generate the ICS calendar file you download</li>
            </ul>

            <h3>What do we use your data for?</h3>
            <p>
                We do not collect or process any personal data. All calendar event creation happens locally 
                in your browser.
            </p>

            <h3>What rights do you have regarding your data?</h3>
            <p>
                Since no personal data is collected, stored, or processed by this website, there is no data 
                to access, correct, or delete. You have full control over any information you enter, as it 
                remains only in your browser.
            </p>

            <h2>3. Hosting</h2>
            <p>
                This website is hosted externally. The hosting provider may collect technical data in server 
                logs, including:
            </p>
            <ul>
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Date and time of access</li>
                <li>Referrer URL</li>
            </ul>
            <p>
                This data is collected for technical reasons and to ensure the security and stability of the 
                service. It is not used for personal identification or tracking purposes.
            </p>

            <h2>4. Cookies</h2>
            <p>
                This website does not use cookies or any tracking technologies.
            </p>

            <h2>5. Third-Party Services</h2>
            <p>
                This website does not integrate any third-party services, analytics tools, or external content 
                that would collect personal data.
            </p>

            <h2>6. Your Rights</h2>
            <p>
                Under the GDPR, you have the following rights:
            </p>
            <ul>
                <li>Right to information (Art. 15 GDPR)</li>
                <li>Right to rectification (Art. 16 GDPR)</li>
                <li>Right to erasure (Art. 17 GDPR)</li>
                <li>Right to restriction of processing (Art. 18 GDPR)</li>
                <li>Right to data portability (Art. 20 GDPR)</li>
                <li>Right to object (Art. 21 GDPR)</li>
            </ul>
            <p>
                Since this website does not collect personal data, these rights do not practically apply. 
                However, if you have any questions, please contact us via the Impressum.
            </p>

            <h2>7. Updates to This Privacy Policy</h2>
            <p>
                This privacy policy may be updated from time to time. The current version is always available 
                on this page.
            </p>
            
            <p><em>Last updated: December 2025</em></p>
        </div>
    );
};

export default PrivacyPolicy;
