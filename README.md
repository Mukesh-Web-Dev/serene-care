# Serene Care (https://mukesh-web-dev.github.io/serene-care/)

A modern, clinical patient care management and medicine reminder system built with React, TypeScript, and Vite. Serene Care provides an intuitive interface for healthcare professionals to manage patient information and medication schedules.

## Features

- **Patient Management**: Add, edit, and manage unlimited patient profiles with detailed information
- **Medicine Scheduling**: Track medications with specific times and food requirements (before/after meals)
- **Smart Reminders**: Configurable notification system with reminders for scheduled medications
- **Responsive Design**: Beautiful, modern UI that works seamlessly on desktop, tablet, and mobile devices
- **Offline Support**: Service Worker enables offline functionality and progressive web app capabilities
- **Real-time Notifications**: Native browser notifications for medicine reminders
- **3D Background**: Immersive Three.js 3D visualization for enhanced user experience
- **Data Persistence**: Local storage-based patient data with automatic saving

## Tech Stack

- **Frontend Framework**: React 19.0.0 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS 4.1.14 with modern CSS features
- **3D Graphics**: Three.js with React Three Fiber
- **Animations**: Motion 12.23.24 (Framer Motion)
- **Icons**: Lucide React
- **UI Components**: Custom React components with Glass morphism design

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd serene-care
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` and provide your configuration:

- `GEMINI_API_KEY`: Your Google Gemini API key (required for AI features)
- `APP_URL`: The URL where the application is hosted

**⚠️ Security Note**: Never commit `.env` files to version control. Environment variables are automatically excluded via `.gitignore`.

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

### Other Commands

- **Linting**: `npm run lint` - Check TypeScript types
- **Clean**: `npm run clean` - Remove build artifacts

## Project Structure

```
serene-care/
├── src/
│   ├── components/
│   │   └── ThreeBackground.tsx     # 3D background visualization
│   ├── lib/
│   │   └── storage.ts              # LocalStorage management
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # React entry point
│   ├── index.css                   # Global styles with Tailwind
│   └── types.ts                    # TypeScript type definitions
├── public/
│   ├── manifest.json               # PWA manifest
│   └── sw.js                       # Service Worker
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Data Models

### Patient

```typescript
interface Patient {
  id: string; // Unique identifier
  name: string; // Full name
  age: number; // Age in years
  medicines: Medicine[];
  remindersActive: boolean;
}
```

### Medicine

```typescript
interface Medicine {
  id: string;
  name: string;
  quantity: number;
  time: string; // HH:mm format (24-hour)
  beforeAfterFood: "before" | "after";
}
```

## Features in Detail

### Patient Management

- **Add Patient**: Create new patient profiles with name and age
- **Edit Patient**: Modify existing patient information
- **Delete Patient**: Remove patient records
- **Search**: Filter patients by name in real-time

### Medicine Scheduling

- **Add Medicine**: Schedule medications with specific times
- **Multiple Schedules**: Same medicine at different times or conditions
- **Food Requirements**: Specify whether medicine is taken before or after meals
- **Edit/Delete**: Manage medication schedules easily

### Reminder System

- **Active/Paused**: Toggle reminders on/off per patient
- **Browser Notifications**: Native push notifications at scheduled times
- **Smart Timing**: Notifications trigger when current time matches scheduled time
- **No Duplicates**: Prevents multiple notifications for the same time

### Offline Support

Service Worker caches essential assets for offline functionality:

- Offline-first strategy with network fallback
- Cached assets include HTML, CSS, and fonts
- Local storage persists all patient data

## Security Considerations

- **API Keys**: Sensitive credentials are stored in environment variables and NOT exposed in client-side code
- **Data Storage**: Patient data is stored locally in browser's LocalStorage (not transmitted)
- **No Backend**: Operates entirely client-side for privacy
- **Service Worker**: Caches only non-sensitive application assets

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## PWA Capabilities

Serene Care is a Progressive Web App (PWA) that supports:

- Offline access after initial load
- Install on home screen
- Standalone mode (full-screen capability)
- Web notifications
- Service Worker caching

## Configuration

### Development Server

The dev server is configured in `vite.config.ts`:

- Default port: 3000
- Hot module replacement enabled (unless `DISABLE_HMR=true`)
- Host: Defaults to localhost (configurable via `VITE_HOST` env var)

### Build Optimization

- Code splitting for optimal bundle size
- Asset minification
- CSS purging (unused styles removed)
- TypeScript strict mode enabled

## Troubleshooting

### Reminders not working

- Ensure browser has notification permissions enabled
- Check that patient reminders are set to "Active"
- Verify medicine times are set correctly in HH:mm format

### Data not persisting

- Check browser LocalStorage is enabled
- Ensure not in private/incognito mode (LocalStorage may be cleared)
- Check browser console for errors

### Port 3000 already in use

- Change port: `npm run dev -- --port 3001`
- Or kill process using port 3000

## Performance Tips

- Keep browser updated to latest version
- Clear browser cache periodically
- Close unused tabs to free up memory
- Use desktop version for better performance with 3D graphics

## Contributing

To contribute to Serene Care:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request with detailed description

## License

This project is provided as-is for healthcare management purposes.

## Support

For issues, questions, or suggestions, please contact the development team through the project repository.

---

**Last Updated**: March 2026  
**Version**: 1.0.0
