import pandas as pd
import os
from datetime import datetime


def add_daily_entry():
    """Add a new daily habit entry"""

    print("\n=== Daily Habit Tracker ===\n")

    # get todays date
    date = input("Date(Press enter for today) (YYYY-MM-DD): ").strip()
    if not date:
        date = datetime.today().strftime("%Y-%m-%d")

    entry = {
        "Date": date,
        "Day_of_Week": datetime.strptime(date, "%Y-%m-%d").strftime("%A"),
        "Sleep_Hours": float(input("Sleep hours: ")),
        "Sleep_Quality": int(input("Sleep quality (1-10): ")),
        "Bedtime": input("Bedtime (HH:MM): "),
        "Wake_Time": input("Wake time (HH:MM): "),
        "Exercise": input("Did you exercise? (yes/no): ").lower(),
        "Exercise_Type": input("Exercise type (or press Enter): "),
        "Exercise_Duration": input("Exercise duration (minutes, or 0): "),
        "Reading_Time": int(input("Reading time (minutes): ")),
        "Morning_Mood": int(input("Morning mood (1-10): ")),
        "Evening_Mood": int(input("Evening mood (1-10): ")),
        "Energy_Level": int(input("Energy level (1-10): ")),
        "Productivity_Hours": float(input("Productive hours: ")),
        "Tasks_Completed": int(input("Tasks completed: ")),
        "Water_Glasses": int(input("Water glasses (8oz each): ")),
        "Screen_Time": float(input("Screen time (hours): ")),
        "Notes": input("Any notes? (optional): "),
    }

    df = pd.DataFrame([entry])
    file_path = "data/habit_data.csv"

    if os.path.exists(file_path) and os.path.getsize(file_path) > 0:
        df.to_csv(file_path, mode="a", header=False, index=False)
        print("\nEntry added successfully!")
    else:
        os.makedirs("data", exist_ok=True)
        df.to_csv(file_path, index=False)
        print("\nEntry added successfully and file created!")

    all_data = pd.read_csv(file_path)
    print(f"\nTotal entries: {len(all_data)}")
    print(f"Keep it Up!")


def view_recent_entries(n=5):
    file_path = "data/habit_data.csv"

    if not os.path.exists(file_path) or os.path.getsize(file_path) == 0:
        print(f"\nNo data found. Start Tracking")
        return
    df = pd.read_csv(file_path)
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
