const MealItem = ({meal, onDeleteMeal}) => {
    return (
        <>
            <h3>{meal.title}</h3>
            <p>{meal.calorie}</p>
            <p>{meal.type}</p>

            <button type="button" onClick={() => {
                onDeleteMeal(meal.id);
            }}>Obrisi obrok
            </button>
        </>
    );
}

export default MealItem;