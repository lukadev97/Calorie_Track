const MealStatistics = ({showStatistics, mealList, dailyGoal}) => {
    return (
        <>
            {showStatistics && (
                <div>
                    <h3>Kalorije po obroku</h3>

                    <div>
                        {mealList.map((meal) => {
                            const percentage = dailyGoal > 0
                                ? Math.round((meal.calorie / dailyGoal) * 100)
                                : 0;

                            const progressColor =
                                meal.calorie > dailyGoal
                                    ? "red"
                                    : meal.calorie === dailyGoal
                                        ? "green"
                                        : "blue";

                            return (
                                <div key={meal.id}>
                                    <progress
                                        value={meal.calorie}
                                        max={dailyGoal}
                                        style={{accentColor: progressColor}}
                                    />

                                    <p>{percentage}% ispunjenosti cilja</p>

                                    <p>
                                        Uneseno: {meal.calorie} kcal
                                        {" | "}
                                        {dailyGoal - meal.calorie > 0
                                            ? `Preostalo: ${dailyGoal - meal.calorie} kcal`
                                            : dailyGoal - meal.calorie === 0
                                                ? "Cilj ispunjen"
                                                : "Prekoračili ste maksimalni unos kalorija!"}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </>
    );
};

export default MealStatistics;