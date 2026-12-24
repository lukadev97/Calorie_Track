const ProgressBar = ({meals, dailyGoal}) => {
    const totalCalories = meals.reduce(
        (sum, meal) => sum + meal.calorie,
        0
    );

    const percentage = Math.round((totalCalories / dailyGoal) * 100);

    const progressColor =
        totalCalories > dailyGoal
            ? "red"
            : totalCalories === dailyGoal
                ? "green"
                : "blue";

    return (
        <div>
            <progress
                value={totalCalories}
                max={dailyGoal}
                style={{accentColor: progressColor}}
            />

            <p>{percentage}%</p>
        </div>
    );
};

export default ProgressBar;