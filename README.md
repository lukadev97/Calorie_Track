# 🥗 CalorieTrack

## 📌 About the Project

CalorieTrack is a React web application styled with **Bootstrap 5** and a **mobile-first** layout, designed to help
users track daily meals, calories (`kcal`), and progress toward a configurable daily calorie goal.

The application features a calm, low-contrast medium-dark blue visual identity (`#4e799e` background with soft blue
`.calorie-card` and `.calorie-subcard` surfaces and `#2f587a` primary actions) while keeping all core state management,
validation, calculations, and resets inside `Home.jsx` and routing inside `App.jsx` via `react-router-dom`.

When opened on the home route (`/`), the user can set or update a daily calorie goal, add meals with a name, calorie
value, and meal type (`breakfast`, `lunch`, `dinner`, `snack`), review and delete individual meals, inspect per-meal
calorie progress bars against the daily goal, and reset the day with a single action. Unmatched routes fall back cleanly
to `NotFoundPage`.

## ✨ Features

- **Daily Calorie Summary & Goal Management:** View the active daily calorie goal, total consumed calories, remaining
  calories, goal-met status, or excess calories over the daily target, and update the daily goal at any time.
- **Meal Entry with Validation:** Add meals with a title, calorie amount (`kcal`), and meal type, with input validation
  preventing empty fields or calorie values less than or equal to zero.
- **Meal List & Deletion:** View all logged meals for the current day along with total item count, meal type, calorie
  badge, and per-item delete action (automatically hiding statistics when the list becomes empty).
- **Per-Meal Calorie Statistics:** Displays percentage of the daily goal, a visual progress bar, color-coded status
  indicators, and remaining or exceeded calorie feedback for each meal.
- **New Day Reset:** Clears all logged meals and hides meal statistics in one click to start tracking a fresh day.
- **Client-Side Routing & 404 Fallback:** Uses `react-router-dom` in `App.jsx` to route `/` to `Home.jsx` and `*` to
  `NotFoundPage.jsx` for unmatched paths.
- **Mobile-First Bootstrap 5 & Low-Contrast Blue Theme:** Responsive layout built with Bootstrap 5 grid and components
  paired with a calm medium-dark blue palette (`#4e799e`, `#c4d9ea`, `#d1e3f1`, `#2f587a`).

## 🛠️ Technologies Used

- **React** (`useState`) — Used exclusively for local component state management.
- **React Router** (`react-router-dom`) — Handles client-side routing.
- **Bootstrap 5** (`bootstrap/dist/css/bootstrap.min.css`) — Provides responsive layout and UI components.
- **CSS3** (`App.css` custom theme classes) — Handles custom styling and visual identity.
- **JavaScript (ES6+)**

### State Management

The application uses React's `useState` hook exclusively for state management.

- No `useEffect` hook is used.
- No React Context API or `useContext` is used.
- Application state, validation, calculations, and reset logic are handled through component state and props.
- No persistent storage is implemented (e.g. `localStorage` or `sessionStorage`).
- All application data is stored in React component state and is lost when the page is refreshed or the application is
  reloaded.

## 🧩 Project Structure & Components

- **`src/App.jsx`** — Configures `BrowserRouter`, `Routes`, and `Route` entries (`/` for `Home` and `*` for
  `NotFoundPage`).
- **`src/Pages/Home.jsx`** — Holds main application state (`mealList`, `dailyGoal`, `showMealStatistics`), calorie sum
  calculation, and renders the page sections.
- **`src/Pages/NotFoundPage.jsx`** — Fallback view displayed for unmatched routes.
- **`src/Components/CalorieSummary.jsx`** — Displays daily goal, consumed/remaining/excess calories, daily goal update
  form, and `ProgressBar`.
- **`src/Components/MealForm.jsx`** — Form for adding a new meal (`Naziv obroka`, `Kalorije (kcal)`, `Vrsta obroka`)
  with validation and error feedback.
- **`src/Components/MealList.jsx`** — Lists added meals, shows item count, and handles removing individual meals.
- **`src/Components/MealItem.jsx`** — Renders a single meal entry with title, type, calorie count, and delete button.
- **`src/Components/MealStatistics.jsx`** — Computes per-meal goal percentages, progress bar widths/colors, and
  remaining or over-limit messages.
- **`src/Templates/Header.jsx`** — Top header section for the page.
- **`src/Templates/Snippets/NewDayButton.jsx`** — Action button that clears meals and resets statistics visibility for a
  new day.
- **`src/helpers/`** — Helper functions for non-component utility logic.

## 📥 Installation and Running the Project

Follow these steps to download and run CalorieTrack locally using WebStorm or your terminal.

### 1. Clone the Repository

Open your terminal and run:

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd <project-folder>
```

### 3. Install Dependencies

Install project packages and React Router:

```bash
npm install
npm install react-router-dom
```

### 4. Open the Project in WebStorm

1. Start WebStorm.
2. Select **File → Open**.
3. Navigate to the downloaded project folder and open it.

### 5. Run the Application

Start the development server from the terminal or WebStorm run configuration:

```bash
npm run dev
```

Or, depending on your project template:

```bash
npm start
```

Open the local URL shown in the terminal in your browser.

## 🚀 How to Use

1. **Open the application:** You land on the main view (`/`) with a default daily goal (2000 kcal) and an empty meal
   list.
2. **Set or update your daily goal:** Enter a positive number in `Novi dnevni cilj (kcal)` inside `Dnevni pregled` and
   click `Postavi cilj`.
3. **Add a meal:** Fill in `Naziv obroka`, `Kalorije (kcal)` (greater than 0), and `Vrsta obroka`, then click
   `+ Dodaj obrok`.
4. **Review meals and statistics:** Check your logged items in `Danasnji obroci` and inspect per-meal goal progress in
   `Kalorije po obroku`.
5. **Delete a meal or start a new day:** Click the delete icon on any meal item to remove it, or click `Novi dan` to
   clear all meals and reset the day's view.
6. **Handle unknown routes:** Visiting any undefined path displays `NotFoundPage` (return to `/` via the browser
   navigation or address bar).

## 🌍 Language

Serbian (user interface labels, validation messages, and calorie status feedback).
