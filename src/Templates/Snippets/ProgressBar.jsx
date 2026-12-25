const ProgressBar = ({meals, dailyGoal}) => {
    const totalCalories = meals.reduce(
        (sum, meal) => sum + meal.calorie,
        0
    );

    const percentage = dailyGoal > 0
        ? Math.round((totalCalories / dailyGoal) * 100)
        : 0;

    const clampedWidth = dailyGoal > 0
        ? Math.min(100, Math.max(0, (totalCalories / dailyGoal) * 100))
        : 0;

    const barColorClass =
        totalCalories > dailyGoal
            ? "bg-danger"
            : totalCalories === dailyGoal
                ? "bg-success"
                : "bg-primary";

    return (
        <div className="mt-3">
            <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                <span className="small fw-semibold text-secondary">Napredak cilja</span>
                <span
                    className={`badge rounded-pill px-2 py-1 ${
                        totalCalories > dailyGoal
                            ? "text-bg-danger"
                            : totalCalories === dailyGoal
                                ? "text-bg-success"
                                : "text-bg-primary"
                    }`}
                >
                    {percentage}%
                </span>
            </div>

            <div
                className="progress rounded-pill bg-primary bg-opacity-10"
                style={{height: "14px"}}
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className={`progress-bar ${barColorClass} rounded-pill`}
                    style={{width: `${clampedWidth}%`}}
                />
            </div>
        </div>
    );
};

export default ProgressBar;