import {useState} from "react";

const CalorieSummary = () => {
    const [dailyGoal, setDailyGoal] = useState(2000);
    const [inputValue, setInputValue] = useState("");
    const [inputError, setInputError] = useState("");

    function changeDailyGoal(inputValue) {
        if (inputValue === "" || Number(inputValue) <= 0) {
            setInputError("Vrijednost kalorija mora biti minimun 2000 kcal");
            return;
        }

        setDailyGoal(Number(inputValue));
        setInputValue("");
        setInputError("");
    }

    return (
        <>
            <p>Dnevni cilj: {dailyGoal}</p>

            <form>
                <input type="number" placeholder="Izaberi dnevni cilj" value={inputValue} onChange={(event) => {
                    setInputValue(event.currentTarget.value);
                }}/>

                {inputError ? <p>{inputError}</p> : <></>}

                <button type="button" onClick={() => {
                    changeDailyGoal(inputValue);
                }}>Postavi cilj
                </button>
            </form>
        </>
    );
}

export default CalorieSummary;