# projects_from_react_studies

This repository is a collection of projects built while studying React.


## Repository structure

```text
00-tic-tac-toe/            Two-player Tic-Tac-Toe game
01-investment-calculator/  Investment growth calculator
02-countdown/              Timer challenges
03-project-manager/        Project and task manager
04-quiz/                   Timed React knowledge quiz
05-react-forms/            Login and sign-up forms with validation
REACT_STUDY_TRACKER.md     React concepts practiced in the projects
```

## Running a project

Each project is a separate app. From the repository root, replace `<project-directory>` with the directory name listed above:

```bash
cd <project-directory>
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## React concepts

See the [React Study Tracker](./REACT_STUDY_TRACKER.md).

## Investment Calculator

Calculates investment growth over time based on the initial investment, annual contributions, expected return, and investment duration.


## Quiz

Answer multiple-choice questions about React, each with a 10-second timer. The quiz shows a completion summary with the percentages of correct, incorrect, and skipped answers.

## React Forms

Navigate between login and sign-up forms. Login validates inputs on blur, while
sign-up validates submitted form data through a React form action and preserves
entries when validation errors are shown.


## Project Manager

Create, select, and delete projects with a title, description, and due date. Add and delete tasks associated with each project.


## Timer Challenges

Set a player name, then try to stop each timer as close as possible to its target. The app includes four challenges from 1 to 15 seconds and shows your score or a timeout result when a challenge ends.


## Tic-Tac-Toe

A classic two-player game where players take turns marking the board. The first player to get three in a row wins.

