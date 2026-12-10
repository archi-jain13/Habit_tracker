# Habit Tracker

Habit Tracker is a personal analytics project for logging daily habits, analyzing patterns with Python, and visualizing trends in a React dashboard.

It includes:

- A CSV dataset for daily habit logs
- A command-line data entry tool written in Python
- A Python analysis script that prints summaries and generates charts
- A Jupyter notebook for interactive analysis
- A React dashboard built with Vite, Tailwind CSS, and Recharts

## Features

- Track sleep, mood, energy, productivity, reading time, hydration, screen time, and notes
- Add entries from the terminal using a guided prompt flow
- Generate statistics and chart images from the stored data
- Explore trends by date and weekday in a browser dashboard
- Review recent entries and simple correlation metrics

## Repository Structure

```text
habit_tracker/
├── data/
│   └── habit_data.csv
├── notebooks/
│   └── analysis.ipynb
├── react-dashboard/
│   ├── public/
│   │   ├── data/
│   │   │   └── habit_data.csv
│   │   └── logo.png
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── scripts/
│   ├── analyze.py
│   └── data_entry.py
├── .gitignore
├── README.md
└── vercel.json
```

## Tech Stack

### Python side

- Python 3.10+
- pandas
- matplotlib
- seaborn
- numpy
- Jupyter Notebook

### Frontend side

- React 18
- Vite
- Tailwind CSS
- Recharts
- Framer Motion
- Papa Parse
- lucide-react

## Prerequisites

Install the following before running the full project:

- Python 3.10 or newer
- Node.js 16 or newer
- npm
- Git, if you want to publish the project to GitHub

## Python Setup

From the project root, create and activate a virtual environment if you do not already have one:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install the Python packages used by the scripts and notebook:

```powershell
pip install pandas matplotlib seaborn numpy notebook
```

## Dashboard Setup

Install frontend dependencies:

```powershell
cd react-dashboard
npm install
```

If PowerShell blocks `npm.ps1`, use the Windows command instead:

```powershell
npm.cmd install
```

Start the dashboard in development mode from `react-dashboard`:

```powershell
npm.cmd run dev
```

Build a production version:

```powershell
npm.cmd run build
```

Preview the production build locally:

```powershell
npm.cmd run preview
```

## How the Project Works

The project stores habit logs in the CSV file inside the data folder.

The Python tools work directly with that dataset:

- `scripts/data_entry.py` appends new entries to `data/habit_data.csv`
- `scripts/analyze.py` reads the CSV, prints summary metrics, and saves charts into the `data/` folder

The React dashboard reads the live CSV through the Vite development/preview server (`/api/habit-data`), and keeps `react-dashboard/public/data/habit_data.csv` automatically synchronized with `data/habit_data.csv` during builds, dev/preview server runs, and CLI entries. When deployed statically (for example on Vercel without the Vite backend middleware), the dashboard loads the bundled `/data/habit_data.csv` and persists newly added entries in browser `localStorage`.

## Usage

### 1. Add daily habit data from the dashboard

Start the dashboard and open the local URL shown in the terminal, usually `http://localhost:3000`. Use the **Daily habit entry** form to enter your date, sleep, exercise, reading, mood, energy, productivity, water, screen time, and notes, then click **Save entry** to queue it (you can remove any queued date chip with `×`).

Analysis is hidden when the dashboard first opens. You can either queue one or more days and click **Analyze** to save them and reveal the charts, or click **Analyze** directly with no queued entries to view analytics for your existing saved habit log. Entries are sorted chronologically by date so KPI cards, trend charts, weekday comparisons, correlations, and recent entries stay in order.

### 2. Add daily habit data from the terminal (optional)

Run:

```powershell
python scripts/data_entry.py
```

The script prompts for:

- Date
- Sleep hours and sleep quality
- Bedtime and wake time
- Exercise details
- Reading time
- Morning and evening mood
- Energy level
- Productive hours
- Tasks completed
- Water intake
- Screen time
- Notes

It appends the new row to `data/habit_data.csv` and prints your total number of entries. Refresh the dashboard after using this method.

### 3. Review recent entries

The same data entry script includes a menu option to print the most recent rows from the CSV file.

### 4. Run the Python analysis

Run:

```powershell
python scripts/analyze.py
```

This script:

- Loads and cleans the dataset
- Adds derived fields like week, month, and weekend flags
- Prints basic summary statistics
- Generates plots for sleep, mood, energy, and correlations
- Saves chart images into the `data/` directory

Expected chart outputs include:

- `sleep_analysis.png`
- `mood_energy_analysis.png`
- `correlation_matrix.png`

### 5. Explore in the notebook

Open `notebooks/analysis.ipynb` in VS Code or Jupyter and run cells interactively for ad hoc exploration.

### 6. Open the dashboard

Start the Vite app from the `react-dashboard` folder and open the local URL shown in the terminal.

The dashboard currently includes:

- KPI cards for average metrics
- A trend chart for sleep, mood, and energy
- A weekday comparison chart
- A correlation summary table
- A recent entries table
- An on-screen form for saving new daily entries

## Data Format

The main dataset currently uses these columns:

```text
Date
Day_of_Week
Sleep_Hours
Sleep_Quality
Bedtime
Wake_Time
Exercise
Exercise_Type
Exercise_Duration
Reading_Time
Morning_Mood
Evening_Mood
Energy_Level
Productivity_Hours
Tasks_Completed
Water_Glasses
Screen_Time
Notes
```

Example row:

```text
2026-02-27,Friday,7.2,8,23:20,06:50,yes,Walk,30,20,7,8,7,4.0,5,8,5.0,Good focus
```

## Recommended Workflow

1. Activate your Python virtual environment.
2. Add a new entry with the CLI tracker.
3. Run the analysis script to generate updated summaries and plots.
4. Start the React dashboard to inspect the latest trends visually.
5. Use the notebook when you want deeper manual analysis.

## GitHub Publishing

This repository is set up to be published from the project root.

After installing Git, run these commands from the root folder:

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub account and repository name.

## Deployment (Vercel)

This repository includes a root [`vercel.json`](vercel.json) configured for deploying the React dashboard:

- **Root Directory:** `.` (repository root)
- **Install Command:** `cd react-dashboard && npm install`
- **Build Command:** `cd react-dashboard && npm run build`
- **Output Directory:** `react-dashboard/dist`

In static deployments without the Vite dev/preview server, existing rows load from `/data/habit_data.csv` and new entries entered in the UI are saved in browser `localStorage`.

## Notes

- The repository ignores `.venv`, frontend build output, `node_modules`, logs, and notebook checkpoint files.
- If you want reproducible setup for other machines, the next useful addition would be a Python `requirements.txt` file.

## Future Improvements

- Add a `requirements.txt` or `pyproject.toml` for Python dependency management
- Add tests for data parsing and summary calculations
- Add a backend database or serverless API if multi-device sync is needed on deployed builds