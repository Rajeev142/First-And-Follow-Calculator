# FIRST & FOLLOW Calculator

**A Web-Based Compiler Design Tool for Automatic FIRST and FOLLOW Set Computation**

FIRST & FOLLOW Calculator is an interactive web application built with React.js that automates the computation of FIRST and FOLLOW sets for Context-Free Grammars (CFGs).

Designed for Computer Science students, the application simplifies fundamental Compiler Design concepts by allowing users to enter grammar productions and instantly obtain structured FIRST and FOLLOW sets.

It handles multiple production alternatives, epsilon (ε) productions, recursive dependencies and grammar parsing through iterative set-generation techniques.

## Overview

In Compiler Design, FIRST and FOLLOW sets are essential concepts used in syntax analysis and the construction of LL(1) predictive parsing tables.

Calculating these sets manually can become complicated when grammars contain multiple production alternatives, recursive dependencies or epsilon productions.

The FIRST & FOLLOW Calculator simplifies this process by automating grammar analysis and set computation.

Users can enter their own Context-Free Grammar productions, and the application calculates the corresponding FIRST and FOLLOW sets for every non-terminal.

## Features

### 1. Automatic FIRST Set Calculation
- Automatically calculates FIRST sets for all non-terminals.
- Identifies terminals that can appear at the beginning of derived strings.
- Handles direct and indirect production dependencies.
- Supports epsilon (ε) derivations.
- Processes productions containing multiple symbols.

### 2. Automatic FOLLOW Set Calculation
- Automatically calculates FOLLOW sets for all non-terminals.
- Identifies terminals that can appear immediately after a non-terminal.
- Adds the end-marker ($) to the FOLLOW set of the start symbol.
- Handles dependencies between multiple non-terminals.
- Supports epsilon-based production rules.
- Repeats computation until no additional symbols can be added.

### 3. Context-Free Grammar Parsing
- Accepts user-defined CFG productions.
- Supports standard production notation (`->`).
- Supports multiple alternatives using (`|`).
- Identifies terminals and non-terminals.
- Processes multiple productions for the same non-terminal.
- Handles different whitespace and line-break arrangements.

### 4. Multiple Production Alternatives

Supports multiple alternatives within a single production rule.

Example:

```text
A -> a B | b C | ε
```

This represents three possible production alternatives for the non-terminal `A`.

### 5. Epsilon Production Support
- Supports epsilon (ε) productions.
- Identifies nullable non-terminals.
- Handles epsilon propagation during FIRST computation.
- Considers nullable symbols while calculating FOLLOW sets.

### 6. Interactive User Interface
- Simple and user-friendly grammar input interface.
- Easy modification of grammar productions.
- Separate FIRST and FOLLOW result sections.
- Structured and readable output.
- Interactive grammar analysis.

### 7. Cross-Platform Input Handling
- Supports Windows and Linux line endings.
- Handles different whitespace arrangements.
- Accepts grammar productions on separate lines.

## Understanding FIRST and FOLLOW Sets

### FIRST Set

The FIRST set of a grammar symbol X contains all terminals that can appear at the beginning of any string derived from X.

If X can derive the empty string, epsilon (ε) is also included in FIRST(X).

**Basic Rules:**

1. If X is a terminal, FIRST(X) = {X}.
2. If X produces epsilon, include ε in FIRST(X).
3. If X produces a terminal as the first symbol, include that terminal.
4. If X produces a non-terminal Y, include FIRST(Y) except ε.
5. If Y can derive ε, examine the next symbol in the production.
6. If every symbol in a production can derive ε, include ε in FIRST(X).

### FOLLOW Set

The FOLLOW set of a non-terminal A contains all terminals that can appear immediately to the right of A in some sentential form derived from the grammar's start symbol.

The end-marker ($) is included in the FOLLOW set of the start symbol.

**Basic Rules:**

1. Add $ to the FOLLOW set of the start symbol.
2. For a production A → αBβ, add FIRST(β) except ε to FOLLOW(B).
3. If β can derive ε, add FOLLOW(A) to FOLLOW(B).
4. For a production A → αB, add FOLLOW(A) to FOLLOW(B).
5. Repeat the process until no FOLLOW set changes.

## Example Grammar

