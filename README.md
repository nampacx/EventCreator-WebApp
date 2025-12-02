# 📅 Event Creator Web App

<div align="center">

![React](https://img.shields.io/badge/React-17.0.2-61DAFB?logo=react&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue.svg)
![Static Web App](https://img.shields.io/badge/Azure-Static%20Web%20App-0078D4?logo=microsoftazure&logoColor=white)

A modern, user-friendly React application for creating calendar events and downloading them as ICS (iCalendar) files. Perfect for quickly generating calendar invites that work with all major calendar applications.

[Features](#-features) • [Demo](#-demo) • [Getting Started](#-getting-started) • [Deployment](#-deployment) • [Contributing](#-contributing)

</div>

---

## 🌟 Features

- **📝 Intuitive Event Creation** - Simple form interface for creating calendar events
- **📤 Bulk CSV Import** - Upload CSV files to create multiple events at once
- **⏰ Comprehensive Event Details** - Support for:
  - Event title and description
  - Date and time selection
  - Location information
  - Custom duration (in minutes)
- **💾 ICS File Generation** - Automatically generates standards-compliant iCalendar files
- **📱 Universal Compatibility** - Works with all major calendar applications:
  - Google Calendar
  - Apple Calendar
  - Microsoft Outlook
  - Any iCalendar-compatible application
- **🎨 Clean UI** - Modern, responsive design with card-based layout and tabbed navigation
- **⚖️ Legal Compliance** - Includes Impressum and Privacy Policy pages for EU compliance
- **🔒 Privacy-First** - All processing happens client-side, no data is stored or transmitted
- **☁️ Azure Static Web App Ready** - Configured for seamless deployment to Azure

## 🎯 Demo

Create events in seconds with an easy-to-use interface:

**Single Event:**
1. Enter your event details in the form
2. Click "Download ICS"
3. Import the file into your favorite calendar app

**Bulk Import:**
1. Switch to the "Import from CSV" tab
2. Upload a CSV file with multiple events
3. Download all events as a single ICS file

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nampacx/EventCreator-WebApp.git
   cd EventCreator-WebApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:3000` to see the application in action.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production to the `build` folder
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 📁 Project Structure

```
EventCreator-WebApp
├── public/
│   ├── index.html              # Main HTML template
│   ├── manifest.json           # PWA manifest
│   └── robots.txt              # SEO robots file
├── src/
│   ├── components/
│   │   ├── EventForm.js        # Event creation form component with tabs
│   │   ├── Impressum.js        # Legal notice page (EU compliance)
│   │   └── PrivacyPolicy.js    # Privacy policy page (GDPR compliance)
│   ├── utils/
│   │   ├── csvParser.js        # CSV file parsing utility
│   │   └── icsGenerator.js     # ICS file generation utility
│   ├── App.js                  # Main application component with routing
│   ├── App.css                 # Application styles
│   └── index.js                # React entry point
├── sample_events.csv           # Example CSV file for bulk import
├── sample_events2.csv          # Additional example CSV file
├── staticwebapp.config.json    # Azure Static Web App configuration
├── package.json                # Project dependencies and scripts
└── README.md                   # This file
```

## 🛠️ Technology Stack

- **Frontend Framework:** React 17.0.2
- **Build Tool:** Create React App / react-scripts
- **Hosting:** Azure Static Web Apps
- **Standards:** iCalendar (RFC 5545)

## 🌐 Deployment

### Azure Static Web Apps

This application is configured for deployment to Azure Static Web Apps with the included `staticwebapp.config.json`.

**Quick Deploy:**

1. Push your code to GitHub
2. Create a new Static Web App in Azure Portal
3. Connect your repository
4. Azure will automatically build and deploy your app

**Build Configuration:**
- **App location:** `/`
- **API location:** *(leave empty)*
- **Output location:** `build`

### Other Platforms

The app can be deployed to any static hosting service:
## 📝 How It Works

### ICS File Generation

The app generates RFC 5545 compliant iCalendar files with:
- Unique event identifiers (UID)
- Timestamps in ISO format
- Start and end times based on user-selected duration
- Event metadata (title, description, location)

### File Structure

Generated ICS files include:
- `VCALENDAR` wrapper with version 2.0
- `VEVENT` with all event properties
- Proper timestamp formatting (UTC)
- Automatic filename sanitization

### CSV Import Format

For bulk event creation, use a CSV file with the following columns:
- `title` - Event title
- `date` - Event date (YYYY-MM-DD)
- `time` - Event start time (HH:MM)
- `description` - Event description
- `location` - Event location
- `duration` - Duration in minutes

### Ideas for Contribution

- 🌍 Add internationalization (i18n)
- 🎨 Enhance UI/UX with more styling options
- ♻️ Add recurring event support
- 👥 Support for multiple attendees
- 📧 Email reminder configuration
- 🔔 Browser notification integration
- 📊 CSV export functionality
- 🎨 Custom event templates
- 📥 Drag-and-drop CSV uploada is collected or stored
### File Structure

Generated ICS files include:
- `VCALENDAR` wrapper with version 2.0
- `VEVENT` with all event properties
- Proper timestamp formatting (UTC)
- Automatic filename sanitization

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contribution

- 🌍 Add internationalization (i18n)
- 🎨 Enhance UI/UX with more styling options
- ♻️ Add recurring event support
- 👥 Support for multiple attendees
- 📧 Email reminder configuration
- 🔔 Browser notification integration

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The web framework used
- [iCalendar RFC 5545](https://datatracker.ietf.org/doc/html/rfc5545) - ICS format specification
- [Azure Static Web Apps](https://azure.microsoft.com/services/app-service/static/) - Hosting platform

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the iCalendar specification for format details

---

<div align="center">

Made with ❤️ for easy event creation

**[⬆ back to top](#-event-creator-web-app)**

</div>