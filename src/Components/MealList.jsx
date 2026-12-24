import MealItem from "./MealItem";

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
                <>
                    <h3>Danasnji obroci</h3>
                    {
                        mealList.map((meal) => (
                            <div>
                                <MealItem key={meal.id} meal={meal} onDeleteMeal={deleteMeal}/>
                            </div>
                        ))
                    }
                </>
            }
        </div>
    );
}

export default MealList;