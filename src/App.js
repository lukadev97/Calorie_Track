import Header from "./Components/Header";
import CalorieSummary from "./Components/CalorieSummary";
import MealForm from "./Components/MealForm";
import {useState} from "react";
import MealList from "./Components/MealList";
import MealStatistics from "./Components/MealStatistics";
import NewDayButton from "./Components/NewDayButton";

const App = () => {
    const [mealList, setMealList] = useState([]);
    const [dailyGoal, setDailyGoal] = useState(2000);

    const [showMealStatistics, setShowMealStatistics] = useState(false);

    const calorieSum = () => {
        return mealList.reduce((sum, meal) => sum + meal.calorie, 0);
    }

    return (
        <>
            <Header/>
            <CalorieSummary meals={mealList} dailyGoal={dailyGoal} onDailyGoal={setDailyGoal} onCalorieSum={calorieSum}/>
            <MealForm onAddMeal={setMealList} onShowStatistics={setShowMealStatistics}/>
            <MealList mealList={mealList} onRemoveMeal={setMealList} showStatistics={showMealStatistics} onShowStatistics={setShowMealStatistics}/>
            <MealStatistics showStatistics={showMealStatistics} mealList={mealList} dailyGoal={dailyGoal}/>
            <NewDayButton onDeleteMeals={setMealList} onShowStatistics={setShowMealStatistics}/>
        </>
    );
}

export default App;
