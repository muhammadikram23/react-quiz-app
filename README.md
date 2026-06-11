# Quiz App

A dynamic and interactive Quiz Application built with React that fetches real-time trivia questions from an external API. The application allows users to answer randomized multiple-choice questions, tracks their score throughout the quiz, and displays a final result upon completion.

This project demonstrates modern React development practices, including state management with Hooks, API integration, conditional rendering, and dynamic UI updates.

---

## 🚀 Features

* Fetches quiz questions from a public Trivia API
* Randomizes answer options for every question
* Interactive multiple-choice question interface
* Real-time score calculation
* Result screen displayed after quiz completion
* Loading and error state handling
* Responsive and clean user interface
* Built using React Functional Components and Hooks

---

## 📸 Project Overview

The application follows a simple quiz flow:

1. Fetch quiz questions from the API.
2. Display one question at a time.
3. Shuffle answer options to prevent predictable patterns.
4. Allow users to select an answer.
5. Calculate score based on correct responses.
6. Display final results after all questions are completed.

---

## 🛠️ Technologies Used

* React.js
* JavaScript (ES6+)
* Axios
* React Hooks

  * useState
  * useEffect
* Fast Shuffle
* CSS (Inline Styling)

---

## 📦 Dependencies

```bash
npm install axios
npm install fast-shuffle
```

Or install all dependencies:

```bash
npm install
```

---

## 📂 Project Structure

```text
quiz-app/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/quiz-app.git
```

### Navigate to the Project Directory

```bash
cd quiz-app
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:5173
```

---

## 🔍 How It Works

### Fetching Questions

The application retrieves quiz questions from the Trivia API using Axios.

```javascript
axios('https://the-trivia-api.com/v2/questions')
```

### Randomizing Answers

Correct and incorrect answers are merged and shuffled before rendering.

```javascript
shuffle([
  ...data[index].incorrectAnswers,
  data[index].correctAnswer
])
```

### Score Calculation

Each correct answer awards:

```text
10 Points
```

The final score is displayed once all questions have been answered.

---

## 🎯 Learning Objectives

This project was developed to strengthen understanding of:

* React Functional Components
* React Hooks
* API Integration
* State Management
* Conditional Rendering
* Event Handling
* Dynamic Data Rendering
* JavaScript Array Manipulation
* User Interface Development

---

## 🔮 Future Improvements

Potential enhancements include:

* Timer for each question
* Difficulty level selection
* Category-based quizzes
* High score tracking
* Local Storage integration
* Restart quiz functionality
* Progress indicator
* Sound effects and animations
* Dark Mode support
* Responsive mobile optimization

---

## 📊 Application Flow

```text
Start Quiz
    │
    ▼
Fetch Questions
    │
    ▼
Display Question
    │
    ▼
Select Answer
    │
    ▼
Calculate Score
    │
    ▼
Next Question
    │
    ▼
Quiz Completed
    │
    ▼
Show Final Result
```

---

## 👨‍💻 Author

Muhammad Ikram

Frontend Developer focused on building modern, responsive, and interactive web applications using React and JavaScript.

---

## 📄 License

This project is open-source and available under the MIT License.
