import {useState} from "react";
import ProgressBar from "../Templates/Snippets/ProgressBar";

const CalorieSummary = ({meals, dailyGoal, onDailyGoal, onCalorieSum}) => {
    const [inputValue, setInputValue] = useState("");
    const [inputError, setInputError] = useState("");

    const totalCalories = onCalorieSum();
    const remainingCalories = dailyGoal - totalCalories;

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
        <section className="card calorie-card border-0 rounded-4 shadow mb-3 mb-md-4">
            <div className="card-body p-3 p-sm-4">
                <div
                    className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2 pb-3 mb-3 border-bottom">
                    <div>
                        <span className="text-uppercase opacity-75 fw-semibold small d-block">Pregled dana</span>
                        <h2 className="h5 card-title fw-bold mb-0">Dnevni pregled</h2>
                    </div>

                    <span
                        className="badge btn-calorie-primary rounded-pill align-self-start align-self-sm-auto px-3 py-2 fs-6">
                        Dnevni cilj: {dailyGoal} kcal
                    </span>
                </div>

                <form className="row g-2 align-items-start mb-3" onSubmit={(event) => event.preventDefault()}>
                    <div className="col-12 col-sm-8">
                        <label htmlFor="dailyGoalInput" className="form-label small fw-semibold opacity-75 mb-1">
                            Novi dnevni cilj (kcal)
                        </label>
                        <input
                            id="dailyGoalInput"
                            type="number"
                            className={`form-control form-control-lg form-control-sm-normal ${inputError ? "is-invalid" : ""}`}
                            placeholder="Izaberi dnevni cilj"
                            value={inputValue}
                            onChange={(event) => {
                                setInputValue(event.currentTarget.value);
                            }}
                        />
                        {inputError && <div className="invalid-feedback d-block">{inputError}</div>}
                    </div>

                    <div className="col-12 col-sm-4 d-grid align-self-sm-end">
                        <button
                            type="button"
                            className="btn btn-calorie-primary fw-semibold py-2"
                            onClick={() => {
                                changeDailyGoal(inputValue);
                            }}
                        >
                            Postavi cilj
                        </button>
                    </div>
                </form>

                <div className="calorie-subcard border rounded-3 p-3 mb-2">
                    <div
                        className="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2">
                        <span className="fw-semibold">
                            Uneseno: <span className="fw-bold">{totalCalories} kcal</span>
                        </span>

                        <span className="fw-medium">
                            {remainingCalories > 0 ? (
                                <span className="text-success fw-semibold">Preostalo: {remainingCalories} kcal</span>
                            ) : remainingCalories === 0 ? (
                                <span className="badge text-bg-success rounded-pill px-3 py-1">Cilj ispunjen</span>
                            ) : (
                                <span className="text-danger fw-semibold">
                                    Prekoracili ste maksimalni unos kalorija za {totalCalories - dailyGoal} kcal!
                                </span>
                            )}
                        </span>
                    </div>
                </div>

                <ProgressBar meals={meals} dailyGoal={dailyGoal}/>
            </div>
        </section>
    );
}

export default CalorieSummary;