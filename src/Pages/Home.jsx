import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import {useState} from "react";
import Header from "../Templates/Header";
import CalorieSummary from "../Components/CalorieSummary";
import MealForm from "../Components/MealForm";
import MealList from "../Components/MealList";
import MealStatistics from "../Components/MealStatistics";
import NewDayButton from "../Templates/Snippets/NewDayButton";

const Home = () => {
    const [mealList, setMealList] = useState([]);
    const [dailyGoal, setDailyGoal] = useState(2000);

    const [showMealStatistics, setShowMealStatistics] = useState(false);

    const calorieSum = () => {
        return mealList.reduce((sum, meal) => sum + meal.calorie, 0);
    }

    return (
        <div
            className="min-vh-100 py-3 py-md-4"
            style={{backgroundColor: "#4e799e", color: "#f0f6fb"}}
        >
            <div className="container-fluid px-3 px-sm-4">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-9 col-xl-8">
                        <Header/>
                        <CalorieSummary
                            meals={mealList}
                            dailyGoal={dailyGoal}
                            onDailyGoal={setDailyGoal}
                            onCalorieSum={calorieSum}
                        />
                        <MealForm
                            onAddMeal={setMealList}
                            onShowStatistics={setShowMealStatistics}
                        />
                        <MealList
                            mealList={mealList}
                            onRemoveMeal={setMealList}
                            showStatistics={showMealStatistics}
                            onShowStatistics={setShowMealStatistics}
                        />
                        <MealStatistics
                            showStatistics={showMealStatistics}
                            mealList={mealList}
                            dailyGoal={dailyGoal}
                        />
                        <NewDayButton
                            onDeleteMeals={setMealList}
                            onShowStatistics={setShowMealStatistics}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;