const MealStatistics = ({showStatistics, mealList, dailyGoal}) => {
    return (
        <>
            {showStatistics && (
                <section className="card calorie-card border-0 rounded-4 shadow mb-3 mb-md-4">
                    <div className="card-body p-3 p-sm-4">
                        <div
                            className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2 pb-3 mb-3 border-bottom">
                            <div>
                                <span
                                    className="text-uppercase opacity-75 fw-semibold small d-block">Analiza unosa</span>
                                <h3 className="h5 card-title fw-bold mb-0">Kalorije po obroku</h3>
                            </div>

                            <span
                                className="badge calorie-subcard border rounded-pill align-self-start align-self-sm-auto px-3 py-2 fw-semibold">
                                Cilj: {dailyGoal} kcal
                            </span>
                        </div>

                        <div className="d-flex flex-column gap-3">
                            {mealList.map((meal) => {
                                const percentage = dailyGoal > 0
                                    ? Math.round((meal.calorie / dailyGoal) * 100)
                                    : 0;

                                const clampedWidth = dailyGoal > 0
                                    ? Math.min(100, Math.max(0, (meal.calorie / dailyGoal) * 100))
                                    : 0;

                                const barColorClass =
                                    meal.calorie > dailyGoal
                                        ? "bg-danger"
                                        : meal.calorie === dailyGoal
                                            ? "bg-success"
                                            : "bg-primary";

                                const badgeColorClass =
                                    meal.calorie > dailyGoal
                                        ? "text-bg-danger"
                                        : meal.calorie === dailyGoal
                                            ? "text-bg-success"
                                            : "text-bg-info text-dark";

                                return (
                                    <div key={meal.id} className="p-3 border rounded-3 calorie-subcard">
                                        <div
                                            className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-1 mb-2">
                                            <span className="fw-bold text-break">{meal.title}</span>
                                            <span
                                                className={`badge ${badgeColorClass} rounded-pill align-self-start align-self-sm-auto px-3 py-1 fw-semibold`}>
                                                {percentage}%
                                            </span>
                                        </div>

                                        <div
                                            className="progress rounded-pill bg-primary bg-opacity-10 mb-2"
                                            style={{height: "12px"}}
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

                                        <p className="mb-0 small opacity-90 fw-medium">
                                            Uneseno: <span className="fw-semibold">{meal.calorie} kcal</span>
                                            {" | "}
                                            {dailyGoal - meal.calorie > 0
                                                ? <span
                                                    className="text-success fw-semibold">Dnevni cilj: {dailyGoal} kcal</span>
                                                : dailyGoal - meal.calorie === 0
                                                    ? <span className="text-success fw-semibold">Cilj ispunjen</span>
                                                    :
                                                    <span className="text-danger fw-semibold">Prekoračili ste maksimalni unos kalorija za {meal.calorie - dailyGoal} kcal!</span>}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
};

export default MealStatistics;