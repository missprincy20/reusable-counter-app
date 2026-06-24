# Reusable Counter App

A simple React application that demonstrates the use of a custom hook for reusable state management.

## Features

* Multiple counters with different initial values
* Increment counter value
* Decrement counter value
* Reset counter to its initial value
* Reusable `useCounter` custom hook
* Reusable `Counter` component
* Clean and responsive UI

## Project Structure

```text
src
├── components
│   └── Counter.jsx
├── hooks
│   └── useCounter.js
├── App.js
└── index.js
```

## Technologies Used

* React
* JavaScript
* CSS
* React Hooks (`useState`)
* Custom Hooks

## How It Works

The application uses a custom hook called `useCounter` to manage counter logic. This hook provides:

* count
* increment()
* decrement()
* reset()

The same hook is reused by multiple Counter components, avoiding duplicate code and improving maintainability.

## Getting Started

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm start
```

4. Open your browser and visit:

```text
http://localhost:3000
```

## Learning Outcomes

Through this project, I learned:

* Creating custom React hooks
* Reusing logic across components
* Managing state with useState
* Passing data using props
* Building reusable React components
* Organizing React projects with a clean folder structure

## Author

Princy Patle
