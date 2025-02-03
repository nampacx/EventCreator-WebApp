# My React Event App

This is a simple React application that allows users to create events and download them as ICS (iCalendar) files.

## Project Structure

```
my-react-event-app
├── public
│   ├── index.html        # Main HTML file
├── src
│   ├── components
│   │   └── EventForm.js  # Component for event creation
│   ├── utils
│   │   └── icsGenerator.js # Utility for generating ICS files
│   ├── App.js            # Main application component
│   ├── index.js          # Entry point for the React application
├── package.json          # npm configuration file
├── .gitignore            # Git ignore file
└── README.md             # Project documentation
```

## Features

- Create events by entering the title, date, time, and description.
- Download the created event as an ICS file.

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd my-react-event-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the application:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage

- Fill in the event details in the form provided.
- Click the "Download ICS" button to download your event as an ICS file.

## License

This project is licensed under the MIT License.