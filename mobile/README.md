# LocalGrid Watch - Mobile App

React Native mobile application for LocalGrid Watch, providing load reduction alerts, anonymous reporting, and educational content for South African communities affected by load reduction.

## Features

- **Feeder-Specific Alerts**: Real-time load reduction notifications based on your location/feeder zone
- **Anonymous Reporting**: Secure, anonymous reporting of infrastructure issues (illegal connections, meter tampering, etc.)
- **Educational Hub**: Information about smart meters and solutions to load reduction
- **Offline Support**: Critical alerts available even without internet connection
- **Push Notifications**: Get notified immediately when load reduction affects your area

## Tech Stack

- **React Native** with Expo
- **Firebase** (Firestore, Authentication, Cloud Messaging)
- **React Navigation** for navigation
- **Expo Location** for geolocation
- **Expo Notifications** for push notifications

## Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator / Physical device
- Firebase project configured

## Installation

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Copy your Firebase configuration
   - Update `src/services/firebase.js` with your Firebase config
   - Update `app.json` with your Expo project ID

4. Start the development server:
```bash
npm start
```

5. Run on your device:
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or press `i` for iOS simulator, `a` for Android emulator

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.js
│   │   ├── AlertsScreen.js
│   │   ├── ReportScreen.js
│   │   ├── EducationScreen.js
│   │   └── ReportDetailScreen.js
│   ├── services/         # API and service layer
│   │   ├── firebase.js
│   │   ├── notifications.js
│   │   ├── feederService.js
│   │   └── reportService.js
│   └── components/       # Reusable components
├── assets/               # Images, icons, fonts
├── App.js               # Main app component
├── app.json             # Expo configuration
└── package.json         # Dependencies
```

## Key Features Implementation

### Feeder Detection
The app uses location services to determine which feeder zone the user is in. Feeder zones are mapped to specific geographic areas.

### Anonymous Reporting
All reports are submitted without any user identification. Location data is optional and can be provided manually or automatically (with permission).

### Push Notifications
Users receive push notifications when:
- Load reduction is scheduled for their feeder
- Load reduction becomes active
- Important updates are available

## Configuration

### Firebase Setup
1. Create a Firebase project
2. Enable Firestore Database
3. Enable Cloud Messaging
4. Add your app to Firebase (iOS/Android)
5. Download configuration files and update `firebase.js`

### Expo Configuration
Update `app.json` with:
- Your Expo project ID
- App name and slug
- Bundle identifiers (iOS/Android)
- Icon and splash screen paths

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Or use EAS Build:
```bash
eas build --platform ios
eas build --platform android
```

## Environment Variables

Create a `.env` file in the mobile directory:
```
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
```

## Troubleshooting

### Firebase not initializing
- Check that your Firebase config is correct
- Ensure Firestore is enabled in Firebase console
- Verify network connectivity

### Notifications not working
- Check device permissions for notifications
- Verify Expo push token is being generated
- Check Firebase Cloud Messaging setup

### Location not working
- Ensure location permissions are granted
- Check device location services are enabled
- For iOS, update Info.plist with location usage descriptions

## Development

### Running on Physical Device
1. Install Expo Go from App Store/Play Store
2. Start the dev server: `npm start`
3. Scan QR code with Expo Go

### Debugging
- Use React Native Debugger
- Enable remote debugging in Expo Go
- Check Metro bundler logs

## Contributing

This is a NEMISA Discothon 2025 submission. For contributions, please follow the project guidelines.

## License

Proprietary - NEMISA Discothon 2025 Submission

## Team

- **Solomon Makuwa** - Profile Creator
- **Siphosethu Sbaarbooi** - Developer

