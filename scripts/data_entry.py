from datetime import datetime
from pathlib import Path
import shutil
import pandas as pd

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = PROJECT_ROOT / "data" / "habit_data.csv"
PUBLIC_DATA_FILE = PROJECT_ROOT / "react-dashboard" / "public" / "data" / "habit_data.csv"


def prompt_date():
    """Prompt until a valid YYYY-MM-DD date is entered."""
    while True:
        raw = input("Date (Press enter for today) (YYYY-MM-DD): ").strip()
        if not raw:
            return datetime.today().strftime("%Y-%m-%d")
        try:
            datetime.strptime(raw, "%Y-%m-%d")
            return raw
        except ValueError:
            print("Invalid date format. Please use YYYY-MM-DD.")


def prompt_number(prompt_text, parser, default=None):
    """Prompt until a valid numeric value is entered."""
    while True:
        raw = input(prompt_text).strip()
        if not raw and default is not None:
            return default
        try:
            return parser(raw)
        except ValueError:
            print("Please enter a valid number.")


def sync_public_csv():
    """Keep the dashboard fallback CSV synchronized when present."""
    if DATA_FILE.exists() and PUBLIC_DATA_FILE.parent.exists():
        shutil.copy2(DATA_FILE, PUBLIC_DATA_FILE)


def add_daily_entry():
    """Add a new daily habit entry"""

    print("\n=== Daily Habit Tracker ===\n")

    date = prompt_date()

    entry = {
        "Date": date,
        "Day_of_Week": datetime.strptime(date, "%Y-%m-%d").strftime("%A"),
        "Sleep_Hours": prompt_number("Sleep hours: ", float),
        "Sleep_Quality": prompt_number("Sleep quality (1-10): ", int),
        "Bedtime": input("Bedtime (HH:MM): ").strip(),
        "Wake_Time": input("Wake time (HH:MM): ").strip(),
        "Exercise": input("Did you exercise? (yes/no): ").strip().lower() or "no",
        "Exercise_Type": input("Exercise type (or press Enter): ").strip(),
        "Exercise_Duration": prompt_number("Exercise duration (minutes, or 0): ", int, default=0),
        "Reading_Time": prompt_number("Reading time (minutes): ", int),
        "Morning_Mood": prompt_number("Morning mood (1-10): ", int),
        "Evening_Mood": prompt_number("Evening mood (1-10): ", int),
        "Energy_Level": prompt_number("Energy level (1-10): ", int),
        "Productivity_Hours": prompt_number("Productive hours: ", float),
        "Tasks_Completed": prompt_number("Tasks completed: ", int),
        "Water_Glasses": prompt_number("Water glasses (8oz each): ", int),
        "Screen_Time": prompt_number("Screen time (hours): ", float),
        "Notes": input("Any notes? (optional): ").strip(),
    }

    df = pd.DataFrame([entry])

    if DATA_FILE.exists() and DATA_FILE.stat().st_size > 0:
        df.to_csv(DATA_FILE, mode="a", header=False, index=False)
        print("\nEntry added successfully!")
    else:
        DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
        df.to_csv(DATA_FILE, index=False)
        print("\nEntry added successfully and file created!")

    sync_public_csv()
    all_data = pd.read_csv(DATA_FILE)
    print(f"\nTotal entries: {len(all_data)}")
    print("Keep it Up!")


def view_recent_entries(n=5):
    if not DATA_FILE.exists() or DATA_FILE.stat().st_size == 0:
        print("\nNo data found. Start Tracking")
        return
    df = pd.read_csv(DATA_FILE)
    print(f"\n=== Last {n} Entries ===\n")
    print(df.tail(n).to_string())


if __name__ == "__main__":
    while True:
        print("\n1. Add new entry")
        print("2. View recent entries")
        print("3. Exit")

        choice = input("\nChoose option: ")

        if choice == "1":
            add_daily_entry()
        elif choice == "2":
            view_recent_entries()
        elif choice == "3":
            print("Goodbye! Keep tracking!")
            break
        else:
            print("Invalid option")
