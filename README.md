FIRST & FOLLOW Calculator 

A web-based FIRST & FOLLOW Calculator developed using React.js to automate the computation of FIRST and FOLLOW sets for Context-Free Grammars (CFGs).

The application is designed to help Computer Science students understand, practice, and verify fundamental concepts of Compiler Design and Syntax Analysis. Instead of calculating FIRST and FOLLOW sets manually, users can enter grammar productions and obtain accurate, structured results through an interactive interface.

The project combines theoretical Compiler Design concepts with practical web development, providing an accessible platform for learning and experimenting with different Context-Free Grammars.

Overview 

Compiler Design is an important subject in Computer Science that focuses on the design and implementation of compilers. During syntax analysis, FIRST and FOLLOW sets are essential for constructing predictive parsing tables and implementing LL(1) parsers.

Calculating these sets manually can become complicated, particularly when a grammar contains multiple production alternatives, recursive dependencies, or epsilon (ε) productions.

The FIRST & FOLLOW Calculator simplifies this process by automating the computation using grammar parsing and iterative set-generation techniques.

Users can provide their own CFG productions, and the application analyzes the grammar to calculate the corresponding FIRST and FOLLOW sets for each non-terminal.

Key Features 1. Automatic FIRST Set Calculation Automatically calculates the FIRST set for every non-terminal in the given grammar. Identifies the terminals that can appear at the beginning of strings derived from a non-terminal. Handles direct and indirect production dependencies. Supports epsilon (ε) derivations. Accounts for productions containing multiple symbols. 2. Automatic FOLLOW Set Calculation Calculates the FOLLOW set for every non-terminal. Identifies terminals that can appear immediately after a non-terminal in a sentential form. Automatically adds the end-marker ($) to the FOLLOW set of the start symbol. Handles dependencies between multiple non-terminals. Supports epsilon-based production rules and propagation of FOLLOW sets. Repeats the computation until no additional symbols can be added. 3. Context-Free Grammar Parsing Accepts user-defined CFG productions. Parses grammar rules using the standard arrow notation (->). Supports multiple production alternatives using the pipe operator (|). Identifies left-hand-side non-terminals and right-hand-side grammar symbols. Processes multiple productions for the same non-terminal. Supports whitespace and line-break variations. 4. Multiple Production Alternatives 

The application supports multiple alternatives within a single production rule.

For example:

A -> a B | b C | ε 

This represents three possible production alternatives for the non-terminal A.

5. Epsilon Production Support Supports epsilon (ε) productions. Identifies nullable non-terminals. Handles epsilon propagation while calculating FIRST sets. Considers nullable symbols while determining FOLLOW sets. 6. Terminal and Non-Terminal Handling Processes terminals and non-terminals appearing in grammar productions. Uses the left-hand side of the first production as the start symbol. Analyzes grammar dependencies to calculate the required sets. 7. Interactive User Interface Provides a simple and user-friendly grammar input interface. Allows users to enter and modify grammar productions. Displays calculated FIRST and FOLLOW sets separately. Presents results in a structured and readable format. Makes it easier to compare and understand the computed sets. 8. Cross-Platform Line Handling Supports Windows and Linux line endings. Handles different whitespace arrangements. Allows grammar productions to be entered on separate lines. Understanding FIRST and FOLLOW Sets 

Before using the application, it is important to understand the two fundamental concepts.

FIRST Set 

The FIRST set of a grammar symbol X contains all terminals that can appear at the beginning of any string derived from X.

If X can derive the empty string, epsilon (ε) is also included in FIRST(X).

Basic Rules for FIRST Sets:

If X is a terminal, then FIRST(X) = { X }. If X produces epsilon, include ε in FIRST(X). If X produces a terminal as the first symbol, include that terminal in FIRST(X). If X produces a non-terminal Y, include FIRST(Y) except ε. If Y can derive ε, examine the next symbol in the production. If every symbol in a production can derive ε, include ε in FIRST(X). FOLLOW Set 

The FOLLOW set of a non-terminal A contains all terminals that can appear immediately to the right of A in some sentential form derived from the grammar's start symbol.

The end-marker ($) is included in the FOLLOW set of the start symbol.

Basic Rules for FOLLOW Sets:

Add $ to the FOLLOW set of the start symbol. If a production contains A → αBβ, add FIRST(β) except ε to FOLLOW(B). If β can derive ε, add FOLLOW(A) to FOLLOW(B). If a production contains A → αB, add FOLLOW(A) to FOLLOW(B). Repeat the process until no FOLLOW set changes. Example Grammar 

Enter the following grammar into the application to calculate its FIRST and FOLLOW sets.

E -> T E' E' -> + T E' | ε T -> F T' T' -> * F T' | ε F -> ( E ) | id 

This grammar represents a simple expression grammar commonly used in Compiler Design to demonstrate operator precedence and arithmetic expression parsing.

Sample Output 

FIRST Sets

