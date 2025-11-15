# LocalGrid Watch

A community-driven digital platform comprising a mobile app and web dashboard, specifically designed for the 1.69 million South Africans in areas affected by load reduction.

## Project Overview

LocalGrid Watch addresses the information gap and infrastructure crisis affecting communities experiencing load reduction. The platform provides:

1. **Feeder-Specific Load Reduction Alerts** - Real-time notifications for affected areas
2. **Anonymous, Secure Community Reporting** - Safe way to report infrastructure issues
3. **Educational Hub** - Information about smart meters and solutions

## Team

- **Solomon Makuwa** - Profile Creator
- **Siphosethu Sbaarbooi** - Developer

## Project Structure

```
LocalGrid Watch/
├── mobile/          # React Native mobile app (see mobile/README.md)
│   ├── src/
│   │   ├── screens/     # Screen components
│   │   ├── services/    # API and service layer
│   │   └── components/  # Reusable components
│   ├── App.js
│   └── package.json
├── web/            # React web dashboard (see web/README.md)
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   └── services/    # API and service layer
│   ├── index.html
│   └── package.json
├── .gitignore      # Git ignore rules
└── README.md       # This file
```

For detailed setup instructions, see:
- [Mobile App README](mobile/README.md)
- [Web Dashboard README](web/README.md)

## Tech Stack

- **Mobile**: React Native with Expo
- **Web**: React with Vite
- **Backend**: Firebase (Firestore, Authentication, Cloud Functions)
- **Notifications**: Firebase Cloud Messaging + SMS Gateway integration

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Firebase account and project
- Expo CLI (for mobile development)

### Mobile App Setup

```bash
cd mobile
npm install
npm start
```

### Web Dashboard Setup

```bash
cd web
npm install
npm run dev
```

### Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com
2. Copy `firebase/config.example.js` to `firebase/config.js`
3. Add your Firebase configuration

## Features

### Mobile App
- Feeder-based load reduction alerts
- Anonymous incident reporting
- Educational content about smart meters
- Offline support for critical alerts

### Web Dashboard
- Admin panel for managing alerts
- Report management and validation
- Analytics and insights
- User engagement metrics

## Business Model

- **Primary Revenue**: Grant funding, CSR partnerships
- **Future Potential**: Licensing platform and data insights to Eskom/municipalities

## Development

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "LocalGrid Watch"
   ```

2. **Set up Firebase**
   - Create a Firebase project
   - Enable Firestore Database
   - Enable Cloud Messaging
   - Update Firebase config in both `mobile/src/services/firebase.js` and `web/src/services/firebase.js`

3. **Run Mobile App**
   ```bash
   cd mobile
   npm install
   npm start
   ```

4. **Run Web Dashboard**
   ```bash
   cd web
   npm install
   npm run dev
   ```

## Contributing

This is a NEMISA Discothon 2025 submission. For questions or contributions, please contact the team.

## License

Proprietary - NEMISA Discothon 2025 Submission

## Contact

**Team SWITCH**
- Project: LocalGrid Watch
- Event: NEMISA Discothon 2025
- Date: November 15, 2025

