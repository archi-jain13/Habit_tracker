from pathlib import Path
import matplotlib
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Set style
sns.set_style("whitegrid")
plt.rcParams["figure.figsize"] = (12, 6)

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = PROJECT_ROOT / "data"
DATA_FILE = DATA_DIR / "habit_data.csv"


def _show_if_interactive():
    if matplotlib.get_backend().lower() != "agg":
        plt.show()
    plt.close()


def load_data():
    """Load and prepare data"""
    if not DATA_FILE.exists() or DATA_FILE.stat().st_size == 0:
        return pd.DataFrame()

    try:
        df = pd.read_csv(DATA_FILE)
    except pd.errors.EmptyDataError:
        return pd.DataFrame()

    if df.empty:
        return df

    df["Date"] = pd.to_datetime(df["Date"])
    df = df.sort_values("Date", kind="mergesort").reset_index(drop=True)
    df["Week"] = df["Date"].dt.isocalendar().week
    df["Month"] = df["Date"].dt.month
    df["Is_Weekend"] = df["Day_of_Week"].isin(["Saturday", "Sunday"])
    return df


def basic_stats(df):
    """Display basic statistics"""
    print("\n=== BASIC STATISTICS ===\n")
    print(f"Total days tracked: {len(df)}")
    print(f"Date range: {df['Date'].min().date()} to {df['Date'].max().date()}")
    print(f"\nAverage Metrics:")
    print(f"  Sleep: {df['Sleep_Hours'].mean():.1f} hours")
    print(f"  Sleep Quality: {df['Sleep_Quality'].mean():.1f}/10")
    print(f"  Morning Mood: {df['Morning_Mood'].mean():.1f}/10")
    print(f"  Evening Mood: {df['Evening_Mood'].mean():.1f}/10")
    print(f"  Energy: {df['Energy_Level'].mean():.1f}/10")
    print(f"  Productivity: {df['Productivity_Hours'].mean():.1f} hours")
    print(f"  Reading: {df['Reading_Time'].mean():.1f} minutes")


def plot_sleep_trends(df):
    """Plot sleep patterns"""
    fig, axes = plt.subplots(2, 2, figsize=(15, 10))

    # Sleep hours over time
    axes[0, 0].plot(df["Date"], df["Sleep_Hours"], marker="o", linewidth=2)
    axes[0, 0].axhline(
        y=df["Sleep_Hours"].mean(), color="r", linestyle="--", label="Average"
    )
    axes[0, 0].set_title("Sleep Hours Over Time", fontsize=14, fontweight="bold")
    axes[0, 0].set_xlabel("Date")
    axes[0, 0].set_ylabel("Hours")
    axes[0, 0].legend()
    axes[0, 0].grid(True, alpha=0.3)

    # Sleep quality over time
    axes[0, 1].plot(
        df["Date"], df["Sleep_Quality"], marker="s", color="green", linewidth=2
    )
    axes[0, 1].axhline(
        y=df["Sleep_Quality"].mean(), color="r", linestyle="--", label="Average"
    )
    axes[0, 1].set_title("Sleep Quality Over Time", fontsize=14, fontweight="bold")
    axes[0, 1].set_xlabel("Date")
    axes[0, 1].set_ylabel("Quality (1-10)")
    axes[0, 1].legend()
    axes[0, 1].grid(True, alpha=0.3)

    # Average by day of week
    day_order = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ]
    avg_sleep = df.groupby("Day_of_Week")["Sleep_Hours"].mean().reindex(day_order)
    axes[1, 0].bar(range(7), avg_sleep.values, color="skyblue", edgecolor="black")
    axes[1, 0].set_xticks(range(7))
    axes[1, 0].set_xticklabels(day_order, rotation=45)
    axes[1, 0].set_title("Average Sleep by Day of Week", fontsize=14, fontweight="bold")
    axes[1, 0].set_ylabel("Hours")
    axes[1, 0].grid(True, alpha=0.3, axis="y")

    # Weekday vs Weekend
    weekday_sleep = df[~df["Is_Weekend"]]["Sleep_Hours"].mean()
    weekend_sleep = df[df["Is_Weekend"]]["Sleep_Hours"].mean()
    axes[1, 1].bar(
        ["Weekday", "Weekend"],
        [weekday_sleep, weekend_sleep],
        color=["coral", "lightgreen"],
        edgecolor="black",
    )
    axes[1, 1].set_title("Weekday vs Weekend Sleep", fontsize=14, fontweight="bold")
    axes[1, 1].set_ylabel("Average Hours")
    axes[1, 1].grid(True, alpha=0.3, axis="y")

    plt.tight_layout()
    plt.savefig(DATA_DIR / "sleep_analysis.png", dpi=300, bbox_inches="tight")
    _show_if_interactive()
    print("✓ Sleep analysis saved as 'sleep_analysis.png'")


