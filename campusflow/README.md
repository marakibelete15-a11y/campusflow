# CampusFlow

A simple student assignment and exam planner built with HTML, CSS, and JavaScript. Track deadlines, manage exam schedules, and save data locally in the browser.

## Tech Stack
- HTML5
- CSS3
- JavaScript (ES modules)
- LocalStorage (browser)

## How to run locally
1. Clone or download this repository.
2. Open the `campusflow` folder in VS Code.
3. Use the Live Server extension **or** run a local server with:
   
   ```sh
   python3 -m http.server
   ```
   
   Then open [http://localhost:8000](http://localhost:8000) in your browser.

> **Note:** ES modules require a web server. Opening index.html directly may not work.

## Project structure

```
campusflow/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.js
│   ├── ui.js
│   ├── assignments.js
│   ├── exams.js
│   ├── upcoming.js
│   ├── validation.js
│   └── storage.js
├── docs/
│   └── .gitkeep
├── vercel.json
├── .gitignore
└── README.md
```
