# FIRST & FOLLOW Calculator

A React-based web application designed to calculate FIRST and FOLLOW sets for Context-Free Grammars (CFGs).

This tool simplifies compiler design concepts by allowing students to enter grammar productions and automatically generate their corresponding FIRST and FOLLOW sets.

## Features

- Enter Context-Free Grammar (CFG) productions.
- Automatically parse grammar rules.
- Calculate FIRST sets for all non-terminals.
- Calculate FOLLOW sets for all non-terminals.
- Supports multiple production alternatives using `|`.
- Supports epsilon (ε) productions.
- Supports terminal and non-terminal symbols.
- Handles Windows and Linux line breaks.
- Displays FIRST and FOLLOW results in a structured layout.
- Simple and interactive user interface.

## Example Grammar

```text
E -> T E'
E' -> + T E' | ε
T -> F T'
T' -> * F T' | ε
F -> ( E ) | id
```

## Example Output

**FIRST Sets**

```text
FIRST(E)  = { (, id }
FIRST(E') = { +, ε }
FIRST(T)  = { (, id }
FIRST(T') = { *, ε }
FIRST(F)  = { (, id }
```

**FOLLOW Sets**

```text
FOLLOW(E)  = { $, ) }
FOLLOW(E') = { $, ) }
FOLLOW(T)  = { +, $, ) }
FOLLOW(T') = { +, $, ) }
FOLLOW(F)  = { *, +, $, ) }
```

## Rules for Entering Grammar

- Use `->` to define production rules.
- Use `|` to separate multiple productions.
- Use `ε` to represent epsilon.
- Write each production on a separate line.
- Use spaces between grammar symbols.
- The first production's left-hand side is treated as the start symbol.
- The application is designed for Context-Free Grammars (CFGs).

## Technology Stack

- React.js
- JavaScript (ES6+)
- CSS
- React Hooks (`useState`)

## Project Structure

```text
FIRST-FOLLOW-Calculator/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/Rajeev142/First-And-Follow-Calculator.git
```

**2. Navigate to the project directory**

```bash
cd FIRST-FOLLOW-Calculator
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## How It Works

1. Enter your CFG production rules in the input area.
2. Click the Calculate button.
3. The application parses the grammar productions.
4. It calculates FIRST sets using grammar production rules.
5. It calculates FOLLOW sets using FIRST and FOLLOW dependencies.
6. The results are displayed separately for each non-terminal.

## Purpose

The main objective of this project is to make Compiler Design concepts easier to understand and practice.

Instead of calculating FIRST and FOLLOW sets manually, students can enter grammar productions and get results instantly.

This project is especially useful for students studying Compiler Design and Syntax Analysis.

## Author

**Rajeev Kumar**

B.Tech – Computer Science and Engineering

GIFT Autonomous, Bhubaneswar
