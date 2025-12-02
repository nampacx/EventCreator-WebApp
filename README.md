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
- **🎨 Clean UI** - Modern, responsive design with card-based layout
- **☁️ Azure Static Web App Ready** - Configured for seamless deployment to Azure

## 🎯 Demo

Create events in seconds with an easy-to-use interface:
1. Enter your event details
2. Click "Download ICS"
3. Import the file into your favorite calendar app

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
│   │   └── EventForm.js        # Event creation form component
│   ├── utils/
│   │   └── icsGenerator.js     # ICS file generation utility
│   ├── App.js                  # Main application component
│   ├── App.css                 # Application styles
│   └── index.js                # React entry point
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

```bash
npm run build
```

Then deploy the `build` folder to your hosting provider (Netlify, Vercel, GitHub Pages, etc.).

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