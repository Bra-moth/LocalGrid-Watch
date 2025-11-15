# LocalGrid Watch - Web Dashboard

Admin web dashboard for LocalGrid Watch, providing management tools for alerts, reports, analytics, and user engagement metrics.

## Features

- **Dashboard Overview**: Real-time statistics and key metrics
- **Alerts Management**: Create, edit, and manage load reduction alerts
- **Reports Management**: Review, validate, and manage community reports
- **Analytics**: View engagement metrics, validation rates, and trends
- **Settings**: Configure system settings and preferences

## Tech Stack

- **React** 18 with Vite
- **React Router** for navigation
- **Firebase** (Firestore, Authentication)
- **Recharts** for data visualization
- **Lucide React** for icons
- **Date-fns** for date formatting

## Prerequisites

- Node.js 18+ and npm/yarn
- Firebase project configured
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

1. Navigate to the web directory:
```bash
cd web
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Copy your Firebase configuration
   - Update `src/services/firebase.js` with your Firebase config

4. Start the development server:
```bash
npm run dev
```

5. Open your browser:
   - The app will be available at `http://localhost:3000`

## Project Structure

```
web/
├── src/
│   ├── components/       # Reusable components
│   │   └── Layout.jsx
│   ├── pages/           # Page components
│   │   ├── Dashboard.jsx
│   │   ├── AlertsManagement.jsx
│   │   ├── ReportsManagement.jsx
│   │   ├── Analytics.jsx
│   │   └── Settings.jsx
│   ├── services/        # API and service layer
│   │   ├── firebase.js
│   │   └── api.js
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## Key Features

### Dashboard
- Overview of active alerts, pending reports, and validation statistics
- Recent alerts and reports
- Quick access to key metrics

### Alerts Management
- Create new load reduction alerts
- Edit existing alerts
- Delete alerts
- Filter by feeder, status, and date range
- View alert details and history

### Reports Management
- View all community reports
- Validate or reject reports
- Filter by type, status, and validation status
- View report details including location (if provided)

### Analytics
- Reports count over time
- Validation rates
- Reports by type
- User engagement metrics
- Feeder-specific statistics

## Configuration

### Firebase Setup
1. Create a Firebase project
2. Enable Firestore Database
3. Set up Firestore security rules (admin access only)
4. Enable Authentication (if needed)
5. Update `src/services/firebase.js` with your config

### Environment Variables
Create a `.env` file in the web directory:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
```

## Building for Production

1. Build the project:
```bash
npm run build
```

2. Preview the production build:
```bash
npm run preview
```

3. Deploy:
   - The `dist/` folder contains the production build
   - Deploy to Firebase Hosting, Vercel, Netlify, or any static hosting service

### Firebase Hosting
```bash
firebase init hosting
firebase deploy --only hosting
```

## API Reference

### Alerts API
- `getAlerts(filters)` - Get alerts with optional filters
- `createAlert(alertData)` - Create a new alert
- `updateAlert(alertId, updates)` - Update an alert
- `deleteAlert(alertId)` - Delete an alert

### Reports API
- `getReports(filters)` - Get reports with optional filters
- `updateReport(reportId, updates)` - Update a report
- `validateReport(reportId)` - Mark report as validated
- `rejectReport(reportId, reason)` - Reject a report

### Analytics API
- `getAnalyticsData(timeRange)` - Get analytics data for specified time range

## Security Considerations

- Admin authentication should be implemented
- Firestore security rules should restrict access
- API endpoints should validate admin permissions
- Sensitive data should be encrypted

## Troubleshooting

### Firebase connection issues
- Check Firebase configuration
- Verify Firestore is enabled
- Check network connectivity
- Review browser console for errors

### Build errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version compatibility
- Review Vite configuration

### Routing issues
- Ensure all routes are defined in `App.jsx`
- Check React Router version compatibility
- Verify base path configuration for deployment

## Development

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation item in `src/components/Layout.jsx`
4. Create corresponding CSS file if needed

## Performance Optimization

- Lazy load routes for better initial load time
- Optimize images and assets
- Use React.memo for expensive components
- Implement virtual scrolling for large lists
- Cache API responses where appropriate

## Contributing

This is a NEMISA Discothon 2025 submission. For contributions, please follow the project guidelines.

## License

Proprietary - NEMISA Discothon 2025 Submission

## Team

- **Solomon Makuwa** - Profile Creator
- **Siphosethu Sbaarbooi** - Developer

