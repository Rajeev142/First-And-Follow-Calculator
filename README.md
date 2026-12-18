# FIRST & FOLLOW Calculator

A simple, interactive, and efficient web-based tool built with React.js to calculate **FIRST and FOLLOW sets of Context-Free Grammars (CFGs)**.

The application automates the computation of FIRST and FOLLOW sets, helping Computer Science students understand and practice fundamental concepts of Compiler Design and Syntax Analysis without performing repetitive manual calculations.

## Overview

In Compiler Design, FIRST and FOLLOW sets play an important role in constructing predictive parsing tables and designing LL(1) parsers.

This application makes the process easier by allowing users to enter grammar productions and instantly obtain the corresponding FIRST and FOLLOW sets in a structured and readable format.

## Features

- **Automatic FIRST Set Calculation:** Computes FIRST sets for all non-terminals.
- **Automatic FOLLOW Set Calculation:** Determines FOLLOW sets using grammar dependencies.
- **CFG Grammar Parsing:** Parses user-defined Context-Free Grammar productions.
- **Multiple Production Alternatives:** Supports multiple alternatives using the `|` operator.
- **Epsilon Production Support:** Handles epsilon (`ε`) productions.
- **Terminal & Non-Terminal Support:** Processes different grammar symbols.
- **Cross-Platform Line Handling:** Supports both Windows and Linux line breaks.
- **Interactive Interface:** Provides a clean and user-friendly experience.
- **Structured Results:** Displays FIRST and FOLLOW sets separately for easy understanding.

## Example Grammar

Enter the following grammar into the application:

```text
E -> T E'
E' -> + T E' | ε
T -> F T'
T' -> * F T' | ε
F -> ( E ) | id
```

## Sample Output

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

## Grammar Input Guidelines

Follow these rules while entering grammar productions:

1. Use `->` to separate the left-hand side and right-hand side.
2. Use `|` to define multiple production alternatives.
3. Use `ε` to represent epsilon (empty string).
4. Write each production on a separate line.
5. Separate grammar symbols using spaces.
6. The left-hand side of the first production is considered the start symbol.
7. Ensure that all productions follow the CFG format.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Grammar parsing and set computation |
| CSS | User interface and styling |
| React Hooks (`useState`) | State management |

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

## Installation & Setup

Follow these steps to run the project locally.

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

Open the local URL displayed in your terminal to access the application.

## How It Works

1. Enter the Context-Free Grammar productions into the input area.
2. Click the **Calculate** button.
3. The application parses the entered grammar.
4. FIRST sets are calculated for every non-terminal.
5. FOLLOW sets are computed based on grammar rules and dependencies.
6. The calculated results are displayed in a structured format.

## Learning Objectives

This project demonstrates the practical implementation of important Compiler Design concepts, including:

- Context-Free Grammar (CFG) representation.
- Grammar parsing and production handling.
- FIRST set computation.
- FOLLOW set computation.
- Epsilon production handling.
- Dependency-based set computation.

## Use Cases

- Practicing Compiler Design concepts.
- Understanding FIRST and FOLLOW set computation.
- Verifying manually calculated grammar results.
- Preparing for Compiler Design examinations and practical assignments.
- Learning the fundamentals of syntax analysis.

## Author

**Rajeev Kumar**

B.Tech – Computer Science and Engineering  
GIFT Autonomous, Bhubaneswar

---

**Built to make Compiler Design concepts easier to understand, practice, and implement.**
