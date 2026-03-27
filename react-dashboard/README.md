# Habit Tracker React Dashboard

A modern React dashboard for visualizing habit tracking data using Vite, Tailwind CSS, and Recharts.

## Features

- **KPI Cards**: Display average sleep, mood, energy, productivity, and reading time
- **Trend Charts**: Visualize sleep, mood, and energy trends over time
- **Weekday Analysis**: Compare habits across different days of the week
- **Correlations**: Analyze relationships between different habits
- **Recent Entries**: View the last 5 entries in a table format
- **Dark Theme**: Beautiful dark mode UI with Tailwind CSS

## Tech Stack

- **React 18**: UI library
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: React charting library
- **Papa Parse**: CSV parsing library

## Setup Instructions

### Prerequisites

Make sure you have **Node.js 16+** and **npm** installed on your system.

**To install Node.js:**
1. Visit [nodejs.org](https://nodejs.org)
2. Download the LTS version
3. Run the installer and follow the setup wizard
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Installation

1. Navigate to the project directory:
   ```bash
   cd react-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

The app will automatically reload when you make changes.

## Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

## CSV Data Format

The dashboard reads data from `../data/habit_data.csv`. The CSV should have the following columns:

- `Date` (YYYY-MM-DD format)
- `Day_of_Week` (Monday, Tuesday, etc.)
- `Sleep_Hours` (numeric)
- `Sleep_Quality` (1-10)
- `Morning_Mood` (1-10)
- `Evening_Mood` (1-10)
- `Energy_Level` (1-10)
- `Productivity_Hours` (numeric)
- `Reading_Time` (minutes, numeric)
- `Tasks_Completed` (numeric)

## Project Structure

```
react-dashboard/
├── src/
│   ├── components/
│   │   ├── DashboardCard.jsx
│   │   ├── TrendChart.jsx
│   │   ├── WeekdayChart.jsx
│   │   └── CorrelationTable.jsx
│   ├── hooks/
│   │   └── useHabitData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  dark: {
    900: '#0b1220',
    800: '#111a2e',
    700: '#18233d',
  },
  accent: {
    blue: '#5ea8ff',
    teal: '#7dffce',
    yellow: '#ffd166',
    green: '#3ddc97',
  },
}
```

### Chart Components

All chart components use **Recharts** and are fully customizable. Modify `src/components/TrendChart.jsx` or `src/components/WeekdayChart.jsx` to adjust colors, styles, and data representations.

## Adding More Data

To add more entries to your habit tracker, run:

```bash
python scripts/data_entry.py
```

Then refresh your React dashboard to see the new data.

## License

MIT