def plot_mood_energy(df):
    """Plot mood and energy trends"""
    fig, axes = plt.subplots(2, 2, figsize=(15, 10))

    # Mood trends
    axes[0, 0].plot(
        df["Date"], df["Morning_Mood"], marker="o", label="Morning", linewidth=2
    )
    axes[0, 0].plot(
        df["Date"], df["Evening_Mood"], marker="s", label="Evening", linewidth=2
    )
    axes[0, 0].set_title("Mood Trends", fontsize=14, fontweight="bold")
    axes[0, 0].set_xlabel("Date")
    axes[0, 0].set_ylabel("Mood (1-10)")
    axes[0, 0].legend()
    axes[0, 0].grid(True, alpha=0.3)

    # Energy levels
    axes[0, 1].plot(
        df["Date"], df["Energy_Level"], marker="D", color="orange", linewidth=2
    )
    axes[0, 1].axhline(
        y=df["Energy_Level"].mean(), color="r", linestyle="--", label="Average"
    )
    axes[0, 1].set_title("Energy Levels", fontsize=14, fontweight="bold")
    axes[0, 1].set_xlabel("Date")
    axes[0, 1].set_ylabel("Energy (1-10)")
    axes[0, 1].legend()
    axes[0, 1].grid(True, alpha=0.3)

    # Mood distribution
    axes[1, 0].hist(
        df["Morning_Mood"], bins=10, alpha=0.5, label="Morning", edgecolor="black"
    )
    axes[1, 0].hist(
        df["Evening_Mood"], bins=10, alpha=0.5, label="Evening", edgecolor="black"
    )
    axes[1, 0].set_title("Mood Distribution", fontsize=14, fontweight="bold")
    axes[1, 0].set_xlabel("Mood Rating")
    axes[1, 0].set_ylabel("Frequency")
    axes[1, 0].legend()
    axes[1, 0].grid(True, alpha=0.3, axis="y")

    # Average mood by day
    day_order = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ]
    avg_mood = df.groupby("Day_of_Week")["Evening_Mood"].mean().reindex(day_order)
    axes[1, 1].bar(range(7), avg_mood.values, color="lightcoral", edgecolor="black")
    axes[1, 1].set_xticks(range(7))
    axes[1, 1].set_xticklabels(day_order, rotation=45)
    axes[1, 1].set_title("Average Evening Mood by Day", fontsize=14, fontweight="bold")
    axes[1, 1].set_ylabel("Mood (1-10)")
    axes[1, 1].grid(True, alpha=0.3, axis="y")

    plt.tight_layout()
    plt.savefig(DATA_DIR / "mood_energy_analysis.png", dpi=300, bbox_inches="tight")
    _show_if_interactive()
    print("✓ Mood/energy analysis saved as 'mood_energy_analysis.png'")


