# 🏋️ Candito 4-Week Gym App

A mobile-optimized React app for tracking the Candito 4-Week Strength Program. Built specifically for iPhone 15 Pro with offline-first capabilities and optional Supabase integration.

## ✨ Features

- **Complete Candito 4-Week Program**: All 4 weeks with exact sets, reps, and percentages
- **Mobile-First Design**: Optimized for iPhone 15 Pro with fixed top/bottom bars
- **Weight Calculator**: Automatic weight calculation based on your 1RM percentages
- **Progress Tracking**: Log sets, reps, and weights with comprehensive analytics
- **Offline Support**: Works without internet using localStorage
- **Optional Cloud Sync**: Supabase integration for data persistence across devices

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### 3. Setup Your 1RM
On first launch, enter your one-rep maxes for:
- Squats
- Bench Press
- Deadlift

The app will calculate all working weights automatically!

## 📱 Mobile Usage

This app is designed for use on your phone at the gym. The layout features:
- **Top Bar**: Week/day navigation and tabs (Workout, Progress, Settings)
- **Scrollable Middle**: Exercise cards with set tracking
- **Bottom Bar**: Previous/Next workout navigation

## 🗄️ Data Storage

By default, the app uses localStorage for offline functionality. For cloud backup:

### Supabase Setup (Optional)

1. Create a [Supabase](https://supabase.com) account (free tier available)
2. Copy `.env.example` to `.env.local`
3. Add your Supabase credentials:
```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Without Supabase configuration, the app works perfectly with localStorage.

## 📊 Program Structure

The Candito 4-Week Program includes:
- **Week 1**: Volume and technique work
- **Week 2**: Intensity ramp-up with pause work
- **Week 3**: Peak intensity with lower volume
- **Week 4**: Peak and testing week

All percentages are automatically calculated from your input 1RMs.

## 🛠️ Development

### Available Scripts

- `npm start` - Development server
- `npm run build` - Production build
- `npm test` - Run tests

### Tech Stack

- **React 18** with TypeScript
- **Lucide React** for icons
- **Supabase** for optional cloud storage
- **Mobile-first CSS** with iPhone 15 Pro optimizations

## 🚀 Deployment

### Netlify (Recommended)

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder to Netlify
3. For Supabase integration, add environment variables in Netlify dashboard

### Other Platforms

The app works with any static hosting provider (Vercel, GitHub Pages, etc.).

## 📋 Program Details

Based on the official Candito 4-Week Program featuring:
- Progressive overload with percentage-based training
- Squat, bench press, and deadlift focus
- Accessory work for balanced development
- Built-in deload and peak phases

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.
