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
        <section className="card calorie-card rounded-4 shadow-sm mb-3 mb-md-4">
            <div className="card-body p-3 p-sm-4">
                <form onSubmit={(event) => event.preventDefault()} className="row g-2 g-md-3 align-items-end">
                    <div className="col-12 col-md-5">
                        <label htmlFor="mealTitle" className="form-label small fw-semibold mb-1">
                            Naziv obroka
                        </label>
                        <input
                            id="mealTitle"
                            type="text"
                            className="form-control rounded-3"
                            placeholder="Npr. pohovana piletina"
                            value={inputMealValue}
                            onChange={(event) => {
                                setInputMealValue(event.currentTarget.value);
                            }}
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-md-3">
                        <label htmlFor="mealCalories" className="form-label small fw-semibold mb-1">
                            Kalorije (kcal)
                        </label>
                        <input
                            id="mealCalories"
                            type="number"
                            className="form-control rounded-3"
                            placeholder="Npr. 300"
                            value={inputMealCalorieValue}
                            onChange={(event) => {
                                setInputMealCalorieValue(event.currentTarget.value);
                            }}
                        />
                    </div>

                    <div className="col-12 col-sm-6 col-md-4">
                        <label htmlFor="mealType" className="form-label small fw-semibold mb-1">
                            Vrsta obroka
                        </label>
                        <select
                            id="mealType"
                            className="form-select rounded-3"
                            value={inputMealTypeValue}
                            onChange={(event) => {
                                setInputMealTypeValue(event.currentTarget.selectedOptions[0].text);
                            }}
                        >
                            <option value="" disabled>Izaberite vrstu obroka</option>
                            <option value="breakfast">Doručak</option>
                            <option value="lunch">Ručak</option>
                            <option value="dinner">Večera</option>
                            <option value="snack">Užina</option>
                        </select>
                    </div>

                    {inputError && (
                        <div className="col-12">
                            <p className="text-danger small fw-semibold mb-0">{inputError}</p>
                        </div>
                    )}

                    <div className="col-12 d-grid d-sm-flex justify-content-sm-end mt-2">
                        <button
                            type="button"
                            className="btn btn-calorie-primary fw-semibold px-3 py-2 rounded-3"
                            onClick={() => {
                                addMeal();
                            }}
                        >
                            + Dodaj obrok
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default MealForm;