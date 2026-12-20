import {useState} from "react";

const MealForm = () => {
    const [inputMealValue, setInputMealValue] = useState("");
    const [inputMealCalorieValue, setInputMealCalorieValue] = useState("");
    const [inputMealTypeValue, setInputMealTypeValue] = useState("");

    function addMeal() {
        if (inputMealValue.trim() === "" || inputMealCalorieValue === "" || Number(inputMealCalorieValue) <= 0 || inputMealTypeValue === "") {
            return;
        }

        console.log('works')//

        setInputMealValue("");
        setInputMealCalorieValue("");
        setInputMealTypeValue("");
    }

    return (
        <form>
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

            <button type="button" onClick={() => {
                addMeal();
            }}>+ Dodaj obrok
            </button>
        </form>
    );
}

export default MealForm;