def correlation_analysis(df):
    """Analyze correlations between habits"""
    numeric_cols = [
        "Sleep_Hours",
        "Sleep_Quality",
        "Reading_Time",
        "Morning_Mood",
        "Evening_Mood",
        "Energy_Level",
        "Productivity_Hours",
        "Tasks_Completed",
    ]

    corr_matrix = df[numeric_cols].corr()

    plt.figure(figsize=(12, 10))
    sns.heatmap(
        corr_matrix,
        annot=True,
        cmap="coolwarm",
        center=0,
        square=True,
        linewidths=1,
        cbar_kws={"shrink": 0.8},
    )
    plt.title("Correlation Between Habits", fontsize=16, fontweight="bold", pad=20)
    plt.tight_layout()
    plt.savefig(DATA_DIR / "correlation_matrix.png", dpi=300, bbox_inches="tight")
    _show_if_interactive()
    print("✓ Correlation matrix saved as 'correlation_matrix.png'")

    # Print top unique correlations
    print("\n=== TOP CORRELATIONS ===\n")
    upper_mask = np.triu(np.ones(corr_matrix.shape), k=1).astype(bool)
    corr_pairs = corr_matrix.where(upper_mask).stack()
    top_corr = corr_pairs.abs().sort_values(ascending=False)[:5]

    for (var1, var2), _value in top_corr.items():
        actual_value = corr_matrix.loc[var1, var2]
        print(f"{var1} ↔ {var2}: {actual_value:.3f}")


def find_perfect_day(df):
    """Find patterns of good days"""
    # Define good day criteria
    df["Good_Day"] = (
        (df["Evening_Mood"] >= 7)
        & (df["Productivity_Hours"] >= 3)
        & (df["Energy_Level"] >= 7)
    )

    good_days = df[df["Good_Day"] == True]
    bad_days = df[df["Good_Day"] == False]

    print(f"\n=== PERFECT DAY FORMULA ===\n")
    print(f"Good days: {len(good_days)} ({len(good_days)/len(df)*100:.1f}%)")
    print(f"Bad days: {len(bad_days)} ({len(bad_days)/len(df)*100:.1f}%)")

    if len(good_days) > 0 and len(bad_days) > 0:
        print("\nAverage habits on GOOD days:")
        print(f"  Sleep: {good_days['Sleep_Hours'].mean():.1f} hours")
        print(f"  Sleep Quality: {good_days['Sleep_Quality'].mean():.1f}/10")
        print(f"  Reading: {good_days['Reading_Time'].mean():.1f} minutes")
        print(f"  Morning Mood: {good_days['Morning_Mood'].mean():.1f}/10")

        print("\nAverage habits on BAD days:")
        print(f"  Sleep: {bad_days['Sleep_Hours'].mean():.1f} hours")
        print(f"  Sleep Quality: {bad_days['Sleep_Quality'].mean():.1f}/10")
        print(f"  Reading: {bad_days['Reading_Time'].mean():.1f} minutes")
        print(f"  Morning Mood: {bad_days['Morning_Mood'].mean():.1f}/10")

        print("\n Key Differences:")
        sleep_diff = good_days["Sleep_Hours"].mean() - bad_days["Sleep_Hours"].mean()
        reading_diff = (
            good_days["Reading_Time"].mean() - bad_days["Reading_Time"].mean()
        )

        if sleep_diff > 0.5:
            print(f"  • You sleep {sleep_diff:.1f} more hours on good days")
        if reading_diff > 10:
            print(f"  • You read {reading_diff:.1f} more minutes on good days")


def main():
    """Main analysis function"""
    print("\n" + "=" * 50)
    print("  HABIT TRACKER ANALYSIS")
    print("=" * 50)

    # Load data
    df = load_data()

    if df.empty:
        print("\nNo habit data found yet.")
        print(
            "Add entries first using scripts/data_entry.py, then run analysis again.\n"
        )
        return

    # Basic statistics
    basic_stats(df)

    # Generate visualizations
    print("\n" + "=" * 50)
    print("Generating visualizations...")
    print("=" * 50)

    plot_sleep_trends(df)
    plot_mood_energy(df)
    correlation_analysis(df)
    find_perfect_day(df)

    print("\n" + "=" * 50)
    print("Analysis complete!")
    print("Check the 'data' folder for saved charts")
    print("=" * 50 + "\n")


if __name__ == "__main__":
    main()
