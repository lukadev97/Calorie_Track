const MealItem = ({meal, onDeleteMeal}) => {
    return (
        <div
            className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2 p-3 border rounded-3 calorie-subcard">
            <div className="flex-fill min-w-0">
                <h3 className="h6 mb-1 fw-bold text-break">{meal.title}</h3>
                <div className="d-flex flex-wrap gap-2 align-items-center">
                    <span className="badge text-bg-secondary rounded-pill px-2 py-1">{meal.type}</span>
                    <span className="badge btn-calorie-soft border fw-semibold px-2 py-1">
                        {meal.calorie} kcal
                    </span>
                </div>
            </div>

            <button
                type="button"
                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center justify-content-center align-self-end align-self-sm-center p-2 flex-shrink-0"
                title="Obriši obrok"
                aria-label={`Obriši obrok ${meal.title}`}
                onClick={() => {
                    onDeleteMeal(meal.id);
                }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                >
                    <path
                        d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                    <path
                        d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                </svg>
            </button>
        </div>
    );
}

export default MealItem;