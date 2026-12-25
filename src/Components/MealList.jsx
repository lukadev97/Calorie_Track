import MealItem from "../Templates/Snippets/MealItem";

const MealList = ({mealList, onRemoveMeal, showStatistics, onShowStatistics}) => {
    const deleteMeal = (id) => {
        onRemoveMeal((prevState) => {
            const updatedMealList = prevState.filter(meal => meal.id !== id);

            if (updatedMealList.length === 0) {
                onShowStatistics(false);
            }

            return updatedMealList;
        });
    }

    return (
        <div>
            {showStatistics &&
                <section className="card calorie-card border-0 rounded-4 shadow mb-3 mb-md-4">
                    <div className="card-body p-3 p-sm-4">
                        <div
                            className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2 pb-3 mb-3 border-bottom">
                            <div>
                                <span className="text-uppercase opacity-75 fw-semibold small d-block">Dnevni unos</span>
                                <h3 className="h5 card-title fw-bold mb-0">Danasnji obroci</h3>
                            </div>

                            <span
                                className="badge calorie-subcard border rounded-pill align-self-start align-self-sm-auto px-3 py-2 fw-semibold">
                                Ukupno stavki: {mealList.length}
                            </span>
                        </div>

                        <div className="d-flex flex-column gap-2">
                            {
                                mealList.map((meal) => (
                                    <div key={meal.id}>
                                        <MealItem meal={meal} onDeleteMeal={deleteMeal}/>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </section>
            }
        </div>
    );
}

export default MealList;