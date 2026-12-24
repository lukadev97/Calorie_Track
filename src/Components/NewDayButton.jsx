const NewDayButton = ({onDeleteMeals, onShowStatistics}) => {
    return (
        <div>
            <button type="button" onClick={() => {onDeleteMeals([]); onShowStatistics(false)}}><span>🔁</span>Novi dan</button>
        </div>
    );
}

export default NewDayButton;