FIRST(E) = { (, id } FIRST(E') = { +, ε } FIRST(T) = { (, id } FIRST(T') = { *, ε } FIRST(F) = { (, id } 

FOLLOW Sets

FOLLOW(E) = { $, ) } FOLLOW(E') = { $, ) } FOLLOW(T) = { +, $, ) } FOLLOW(T') = { +, $, ) } FOLLOW(F) = { *, +, $, ) } 

The results demonstrate how FIRST and FOLLOW sets are derived by analyzing grammar productions and their dependencies.

Grammar Input Guidelines 

To obtain the correct results, follow the grammar input conventions below.

Symbol / Rule Description -> Separates the left-hand side and right-hand side of a production. ` ` ε Represents an epsilon (empty string) production. $ Represents the end-of-input marker in FOLLOW sets. Space Separates individual grammar symbols. New line Separates different grammar productions. 

Important Guidelines:

Write each production on a separate line. Use -> between the left-hand side and right-hand side. Use | when defining multiple alternatives. Represent empty productions using ε. Separate individual grammar symbols using spaces. Ensure that each non-terminal is consistently represented throughout the grammar. The left-hand side of the first production is considered the start symbol. Use valid CFG production syntax. How It Works 

The application follows a systematic process to calculate FIRST and FOLLOW sets.

Step 1: Grammar Input 

The user enters Context-Free Grammar productions into the input area.

Step 2: Grammar Parsing 

The application reads the grammar and processes each production.

Splits the grammar into individual production rules. Identifies the left-hand side and right-hand side. Separates multiple alternatives using |. Identifies terminals, non-terminals, and epsilon productions. Step 3: FIRST Set Initialization 

The application initializes FIRST sets for the identified non-terminals and begins evaluating their production rules.

Step 4: FIRST Set Computation 

The application analyzes each production and determines which terminals can appear at the beginning of strings derived from each non-terminal.

The process continues until no additional elements can be added to any FIRST set.

Step 5: FOLLOW Set Initialization 

The application initializes FOLLOW sets and adds the end-marker ($) to the FOLLOW set of the start symbol.

Step 6: FOLLOW Set Computation 

The application examines grammar productions to identify relationships between non-terminals and transfers the appropriate terminal symbols according to the FOLLOW set rules.

Step 7: Result Generation 

After completing the calculations, the application displays the FIRST and FOLLOW sets separately for all identified non-terminals.

Technology Stack Technology Purpose React.js Building the interactive user interface using reusable components. JavaScript (ES6+) Implementing grammar parsing and FIRST/FOLLOW computation logic. HTML5 Defining the application structure. CSS3 Designing the layout, styling, and responsive interface. React Hooks (useState) Managing application state and user input. Vite Providing the development server and frontend build environment. Project Structure FIRST-FOLLOW-Calculator/ │ ├── public/ │ ├── src/ │ ├── App.jsx # Main application component │ ├── App.css # Application styling │ └── main.jsx # React application entry point │ ├── index.html # Main HTML document ├── package.json # Project dependencies and scripts ├── package-lock.json # Dependency lock file └── README.md # Project documentation Installation and Setup 

Follow these instructions to download and run the project on your local machine.

Prerequisites 

Make sure the following tools are installed:

Node.js (LTS version recommended) npm (Node Package Manager) Git Visual Studio Code or another code editor 1. Clone the Repository git clone https://github.com/Rajeev142/First-And-Follow-Calculator.git 2. Navigate to the Project Directory cd FIRST-FOLLOW-Calculator 3. Install Dependencies npm install 4. Start the Development Server npm run dev 5. Open the Application 

After starting the development server, Vite will display a local URL in the terminal.

Open that URL in your browser to access the FIRST & FOLLOW Calculator.

Learning Objectives 

This project provides practical exposure to the following Computer Science concepts:

Understanding Context-Free Grammars. Representing grammar productions programmatically. Identifying terminals and non-terminals. Understanding FIRST and FOLLOW set computation. Implementing grammar parsing techniques. Handling epsilon productions and nullable non-terminals. Understanding recursive and indirect grammar dependencies. Implementing iterative algorithms for set computation. Applying Compiler Design concepts through JavaScript. Building interactive web applications using React.js. Applications and Use Cases 

The FIRST & FOLLOW Calculator can be useful for:

Computer Science and Engineering students studying Compiler Design. Practicing Context-Free Grammar problems. Understanding predictive parsing and syntax analysis. Verifying manually calculated FIRST and FOLLOW sets. Preparing for university examinations and laboratory assignments. Learning the fundamentals of LL(1) parsing. Demonstrating the practical implementation of theoretical compiler concepts. Future Enhancements 

The application can be extended with additional Compiler Design features, such as:

LL(1) Predictive Parsing Table Generation. Grammar validation and error reporting. Detection of left recursion. Left factoring of grammar productions. Step-by-step FIRST and FOLLOW calculation explanations. Support for additional grammar input formats. Interactive visualization of grammar dependencies. String validation using the generated predictive parsing table. Author 

Rajeev Kumar

B.Tech – Computer Science and Engineering
GIFT Autonomous, Bhubaneswar

GitHub: https://github.com/Rajeev142/

Built to simplify Compiler Design concepts through automation, interactive learning, and practical.
