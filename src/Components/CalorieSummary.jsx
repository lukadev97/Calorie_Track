import {useState} from "react";
import ProgressBar from "./ProgressBar";

const CalorieSummary = ({meals, dailyGoal, onDailyGoal, onCalorieSum}) => {
    const [inputValue, setInputValue] = useState("");
    const [inputError, setInputError] = useState("");

    const changeDailyGoal = () => {
        if (inputValue === "" || Number(inputValue) <= 0) {
            setInputError("Pogresan unos");
            return;
        }

        onDailyGoal(Number(inputValue));
        setInputValue("");
        setInputError("");
    }

    return (
        <>
            <p>Dnevni cilj: {dailyGoal}</p>

            <form onSubmit={(event) => event.preventDefault()}>
                <input type="number" placeholder="Izaberi dnevni cilj" value={inputValue} onChange={(event) => {
                    setInputValue(event.currentTarget.value);
                }}/>

                {inputError && <p>{inputError}</p>}

                <button type="button" onClick={() => {
                    changeDailyGoal(inputValue);
                }}>Postavi cilj
                </button>
            </form>

            <div>
                <p>Uneseno: {onCalorieSum()} {(dailyGoal - onCalorieSum()) > 0 ? <>Preostalo: {dailyGoal - onCalorieSum()}</> : (dailyGoal - onCalorieSum()) === 0 ? <>Cilj
                    ispunjen</> : <>Prekoracili ste maksimalni unos kalorija!</>}</p>
            </div>

            <ProgressBar meals={meals} dailyGoal={dailyGoal}/>
        </>
    );
}

export default CalorieSummary;