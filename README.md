# MediConnect - Healthcare Management Platform

A modern healthcare dashboard application connecting doctors and patients with intelligent health management, seamless prescriptions, and real-time care.

## Features

- **Dual Portal System**: Separate interfaces for doctors and patients
- **Smart Medication Reminders**: AI-powered notifications for medication adherence
- **OCR Prescription Scanning**: Instant prescription recognition and processing
- **Health Tracking**: Monitor adherence scores and health trends in real-time
- **Medicine Verification**: Photo-based verification to ensure medicines match prescriptions
- **Real-time Alerts**: One-tap warnings for non-compliant patients
- **Digital Prescription Management**: Comprehensive prescription handling system

## Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **State Management**: React Hooks + TanStack Query
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to http://localhost:5173

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base shadcn/ui components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Route-level components
└── assets/             # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint checks

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

MIT