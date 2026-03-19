import React, { useState } from "react";
import "./App.css";

// ----------------------
// Parse Grammar
// ----------------------
function parseGrammar(input) {
  const lines = input
    .split(/\r?\n/) // FIXED (handles Windows/Linux)
    .map((line) => line.trim())
    .filter(Boolean);

  const productions = {};

  lines.forEach((line) => {
    const parts = line.split("->");
    if (parts.length !== 2) return;

    const lhs = parts[0].trim();
    const rhs = parts[1].trim();

    productions[lhs] = rhs.split("|").map((prod) =>
      prod
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    );
  });

  return productions;
}

// ----------------------
// Compute FIRST Sets
// ----------------------
function computeFirst(productions) {
  const first = {};

  Object.keys(productions).forEach((nt) => {
    first[nt] = new Set();
  });

  let changed = true;

  while (changed) {
    changed = false;

    for (const nt in productions) {
      for (const prod of productions[nt]) {
        let allEpsilon = true;

        for (let symbol of prod) {
          // ε case
          if (symbol === "ε") {
            if (!first[nt].has("ε")) {
              first[nt].add("ε");
              changed = true;
            }
            allEpsilon = false;
            break;
          }

          // Terminal
          if (!productions[symbol]) {
            if (!first[nt].has(symbol)) {
              first[nt].add(symbol);
              changed = true;
            }
            allEpsilon = false;
            break;
          }

          // Non-terminal
          for (let s of first[symbol] || []) {
            if (s !== "ε" && !first[nt].has(s)) {
              first[nt].add(s);
              changed = true;
            }
          }

          if (!first[symbol].has("ε")) {
            allEpsilon = false;
            break;
          }
        }

        if (allEpsilon) {
          if (!first[nt].has("ε")) {
            first[nt].add("ε");
            changed = true;
          }
        }
      }
    }
  }

  return first;
}

// ----------------------
// Compute FOLLOW Sets
// ----------------------
function computeFollow(productions, first) {
  const follow = {};

  Object.keys(productions).forEach((nt) => {
    follow[nt] = new Set();
  });

  // Start symbol
  const startSymbol = Object.keys(productions)[0];
  follow[startSymbol].add("$");

  let changed = true;

  while (changed) {
    changed = false;

    for (const nt in productions) {
      for (const prod of productions[nt]) {
        for (let i = 0; i < prod.length; i++) {
          const symbol = prod[i];

          // Skip terminals
          if (!productions[symbol]) continue;

          const nextSymbols = prod.slice(i + 1);
          let tempSet = new Set();
          let allEpsilon = true;

          if (nextSymbols.length === 0) {
            // Add FOLLOW of LHS
            const sizeBefore = follow[symbol].size;

            for (let f of follow[nt]) {
              follow[symbol].add(f);
            }

            if (follow[symbol].size > sizeBefore) changed = true;
          } else {
            // Process next symbols
            for (let next of nextSymbols) {
              if (productions[next]) {
                // Non-terminal
                for (let f of first[next]) {
                  if (f !== "ε") tempSet.add(f);
                }

                if (!first[next].has("ε")) {
                  allEpsilon = false;
                  break;
                }
              } else {
                // Terminal
                tempSet.add(next);
                allEpsilon = false;
                break;
              }
            }

            const sizeBefore = follow[symbol].size;

            // Add FIRST(nextSymbols)
            for (let f of tempSet) {
              follow[symbol].add(f);
            }

            // If all derive ε → add FOLLOW(LHS)
            if (allEpsilon) {
              for (let f of follow[nt]) {
                follow[symbol].add(f);
              }
            }

            if (follow[symbol].size > sizeBefore) changed = true;
          }
        }
      }
    }
  }

  return follow;
}

// ----------------------
// React Component
// ----------------------
function App() {
  const [grammar, setGrammar] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    try {
      const productions = parseGrammar(grammar);

      if (Object.keys(productions).length === 0) {
        alert("Invalid grammar!");
        return;
      }

      const first = computeFirst(productions);
      const follow = computeFollow(productions, first);

      setResult({ first, follow });
    } catch (err) {
      console.error(err);
      alert("Error processing grammar.");
    }
  };

  return (
    <div className="container">
      <h1>FIRST & FOLLOW Calculator</h1>

      <textarea
        rows="8"
        placeholder={`Example Grammar:
E -> T E'
E' -> + T E' | ε
T -> F T'
T' -> * F T' | ε
F -> ( E ) | id`}
        value={grammar}
        onChange={(e) => setGrammar(e.target.value)}
      />

      <button onClick={calculate}>Calculate</button>

      {result && (
        <div className="output-landscape">
          <div>
            <h2>FIRST</h2>
            {Object.entries(result.first).map(([key, val]) => (
              <p key={key}>
                FIRST({key}) = {`{ ${[...val].sort().join(", ")} }`}
              </p>
            ))}
          </div>

          <div>
            <h2>FOLLOW</h2>
            {Object.entries(result.follow).map(([key, val]) => (
              <p key={key}>
                FOLLOW({key}) = {`{ ${[...val].sort().join(", ")} }`}
              </p>
            ))}
          </div>

          <div>
            <h3>Note:</h3>
            <p>✔ Only CFG is accepted</p>
            <p>✔ Use spaces between symbols (e.g., E → T E')</p>
            <p>✔ Use ε for epsilon</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;