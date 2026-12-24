import {useState} from "react";

const MealForm = ({onAddMeal, onShowStatistics}) => {
    const [inputMealValue, setInputMealValue] = useState("");
    const [inputMealCalorieValue, setInputMealCalorieValue] = useState("");
    const [inputMealTypeValue, setInputMealTypeValue] = useState("");
    const [inputError, setInputError] = useState("");

    function addMeal() {
        if (inputMealValue.trim() === "" || inputMealCalorieValue === "" || Number(inputMealCalorieValue) <= 0 || inputMealTypeValue === "") {
            setInputError("Greska prilikom unosa. Ne smiju postojati prazna polja i vrijednost kalorija mora biti veca od nule");
            return;
        }

        const meal = {
            id: Date.now(),
            title: inputMealValue.trim(),
            calorie: Number(inputMealCalorieValue),
            type: inputMealTypeValue
        };

        onAddMeal((prevState) => [...prevState, meal]);

        setInputMealValue("");
        setInputMealCalorieValue("");
        setInputMealTypeValue("");
        setInputError("");

        onShowStatistics(true);
    }

    return (
        <>
            <form onSubmit={(event) => event.preventDefault()}>
                <input type="text" placeholder="Npr. pohovana piletina" value={inputMealValue} onChange={(event) => {
                    setInputMealValue(event.currentTarget.value);
                }}/>

                <input type="number" placeholder="Npr. 300" value={inputMealCalorieValue} onChange={(event) => {
                    setInputMealCalorieValue(event.currentTarget.value);
                }}/>

                <select value={inputMealTypeValue} onChange={(event) => {
                    setInputMealTypeValue(event.currentTarget.value);
                }}>
                    <option value="" disabled>Izaberite vrstu obroka</option>
                    <option value="breakfast">Doručak</option>
                    <option value="lunch">Ručak</option>
                    <option value="dinner">Večera</option>
                    <option value="snack">Užina</option>
                </select>

                {inputError && <p>{inputError}</p>}

                <button type="button" onClick={() => {
                    addMeal();
                }}>+ Dodaj obrok
                </button>
            </form>
        </>

    );
}

export default MealForm;