Enter the following grammar into the application:

```text
E -> T E'
E' -> + T E' | ε
T -> F T'
T' -> * F T' | ε
F -> ( E ) | id
```

This is a commonly used expression grammar in Compiler Design that demonstrates operator precedence and arithmetic expression parsing.

### Sample Output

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

Follow these conventions when entering grammar productions:

| Symbol | Description |
|---|---|
| `->` | Separates the left-hand side and right-hand side |
| `|` | Separates multiple production alternatives |
| `ε` | Represents an epsilon production |
| `$` | Represents the end-of-input marker in FOLLOW sets |
| Space | Separates individual grammar symbols |
| New line | Separates different grammar productions |

**Important Guidelines:**

- Write each production on a separate line.
- Use `->` between the left-hand side and right-hand side.
- Use `|` for multiple production alternatives.
- Represent empty productions using `ε`.
- Separate individual grammar symbols using spaces.
- Maintain consistent non-terminal representations.
- The left-hand side of the first production is considered the start symbol.

## How It Works

The application follows a systematic process to calculate FIRST and FOLLOW sets.

1. **Grammar Input:** Users enter their Context-Free Grammar productions.
2. **Grammar Parsing:** The application identifies production rules, terminals, non-terminals and epsilon productions.
3. **FIRST Initialization:** FIRST sets are initialized for all identified non-terminals.
4. **FIRST Computation:** The application evaluates production rules and iteratively calculates FIRST sets until no further changes occur.
5. **FOLLOW Initialization:** FOLLOW sets are initialized, and `$` is added to the start symbol.
6. **FOLLOW Computation:** The application evaluates production dependencies and propagates the appropriate symbols.
7. **Result Generation:** The calculated FIRST and FOLLOW sets are displayed separately in a structured format.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the interactive user interface |
| JavaScript (ES6+) | Grammar parsing and FIRST/FOLLOW computation |
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| React Hooks | Managing application state using useState |
| Vite | Development server and build environment |

## Project Structure

```text
FIRST-AND-FOLLOW-CALCULATOR/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to clone and run the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS version recommended)
- npm
- Git
- Visual Studio Code (or any code editor)

### 1. Clone the Repository

```bash
git clone https://github.com/Rajeev142/First-And-Follow-Calculator.git
```

### 2. Navigate to the Project Directory

```bash
cd First-And-Follow-Calculator
```

### 3. Open the Project in VS Code

```bash
code .
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Open the Application

After starting the development server, Vite will display a local URL in your terminal.

Open that URL in your browser to access the FIRST & FOLLOW Calculator.

## Learning Objectives

This project provides practical experience with:

- Understanding Context-Free Grammars.
- Representing grammar productions programmatically.
- Identifying terminals and non-terminals.
- Understanding FIRST and FOLLOW set computation.
- Implementing grammar parsing techniques.
- Handling epsilon productions and nullable non-terminals.
- Understanding recursive and indirect grammar dependencies.
- Implementing iterative algorithms for set computation.
- Applying Compiler Design concepts using JavaScript.
- Building interactive web applications using React.js.

## Applications and Use Cases

The FIRST & FOLLOW Calculator is useful for:

- Computer Science and Engineering students studying Compiler Design.
- Practicing Context-Free Grammar problems.
- Understanding predictive parsing and syntax analysis.
- Verifying manually calculated FIRST and FOLLOW sets.
- Preparing for university examinations and laboratory assignments.
- Learning the fundamentals of LL(1) parsing.
- Demonstrating practical implementations of theoretical compiler concepts.

## Future Enhancements

Potential improvements to the application include:

- LL(1) Predictive Parsing Table Generation.
- Grammar validation and error reporting.
- Detection of left recursion.
- Left factoring of grammar productions.
- Step-by-step FIRST and FOLLOW calculation explanations.
- Support for additional grammar input formats.
- Interactive visualization of grammar dependencies.
- String validation using generated predictive parsing tables.

## Author

**Rajeev Kumar**

B.Tech – Computer Science and Engineering  
GIFT Autonomous, Bhubaneswar

GitHub: [Rajeev142](https://github.com/Rajeev142/)

---

Developed to make Compiler Design concepts easier to understand through automation, interactive learning and practical implementation.

