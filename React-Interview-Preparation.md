# React — Complete Interview Preparation Guide

A single, structured document for React preparation, written in simple Indian English (easy to read, professional to present), arranged as a **linear learning path**: read from top to bottom and you will move from basics to interview-ready advanced topics.

Every section follows the same format:

- **Definition** — the exact line you can say in an interview.
- **Key points** — what matters and why.
- **Code** — a small but complete, runnable example.
- **Diagram** — an ASCII diagram or flowchart showing how it actually works.
- **Reference links** — official docs for deeper reading.
- A **back-to-contents link** so you can jump back to the Table of Contents at any time.

---

## How To Use This File

1. **First pass (learning):** read Phase 1 to Phase 8 in order. Each phase builds on the previous one.
2. **Second pass (revision):** read only the Definition line and the diagram of every concept.
3. **Interview week:** read PART 9 (glossary), PART 10 (best practices), PART 11 (common mistakes) and PART 12 (66 interview questions with answers).
4. All internal links are clickable (open this file in VS Code preview with `Ctrl+Shift+V`).

---

## Learning Path Map

| Phase | PART | What you will be able to explain after it |
|---|---|---|
| Phase 1 | [PART 1: FOUNDATIONS](#part-1-foundations) | What React is, JSX, components, props, state, data flow, two-way binding |
| Phase 2 | [PART 2: HOW REACT RENDERS](#part-2-how-react-renders) | Virtual DOM, reconciliation, diffing, render vs commit, batching |
| Phase 3 | [PART 3: USER INTERACTION ESSENTIALS](#part-3-user-interaction-essentials) | Events, conditional rendering, lists and keys, forms and validation |
| Phase 4 | [PART 4: WEB FOUNDATIONS FOR REACT DEVELOPERS](#part-4-web-foundations-for-react-developers) | HTTP requests, response codes, API calls, localStorage, sessionStorage, cookies |
| Phase 5 | [PART 5: HOOKS](#part-5-hooks) | Every important hook, rules of hooks, custom hooks |
| Phase 6 | [PART 6: ARCHITECTURE AND STATE MANAGEMENT](#part-6-architecture-and-state-management) | Lifting state, Context, React Router, Redux Toolkit, Zustand |
| Phase 7 | [PART 7: PERFORMANCE](#part-7-performance) | Profiling, memoization, code splitting, virtualization |
| Phase 8 | [PART 8: ADVANCED AND MODERN REACT](#part-8-advanced-and-modern-react) | Portals, error boundaries, Strict Mode, Concurrent React, React 19, SSR/RSC, testing |
| Final | [PART 9 to PART 13](#part-9-must-know-terms-glossary) | Glossary, best practices, common mistakes, 66 interview questions, revision card |

---

## Table of Contents

**PART 1: FOUNDATIONS**
- [1. What is React](#1-what-is-react)
- [2. JSX](#2-jsx)
- [3. Components and Composition](#3-components-and-composition)
- [4. Props](#4-props)
- [5. State and useState](#5-state-and-usestate)
- [6. Data Flow in React — One-Way](#6-data-flow-in-react--one-way)
- [7. Two-Way Data Binding](#7-two-way-data-binding)

**PART 2: HOW REACT RENDERS**
- [8. Virtual DOM](#8-virtual-dom)
- [9. Reconciliation and Diffing](#9-reconciliation-and-diffing)
- [10. Render vs Commit and Re-renders](#10-render-vs-commit-and-re-renders)

**PART 3: USER INTERACTION ESSENTIALS**
- [11. Event Handling](#11-event-handling)
- [12. Conditional Rendering](#12-conditional-rendering)
- [13. Lists and Keys](#13-lists-and-keys)
- [14. Forms — Controlled vs Uncontrolled](#14-forms--controlled-vs-uncontrolled)
- [15. Form Validation Patterns](#15-form-validation-patterns)

**PART 4: WEB FOUNDATIONS FOR REACT DEVELOPERS**
- [16. HTTP Requests and REST APIs](#16-http-requests-and-rest-apis)
- [17. HTTP Response Status Codes](#17-http-response-status-codes)
- [18. API Calls in React](#18-api-calls-in-react)
- [19. localStorage](#19-localstorage)
- [20. sessionStorage](#20-sessionstorage)
- [21. Cookies](#21-cookies)
- [22. Browser Storage Comparison and Token Safety](#22-browser-storage-comparison-and-token-safety)

**PART 5: HOOKS**
- [23. Rules of Hooks](#23-rules-of-hooks)
- [24. useState in Depth](#24-usestate-in-depth)
- [25. useEffect in Depth](#25-useeffect-in-depth)
- [26. useRef](#26-useref)
- [27. useContext](#27-usecontext)
- [28. useMemo useCallback and React.memo](#28-usememo-usecallback-and-reactmemo)
- [29. useReducer](#29-usereducer)
- [30. Other Hooks Overview](#30-other-hooks-overview)
- [31. Custom Hooks](#31-custom-hooks)

**PART 6: ARCHITECTURE AND STATE MANAGEMENT**
- [32. Lifting State Up](#32-lifting-state-up)
- [33. Context API](#33-context-api)
- [34. React Router](#34-react-router)
- [35. State Management Options](#35-state-management-options)

**PART 7: PERFORMANCE**
- [36. Performance Optimization](#36-performance-optimization)

**PART 8: ADVANCED AND MODERN REACT**
- [37. Fragments](#37-fragments)
- [38. Portals](#38-portals)
- [39. Error Boundaries](#39-error-boundaries)
- [40. Strict Mode](#40-strict-mode)
- [41. Concurrent React](#41-concurrent-react)
- [42. React 19 Features](#42-react-19-features)
- [43. CSR vs SSR vs Server Components](#43-csr-vs-ssr-vs-server-components)
- [44. Testing Basics](#44-testing-basics)
- [45. Styling Approaches](#45-styling-approaches)
- [46. Tooling and Project Setup](#46-tooling-and-project-setup)
- [47. React with TypeScript Basics](#47-react-with-typescript-basics)

**REFERENCE SECTIONS**
- [PART 9: MUST-KNOW TERMS GLOSSARY](#part-9-must-know-terms-glossary)
- [PART 10: BEST PRACTICES](#part-10-best-practices)
- [PART 11: COMMON MISTAKES](#part-11-common-mistakes)
- [PART 12: INTERVIEW QUESTIONS WITH ANSWERS](#part-12-interview-questions-with-answers)
- [PART 13: LAST-MINUTE REVISION CARD](#part-13-last-minute-revision-card)
- [Sources](#sources)

---

# PART 1: FOUNDATIONS

## 1. What is React

**Definition:** React is an open-source JavaScript **library** (built by Meta) for building user interfaces from small, reusable pieces called components; you describe what the UI should look like for a given state, and React updates the DOM efficiently when that state changes.

**Key points**
- React is a **library**, not a full framework: it handles the view layer, while routing (React Router), data fetching (TanStack Query) and so on come from separate libraries.
- **Component-based:** the whole app is a tree of small components, like building blocks.
- **Declarative:** you write *what* the UI looks like for a state; React figures out *how* to update the DOM. You never touch the DOM manually.
- **Learn once, write anywhere:** the same mental model powers React (web) and React Native (mobile).
- Created at Facebook, open-sourced in 2013; current era is React 19 (with the React Compiler).

**Diagram — declarative vs imperative**

```
 WITHOUT React (imperative):          WITH React (declarative):
 ────────────────────────────         ─────────────────────────
 you write steps:                      you write the result:
 1. querySelector(...)                 1. state = { count: 0 }
 2. createElement(...)                 2. UI = <h1>{count}</h1>
 3. update textContent                 3. on click: setCount(count + 1)
 4. appendChild / removeChild          React updates the DOM itself.
 5. repeat for every change 😰         No manual DOM code. ✅
```

**Code — `src/App.jsx` (complete)**

```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>My first React app</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase (+1)</button>
    </div>
  );
}
```

**Reference:** [react.dev — Quick Start](https://react.dev/learn), [react.dev — Thinking in React](https://react.dev/learn/thinking-in-react)

[↑ Back to Table of Contents](#table-of-contents)

---

## 2. JSX

**Definition:** JSX is a JavaScript syntax extension that lets you write HTML-like markup inside JavaScript code; a build step (Vite/Babel) compiles it into plain `React.createElement()` calls that produce UI objects.

**Key points**
- One component returns markup from **one root element**; use a Fragment (`<>...</>`) when you need multiple siblings.
- Curly braces `{}` embed **any JavaScript expression** (`{2 + 2}`, `{user.name}`, `{items.map(...)}`).
- Because JSX is JavaScript, some HTML names change: `class` becomes `className`, `for` becomes `htmlFor`, and events are camelCase (`onClick`).
- Comments inside JSX use `{/* ... */}`.
- Behind the scenes, `<h1>Hi</h1>` compiles to `React.createElement("h1", null, "Hi")`.

**Diagram — JSX journey from source to screen**

```
 you write (App.jsx)
        |
        v
 <h1>Hi</h1>                 (JSX)
        |  Vite/Babel at build time
        v
 React.createElement(...)     (plain JS objects)
        |  browser runs React
        v
 Virtual DOM tree  -->  Real DOM (what the user sees)
```

**Code — `src/App.jsx` (complete)**

```jsx
const user = { name: "Roshan", marks: 88 };

function formatMarks(m) {
  return `${m}/100`;
}

export default function App() {
  const isLoggedIn = true;

  return (
    <>
      {/* this is how comments look inside JSX */}
      <h1 className="title">Hello, {user.name}!</h1>
      <p>Marks: {formatMarks(user.marks)}</p>
      <p>2 + 2 = {2 + 2}</p>
      {isLoggedIn && <p>Welcome back</p>}
    </>
  );
}
```

**Reference:** [react.dev — Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx)

[↑ Back to Table of Contents](#table-of-contents)

---

## 3. Components and Composition

**Definition:** A component is a JavaScript function that returns JSX describing part of the UI; bigger screens are built by placing smaller components inside bigger ones (composition), forming a component tree.

**Key points**
- Component names must start with a **capital letter** (lowercase names are treated as HTML tags).
- Two kinds exist: **function components** (modern, recommended) and **class components** (legacy; still relevant mainly for Error Boundaries).
- **Composition** means building UI by nesting components — including passing JSX through the `children` prop.
- Keep one primary component per file (`Navbar.jsx`, `Card.jsx`) under `src/components/`.
- The whole app is a tree: `<App>` at the root, everything else nested inside it.

**Diagram — component tree**

```
                    +---------+
                    |  <App>  |        root component
                    +----+----+
          +--------------+--------------+
          v              v              v
    +--------+     +---------+    +---------+
    |<Navbar>|     | <Hero>  |    | <Footer>|      children of App
    +--------+     +----+----+    +---------+
                   +----+----+
                   v         v
             +--------+  +--------+
             |<Title> |  |<Button>|                  nested deeper
             +--------+  +--------+

 Data travels DOWN through props; events travel UP through callbacks.
```

**Code — three files working together**

```jsx
// src/components/Navbar.jsx
export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#222", color: "#fff" }}>
      My App
    </nav>
  );
}
```

```jsx
// src/components/Card.jsx — composition with the children prop
export default function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {/* whatever is written between <Card> and </Card> arrives here */}
      {children}
    </div>
  );
}
```

```jsx
// src/App.jsx
import Navbar from "./components/Navbar";
import Card from "./components/Card";

export default function App() {
  return (
    <>
      <Navbar />
      <Card title="Profile">
        <p>This content reached Card through the children prop.</p>
        <button>Click me</button>
      </Card>
    </>
  );
}
```

**Reference:** [react.dev — Your First Component](https://react.dev/learn/your-first-component), [react.dev — Passing JSX to Children](https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children)

[↑ Back to Table of Contents](#table-of-contents)

---

## 4. Props

**Definition:** Props (short for properties) are the inputs a parent component passes to a child component, exactly like arguments passed to a function; props are read-only for the child.

**Key points**
- Props can be any JavaScript value: strings, numbers, arrays, objects, **functions (callbacks)**, or JSX.
- Props are **immutable** from the child's side. If something must change, the parent changes its own state and re-renders the child.
- Default values: `function Card({ title = "No title" })`.
- Passing many props: the spread pattern `<Student {...student} />` forwards every field.
- **Prop drilling** means forwarding props through several intermediate levels that do not use them; its solutions are composition, Context, or a state library (see [Section 33](#33-context-api)).

**Diagram — props go down, callbacks come up**

```
   +----------- Parent: <App> -------------+
   |  const [name, setName] = useState()   |
   +----+-----------------------------^---+
        | props: name="Roshan"           | callback: onCelebrate()
        | (data flows down)              | (events flow up)
        v                                |
   +--- Child: <Student name={name} onCelebrate={fn} /> ---+
   |   reads props.name                                                 |
   |   calls props.onCelebrate() to ask the parent to act                |
   +--------------------------------------------------------------------+
```

**Code — complete example**

```jsx
// src/components/Student.jsx
export default function Student({ name, age, marks = 60, onCelebrate }) {
  return (
    <div className="student">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Marks: {marks}</p>
      <button onClick={onCelebrate}>Celebrate</button>
    </div>
  );
}
```

```jsx
// src/App.jsx
import { useState } from "react";
import Student from "./components/Student";

export default function App() {
  const [msg, setMsg] = useState("");

  function celebrate() {
    setMsg("Party time!");   // parent state changes here
  }

  return (
    <>
      <Student name="Roshan" age={21} marks={92} onCelebrate={celebrate} />
      <p>{msg}</p>
    </>
  );
}
```

**Reference:** [react.dev — Passing Props](https://react.dev/learn/passing-props-to-a-component)

[↑ Back to Table of Contents](#table-of-contents)

---

## 5. State and useState

**Definition:** State is data owned by a component that can change over time; whenever state changes, React re-renders that component to show the new UI. The `useState` hook declares a piece of state: `const [value, setValue] = useState(initialValue)`.

**Key points**
- State changes are **scheduled**, not immediate: calling `setCount(count + 1)` twice in a row still adds only 1, because both calls saw the same old snapshot. Use the updater form `setCount(c => c + 1)` when the next value depends on the previous one.
- **Never mutate state directly** (`arr.push(item)` is wrong). Create a new array or object (`[...arr, item]`, `{...obj, key: value}`); React detects changes by comparing references.
- State is **a snapshot** at render time: inside one render, the value never changes mid-function.
- Local UI state, form input, loading flags — all are state. Server data is better handled by a query library (see [Section 18](#18-api-calls-in-react)).
- State lives per component instance: two instances of the same component have separate state.

**Diagram — from click to updated UI**

```
 user clicks the button
        |
        v
 setCount(count + 1)        -> React schedules an update
        |
        v
 React re-runs the component function  (new JSX is produced)
        |
        v
 new Virtual DOM  vs  previous Virtual DOM      (diffing)
        |
        v
 only the changed part is committed to the Real DOM
        |
        v
 user sees the new value on screen
```

**Code — immutable updates for array, object and number**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState(["Study"]);
  const [form, setForm] = useState({ name: "", city: "" });

  function addTwo() {
    setCount((c) => c + 1);   // updater form: each call sees the latest value
    setCount((c) => c + 1);
  }

  function addTodo() {
    setTodos([...todos, "New task"]);   // new array (immutable)
  }

  function changeCity() {
    setForm({ ...form, city: "Pune" }); // new object (immutable)
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={addTwo}>+2</button>

      <ul>{todos.map((t, i) => <li key={i}>{t}</li>)}</ul>
      <button onClick={addTodo}>Add todo</button>

      <p>{form.name} — {form.city}</p>
      <button onClick={changeCity}>Change city</button>
    </div>
  );
}
```

**Reference:** [react.dev — State as a Snapshot](https://react.dev/learn/state-as-a-snapshot), [react.dev — Queueing State Updates](https://react.dev/learn/queueing-a-series-of-state-updates)

[↑ Back to Table of Contents](#table-of-contents)

---

## 6. Data Flow in React — One-Way

**Definition:** React follows unidirectional (one-way) data flow: data moves from parent to child through props, and child components communicate back to parents only by invoking callback props; state always lives above the components that need to read or change it.

**Key points**
- Predictable debugging: for any piece of UI you can trace data to exactly one owner above it.
- Two-way convenience (like Angular's `ngModel`) is not built in; React achieves the same effect with the controlled-component pattern (next section).
- One-way flow pairs with "lifting state up" ([Section 32](#32-lifting-state-up)) to keep a single source of truth.

**Diagram**

```
          +--------- props carry data downward ---------+
          |                                            |
     +--------+   props    +--------+   props    +----------+
     |  App   | ---------> |  List  | --------> | ListItem |
     | (state)|            |        |           |          |
     +--------+            +--------+           +----------+
          ^                   ^                       |
          |                   |  callbacks carry       |
          +-------------------+--- events upward ------+

 DATA goes DOWN. EVENTS/ACTIONS go UP. Nothing else.
```

**Reference:** [react.dev — Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)

[↑ Back to Table of Contents](#table-of-contents)

---

## 7. Two-Way Data Binding

**Definition:** Two-way data binding means the view (input) and the data (state) stay synchronized in both directions automatically — when state changes the input updates, and when the user types, the state updates; React has no built-in two-way directive, but the **controlled component pattern** (`value={state}` + `onChange={setState}`) gives exactly the same result by writing both directions explicitly.

**Key points**
- Direction 1 (state to view): the input's `value` attribute is driven by React state.
- Direction 2 (view to state): the `onChange` handler writes back into the same state.
- Frameworks like Angular and Vue give this out of the box (`[(ngModel)]`, `v-model`); in React you wire both directions yourself — more code, but the data flow stays visible and predictable.
- Benefits of doing it the React way: every keystroke can be validated, formatted (masking, uppercase), or restricted at one single place.
- Interview phrasing: *"React uses one-way binding; two-way sync is implemented on top of it using controlled inputs. So effectively two-way behaviour is achieved, but architecturally data still flows one way."*

**Diagram — controlled input as two-way binding**

```
            STATE side                     VIEW side
      +------------------+           +-------------------+
      |  name = "Ro"     |===========>| <input value="Ro">|
      +------------------+  (1) value|                   |
            ^    ^                 +-------------------+
            |    |                      |  user types "s"
            |    +----------------------+
            |        (2) onChange: setName("Ros")
            |
      +------------------+
      | state = "Ros"    |  -> re-render -> input shows "Ros"
      +------------------+

 Direction 1: state  --(value=)-->  input
 Direction 2: input --(onChange)-> state
 Both wired together = two-way data binding, React style.
```

**Code — complete controlled input (two-way binding in React)**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // optional: single change handler for many inputs
  // function handleChange(e) {
  //   const { name, value } = e.target;
  //   if (name === "email") setEmail(value); else setName(value);
  // }

  return (
    <form>
      {/* direction 1: value from state; direction 2: onChange writes back */}
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />

      {/* live validation proves state is synced on every keystroke */}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value.trim())}
        placeholder="Email"
      />

      <p>Hello, {name || "stranger"}!</p>
      <p>{email.includes("@") ? "Email looks valid" : "Email missing @"}</p>
    </form>
  );
}
```

**Reference:** [react.dev — Controlled Inputs](https://react.dev/reference/react-dom/components/input)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 2: HOW REACT RENDERS

## 8. Virtual DOM

**Definition:** The Virtual DOM is a lightweight JavaScript representation of the real DOM that React keeps in memory; React re-renders into this virtual tree first and then compares trees to find the minimum changes needed on the real DOM.

**Key points**
- Direct DOM manipulation is expensive (layout, paint, reflow). Touching the real DOM less is the whole trick.
- Each state change produces a **new virtual tree**; the old tree is kept for comparison.
- This enables declarative code: you never write "update that node", you write "here is the UI for this state".
- Related interview pair: **Virtual DOM vs Shadow DOM** — the shadow DOM is a browser feature that isolates styles/events for custom elements; the virtual DOM is React's JS-level optimisation strategy. They solve different problems.

**Diagram**

```
        state change
             |
             v
   +---------------------+
   | new Virtual DOM tree|      (plain JS objects, cheap to create)
   +----------+----------+
              | compare with previous virtual tree
              v
   +---------------------+
   | list of minimal     |
   | DOM updates (diff)  |
   +----------+----------+
              | apply only these
              v
   +---------------------+
   | Real DOM updated    |      (expensive step happens minimally)
   +---------------------+
```

**Reference:** [react.dev — Rendering Philosophy](https://react.dev/learn/render-and-commit)

[↑ Back to Table of Contents](#table-of-contents)

---

## 9. Reconciliation and Diffing

**Definition:** Reconciliation is the process by which React diffs the newly rendered virtual tree against the previous one and updates only the necessary parts of the real DOM; the diffing heuristics decide, per element, whether to update in place, replace a subtree, or reuse a component based on type and key.

**Key points — diffing rules**
1. **Different element types** (`<div>` changed to `<span>`, or `<Card>` changed to `<Panel>`): React destroys the old subtree and mounts a new one — **local state inside is lost**.
2. **Same element type:** React keeps the DOM node and updates only the changed attributes/styles/children.
3. **Siblings in a list are matched by `key`** — a stable key means "this is the same logical item", so React can move/reuse DOM and state instead of re-creating it.
- **Fiber** is the engine (React 16+) implementing this: it makes rendering interruptible and priority-based, which is the foundation of Concurrent React ([Section 41](#41-concurrent-react)).
- Common interview statement: *"Keys exist so that reconciliation can match list elements across renders."*

**Diagram — diffing flowchart**

```
             STATE / PROPS CHANGE
                      |
                      v
        render phase: build new Virtual DOM tree
                      |
                      v
        diff phase: compare new vs old (Fiber reconciler)
                      |
        +------------- element type same? ------------+
        | yes                                        | no
        v                                            v
  update attributes only                     destroy subtree,
  (keep node, keep state)                    mount fresh one
        |
        +---- is it a list child? ----+
        | yes                         | no -> compare by position
        v
  match siblings by KEY:
   same key -> reuse DOM + state
   new key  -> insert; missing key -> remove
                      |
                      v
        commit phase: apply minimal DOM mutations
```

**Reference:** [react.dev — Render and Commit](https://react.dev/learn/render-and-commit), [react.dev — Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state)

[↑ Back to Table of Contents](#table-of-contents)

---

## 10. Render vs Commit and Re-renders

**Definition:** Rendering is React calling your component functions to compute what the UI should be (pure, side-effect-free); committing is React applying the resulting changes to the real DOM — and a re-render is simply your component function running again because state, parent, or context changed.

**Key points**
- **Rendering does not always mean DOM updates.** If the output is unchanged, the commit step can be skipped.
- A component re-renders when:
  1. its own state changes,
  2. its parent re-renders (children re-render by default, even with unchanged props),
  3. a context value it consumes changes.
- **Batching:** React groups multiple state updates into a single re-render; since React 18 this happens automatically inside promises, timers and native event handlers too.
- Render must stay **pure**: same inputs, same output; no fetching, no DOM writes, no `Math.random()` in the render body.
- Renders are the reason `useMemo`/`useCallback`/`React.memo` exist — see [Section 28](#28-usememo-usecallback-and-reactmemo).

**Diagram**

```
 setA(1); setB(2); setC(3);
        |
        v  (React batches them)
 ONE render pass: App() runs once -> one virtual tree -> one commit
        |
        v  rendering is cheap-ish; DOM commit is the costly part
 that is why fewer commits = faster app
```

**Reference:** [react.dev — Keeping Components Pure](https://react.dev/learn/keeping-components-pure)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 3: USER INTERACTION ESSENTIALS

## 11. Event Handling

**Definition:** Event handling in React means attaching camelCase event props (`onClick`, `onChange`, `onSubmit`) to JSX elements and pointing them at handler functions that receive React's cross-browser `SyntheticEvent` object.

**Key points**
- Pass the **reference**, not a call: `onClick={handleClick}` (calling it during render, `onClick={handleClick()}`, is a classic bug).
- Need arguments? Wrap it: `onClick={() => remove(id)}`.
- `e.preventDefault()` stops default behaviour (form submit reload); `e.stopPropagation()` stops the event from bubbling further.
- SyntheticEvent normalises browser differences, so one handler works everywhere.
- Synthetic events are pooled/deprecated-to-none in React 17+; you can read `e.target.value` inside async code safely now.

**Code — complete**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [greet, setGreet] = useState("");

  function handleClick(e) {
    console.log("event type:", e.type);       // SyntheticEvent
    setGreet("Namaste!");
  }

  return (
    <div>
      <button onClick={handleClick}>Greet</button>
      <button onClick={(e) => { e.stopPropagation(); setGreet("Only this button"); }}>
        Stop propagation demo
      </button>
      <h3>{greet}</h3>
    </div>
  );
}
```

**Reference:** [react.dev — Responding to Events](https://react.dev/learn/responding-to-events)

[↑ Back to Table of Contents](#table-of-contents)

---

## 12. Conditional Rendering

**Definition:** Conditional rendering means showing different JSX depending on data — React renders whatever an expression evaluates to, so conditions decide which element (or nothing) appears.

**Key points — four standard patterns**
1. **Ternary:** `cond ? <A /> : <B />`
2. **Logical AND:** `cond && <Banner />` — beware: `0 && <Banner />` renders the number `0`. Write real booleans: `count > 0 && ...`.
3. **Early return:** for whole-component branches.
4. **Lookup object:** maps a status/role to JSX without long `switch` chains.

**Code — all four patterns**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [unread, setUnread] = useState(0);
  const [role] = useState("admin");            // "admin" | "guest"

  if (!isLogged) {                               // pattern 3: early return
    return <button onClick={() => setIsLogged(true)}>Log in</button>;
  }

  const roleBadge = { admin: <b>Admin badge</b>, guest: <i>Guest badge</i> };

  return (
    <div>
      {/* pattern 1: ternary */}
      <h2>{isLogged ? "Welcome!" : "Bye!"}</h2>

      {/* pattern 2: && with a real boolean guard */}
      {unread > 0 && <p>You have {unread} messages</p>}
      <button onClick={() => setUnread(unread + 1)}>+1 message</button>

      {/* pattern 4: lookup object */}
      <p>Role: {roleBadge[role]}</p>
    </div>
  );
}
```

**Reference:** [react.dev — Conditional Rendering](https://react.dev/learn/conditional-rendering)

[↑ Back to Table of Contents](#table-of-contents)

---

## 13. Lists and Keys

**Definition:** Rendering lists means converting an array into JSX using `.map()`, where each produced element must carry a unique, stable `key` prop that identifies that logical item across renders for reconciliation.

**Key points**
- `key` is not visible in the DOM and is not passed to your component as a prop.
- Best keys: stable IDs from data (`todo.id`, `user.email`). Last-resort key: array index, and only when the list never reorders or deletes items.
- Why index keys are dangerous: after a reorder/delete, React matches items by position, so DOM nodes and state (e.g., an input inside the row) can attach to the wrong logical item, and performance suffers.
- Keys must be unique **among siblings** only — not globally.
- Derived list state (e.g., filtered results) should be computed during render or `useMemo`, not duplicated in state.

**Diagram — the key effect**

```
 WITH stable keys:                    WITH index keys (after reorder):
 list before: A(id1) B(id2)           list before: A(idx0) B(idx1)
 list after:  C(id3) A(id1) B(id2)    list after:  C A B
                                              idx0=C idx1=A idx2=B
 React says: "C is new, A and B        React says: "idx0 changed A->C,
 stayed" -> only C is inserted;       idx1 changed B->A..." -> it re-uses
 A and B keep their DOM/state.        and rewrites wrong nodes; state
 (fast, correct)                       can land on the wrong row. (bug risk)
```

**Code — complete**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Study React" },
    { id: 2, text: "Practice DSA" },
  ]);

  return (
    <>
      <button
        onClick={() =>
          setTodos([{ id: Date.now(), text: "New task" }, ...todos])
        }
      >
        Add a todo on top
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>   {/* stable unique key */}
        ))}
      </ul>
    </>
  );
}
```

**Reference:** [react.dev — Rendering Lists](https://react.dev/learn/rendering-lists)

[↑ Back to Table of Contents](#table-of-contents)

---

## 14. Forms — Controlled vs Uncontrolled

**Definition:** A controlled input is one whose value is driven by React state (`value` + `onChange`), making React the single source of truth for the field; an uncontrolled input keeps its value inside the DOM itself and React reads it on demand through a `ref`.

**Key points**
- Controlled is the recommended default: validation, live formatting and conditional UI all become straightforward ([Section 7](#7-two-way-data-binding) shows the same idea as two-way binding).
- Uncontrolled is acceptable for simple forms and required for `<input type="file">` (which cannot be controlled).
- Uncontrolled inputs can use `defaultValue` to set the initial text.
- For large forms, controlled-per-keystroke can be costlier; `react-hook-form` + schema validation keeps fields uncontrolled internally for performance while still giving you validation.

**Diagram — the controlled loop**

```
 user types "R"
      |
      v  onChange fires
 state updates: name = "R"        -> re-render
      |
      v
 <input value="R" />             -> UI shows "R"
      |
      v
 user keeps typing ... the loop continues on every keystroke
```

**Code — both variants**

```jsx
// src/App.jsx — controlled multi-input form
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));   // one handler for all fields
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Sign up</button>
    </form>
  );
}
```

```jsx
// Uncontrolled variant — DOM holds the value; ref reads it
import { useRef } from "react";

export default function SimpleForm() {
  const emailRef = useRef();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        console.log(emailRef.current.value);   // read on demand
      }}
    >
      <input ref={emailRef} defaultValue="a@b.com" />
      <button>Send</button>
    </form>
  );
}
```

**Reference:** [react.dev — Forms](https://react.dev/reference/react-dom/components/form)

[↑ Back to Table of Contents](#table-of-contents)

---

## 15. Form Validation Patterns

**Definition:** Form validation is the practice of checking user input against rules before submission — ideally giving immediate, field-level feedback while typing and a final guard on submit.

**Key points**
- Two layers: **client-side validation** (instant UX) and **server-side validation** (the only real guarantee; client checks can be bypassed).
- Validate on submit plus (optionally) on blur/change after first error — avoid scolding the user before they finish typing.
- Keep errors in state per field (`errors.email`), never in the DOM only.
- Schema libraries (`zod`, `yup`) + `react-hook-form` reduce boilerplate for large forms; React 19 Actions handle submit-time pending/error states (see [Section 42](#42-react-19-features)).

**Code — complete validated form**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  function validate({ email, password }) {
    const errs = {};
    if (!email.includes("@")) errs.email = "Enter a valid email";
    if (password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) console.log("Submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      <input
        name="password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

      <button type="submit">Sign up</button>
    </form>
  );
}
```

**Reference:** [react-hook-form docs](https://react-hook-form.com/get-started)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 4: WEB FOUNDATIONS FOR REACT DEVELOPERS

## 16. HTTP Requests and REST APIs

**Definition:** HTTP is the request-response protocol browsers and servers use to exchange data: the client sends a request (method + URL + headers + optional body) and the server sends back a response (status code + headers + body); a REST API exposes resources over URLs that you read and change with these standard methods.

**Key points**
- A request has four parts: **method** (what to do), **URL/endpoint** (which resource), **headers** (metadata: `Content-Type`, `Authorization`), and **body** (payload, usually JSON).
- **Common methods:**

| Method | Meaning | Typical use |
|---|---|---|
| GET | read a resource (no body) | fetch list of users |
| POST | create a resource | create a new user |
| PUT | replace a resource entirely | full update |
| PATCH | partially update a resource | change only the name field |
| DELETE | remove a resource | delete a todo |

- **Idempotent** methods (GET, PUT, DELETE) can be retried safely; POST is not idempotent (retrying may create duplicates).
- REST conventions: URLs name nouns (`/api/students/42`), status codes report the outcome ([Section 17](#17-http-response-status-codes)).
- JSON is the usual body format: request header `Content-Type: application/json`.

**Diagram — anatomy of one request and response**

```
 CLIENT (React app in browser)                       SERVER (API)
        |                                                  |
        |  POST /api/students        HTTP request          |
        |  headers: Content-Type: application/json          |
        |          Authorization: Bearer <token>            |
        |  body: {"name":"Roshan","marks":92}              |
        | ---------------------------------------------->  |
        |                                                  | save to DB
        |                                                  |
        |  201 Created                                     |
        |  body: {"id":7,"name":"Roshan","marks":92}       |
        | <----------------------------------------------- |
        v                                                  v
 then your component puts this response into state,
 and the UI shows the new student.
```

**Reference:** [MDN — HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview), [MDN — HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)

[↑ Back to Table of Contents](#table-of-contents)

---

## 17. HTTP Response Status Codes

**Definition:** A response status code is a three-digit number the server sends to state the outcome of the request; the first digit defines the class (informational, success, redirect, client error, server error) and frontend code branches its UX on it.

**Key points**

| Class | Meaning | Common codes you must know |
|---|---|---|
| 1xx | informational | 100 Continue, 101 Switching Protocols |
| 2xx | success | **200** OK (GET/PUT success), **201** Created (POST created something), **204** No Content (DELETE succeeded, empty body) |
| 3xx | redirection | **301** Moved Permanently, **302** Found (temporary), **304** Not Modified (cached copy is still fresh) |
| 4xx | client-side error | **400** Bad Request, **401** Unauthorized (not logged in / bad token), **403** Forbidden (logged in but not allowed), **404** Not Found, **405** Method Not Allowed, **409** Conflict, **422** Unprocessable Entity, **429** Too Many Requests (rate-limited) |
| 5xx | server-side error | **500** Internal Server Error, **502** Bad Gateway, **503** Service Unavailable, **504** Gateway Timeout |

- Frontend handling patterns: `401` → redirect to login / refresh token; `429` → back off and retry after a delay; `5xx` → show "server busy, try again".
- **304** is how caching saves network: the browser sends a validator (`ETag`/`If-None-Match`), and the server answers "your cached copy is still valid" with no body.
- Remember the interview line: *"4xx means the client's fault, 5xx means the server's fault."*

**Diagram — decision tree your code can follow**

```
 response received
        |
   res.ok (2xx)?
     |-- yes -> show data (state = success)
     |-- no:
          |__ 401 -> session expired -> logout / refresh token
          |__ 403 -> "You do not have access"
          |__ 404 -> empty state / "not found" screen
          |__ 429 -> wait and retry (respect Retry-After)
          |__ 5xx -> generic "something went wrong" + retry button
     |
 network threw (no response at all: offline, CORS, DNS)
          -> treat separately: "Check your internet connection"
```

**Reference:** [MDN — HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)

[↑ Back to Table of Contents](#table-of-contents)

---

## 18. API Calls in React

**Definition:** An API call in React is the act of requesting data from a server (using `fetch` or `axios`) and putting the result into component state so the UI can render loading, error, or success states based on it.

**Key points**
- The three UI states every request needs: **loading**, **error**, **success(data)** — design all three, not just success.
- Call APIs from **event handlers** (on click/submit) or a **data-fetching library**, not from the render body. Fetching on mount is done in `useEffect`, but that pattern is only for simple cases.
- Always handle **race conditions**: a slow first response must not overwrite a newer one — use an "ignore" flag or `AbortController` in the effect cleanup.
- `fetch` does **not** throw on 4xx/5xx — you must check `response.ok` yourself; it throws only on network failure. `axios` rejects on non-2xx automatically.
- At scale, use **TanStack Query (React Query)** or **RTK Query**: caching, retries, background refetch, pagination and dedupe come free — treat server data as a **cache**, not as client state.

**Diagram — states of a request-driven component**

```
 component mounts / user submits
        |
        v
 state: loading = true        UI: "Loading..."
        |
   fetch(...)? ---- network fails ----> state: error -> UI: "Try again" button
        |
   response arrives
        |
   res.ok (2xx)?
     |-- yes -> state: data   -> UI: render list
     |-- no  -> state: error  -> UI: show status-code-specific message
        |
 (component unmounts before finishing?)
        -> cleanup (AbortController.abort) prevents the late
           setState and memory leaks
```

**Code — complete fetch component with all states and abort**

```jsx
// src/App.jsx
import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,          // cancel on cleanup
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();          // cleanup: no leak, no race
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  );
}
```

**Code — POST with axios (same ideas, terser errors)**

```jsx
// npm i axios
import axios from "axios";

async function addStudent() {
  const res = await axios.post("/api/students", {
    name: "Roshan",
    marks: 92,
  });                       // axios throws automatically for 4xx/5xx
  console.log(res.status);   // 201 on success
  console.log(res.data);     // created resource
}
```

**Code — TanStack Query version (production pattern)**

```jsx
// npm i @tanstack/react-query
import { useQuery, useMutation, QueryClientProvider } from "@tanstack/react-query";

function StudentList() {
  const { isPending, isError, error, data } = useQuery({
    queryKey: ["students"],                    // cache identity
    queryFn: () =>
      fetch("/api/students").then((r) => {
        if (!r.ok) throw new Error(`Status ${r.status}`);
        return r.json();
      }),
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;
  return <ul>{data.map((s) => <li key={s.id}>{s.name}</li>)}</ul>;
}

// mutations (POST/PUT/DELETE) use useMutation + cache invalidation:
// const qc = useQueryClient();
// useMutation({ mutationFn: addStudent, onSuccess: () => qc.invalidateQueries({queryKey:["students"]}) })
```

**Reference:** [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview), [MDN — Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

[↑ Back to Table of Contents](#table-of-contents)

---

## 19. localStorage

**Definition:** `localStorage` is the browser's key-value storage that persists data on the user's device with no expiry — it survives page refreshes and browser restarts until the site or the user explicitly clears it — and it is accessed in JavaScript through the synchronous `localStorage` API.

**Key points**
- API: `localStorage.setItem(key, value)`, `localStorage.getItem(key)`, `localStorage.removeItem(key)`, `localStorage.clear()`.
- Values are **always strings** — store objects with `JSON.stringify`, read with `JSON.parse`.
- Scope: per **origin** (protocol + domain + port), shared across all tabs of that site.
- Capacity is roughly 5–10 MB per origin; operations are synchronous, so heavy reads/writes can block the main thread.
- Typical frontend uses: theme preference, accepted-cookie banner, drafts, non-sensitive settings.
- Never store passwords or sensitive tokens here — it is readable by any JavaScript on the page, so XSS can steal it ([Section 22](#22-browser-storage-comparison-and-token-safety)).

**Diagram — lifecycle of a value**

```
 setItem("theme","dark")
        |
        v
 persists on disk (origin-scoped)
        |
   +----+-------------------------+----------------------+
   |    |                         |                      |
 refresh close tab       close browser            next day
   |    |                         |                      |
   v    v                         v                      v
 still readable  ———————— still readable ————————— still readable
 (no expiry; only removeItem/clear or user clearing site data deletes it)
```

**Code — direct usage + reusable hook**

```jsx
// writing and reading
localStorage.setItem("user", JSON.stringify({ name: "Roshan" }));
const saved = JSON.parse(localStorage.getItem("user") ?? "null");
localStorage.removeItem("user");
localStorage.clear();
```

```jsx
// src/hooks/useLocalStorage.jsx — production-friendly custom hook
import { useState, useEffect } from "react";

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch {
      return initial;                       // corrupt JSON: fall back safely
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
```

```jsx
// src/App.jsx — using the hook
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  return (
    <div style={{ background: theme === "light" ? "#fff" : "#222",
                  color: theme === "light" ? "#000" : "#fff" }}>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Theme: {theme} (refresh-safe)
      </button>
    </div>
  );
}
```

**Reference:** [MDN — Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

[↑ Back to Table of Contents](#table-of-contents)

---

## 20. sessionStorage

**Definition:** `sessionStorage` is the browser's key-value storage with the same synchronous API as `localStorage`, but its data lives only for the duration of the current **tab's session** — it disappears when that tab or browser window is closed.

**Key points**
- Same API (`setItem`, `getItem`, `removeItem`, `clear`), same string-only values, same ~5 MB order of capacity.
- Scope: per origin **and per tab** — opening the same site in a second tab gives that tab its own separate copy.
- Persists across refreshes and restores inside the tab, but not after closing it.
- Frontend uses: multi-step wizard progress, temporary filters/sort state, "this tab only" flags, pre-login redirect target.
- Interview contrast with localStorage in one line: *"localStorage is permanent per origin; sessionStorage is per-tab and dies with the tab."*

**Diagram**

```
                 SAME ORIGIN, SAME TAB            OTHER TAB
 data written ──> survives refresh ──> survives    -> separate empty copy
                 link navigation      tab restore  (per-tab storage)
                        |
                 tab/browser closed
                        |
                        v
                  DATA DELETED (session ends)

 localStorage for comparison: every box above says "still there".
```

**Code — wizard-progress demo**

```jsx
// src/App.jsx
import { useEffect, useState } from "react";

export default function App() {
  const [step, setStep] = useState(() =>
    Number(sessionStorage.getItem("wizardStep")) || 1
  );

  useEffect(() => {
    sessionStorage.setItem("wizardStep", String(step));  // survives refresh
  }, [step]);

  return (
    <div>
      <h3>Step {step} of 3</h3>
      <button onClick={() => setStep((s) => Math.min(3, s + 1))}>Next</button>
      <button onClick={() => setStep(1)}>Restart (tab-only progress)</button>
    </div>
  );
}
```

**Reference:** [MDN — Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)

[↑ Back to Table of Contents](#table-of-contents)

---

## 21. Cookies

**Definition:** A cookie is a small piece of data (name = value pair, roughly 4 KB) that the server or the page stores in the browser and which the browser **automatically sends back with every matching HTTP request** to that domain — which is exactly why cookies are the classic vehicle for authentication sessions.

**Key points**
- Creating cookies: the server sets them via the `Set-Cookie` response header, or JavaScript sets them via `document.cookie = "name=value; Max-Age=3600"`.
- Important attributes (the interview favourites):
  - **`Expires` / `Max-Age`** — lifetime; without them the cookie is a session cookie (dies with the tab).
  - **`Domain` / `Path`** — where it is sent.
  - **`Secure`** — only over HTTPS.
  - **`HttpOnly`** — JavaScript **cannot** read it; this blocks XSS from stealing it (best for session tokens).
  - **`SameSite=Lax|Strict|None`** — limits cross-site sending; protection against CSRF (`Strict`/`Lax`) vs needed for cross-site APIs (`None` + `Secure`).
- Cookies are visible in DevTools → Application → Cookies and are manageable from the browser (unlike localStorage content the server can also control).
- Frontend uses: session identifiers, auth tokens (HttpOnly preferred), tiny server-readable flags like consent.

**Diagram — cookie round trip (auth session)**

```
 login page                      server
    |  POST /login {email, pw}     |
    | ----------------------------> | verify credentials
    |                              |
    |  Set-Cookie: sessionid=abc; |
    |  HttpOnly; Secure; SameSite=Lax
    | <---------------------------- | cookie stored in browser
    |                              |
 (every later request to this domain)
    |  Cookie: sessionid=abc       | server maps sessionid ->
    | ----------------------------> | logged-in user; responds 200
    |                              | with private data
 HttpOnly means JS cannot read "abc";
 Secure means HTTPS only;
 SameSite=Lax means other sites' requests don't carry it.
```

**Code — reading and writing from JavaScript (non-HttpOnly cookies only)**

```jsx
// src/hooks/useCookie.jsx — small cookie helpers
export function setCookie(name, value, days = 7) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Max-Age=${maxAge}; path=/; Secure; SameSite=Lax`;
}

export function getCookie(name) {
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${encodeURIComponent(name)}=`));
  return match ? decodeURIComponent(match.split("=")[1]) : null;
}

export function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; Max-Age=0; path=/`;
}
```

```jsx
// src/App.jsx — usage example (banner consent)
import { useEffect, useState } from "react";
import { getCookie, setCookie } from "./hooks/useCookie";

export default function App() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookie("consent") !== "yes");
  }, []);

  if (!visible) return <p>Thanks for accepting cookies.</p>;

  return (
    <button onClick={() => { setCookie("consent", "yes", 30); setVisible(false); }}>
      Accept cookies
    </button>
  );
}
```

**Reference:** [MDN — HTTP Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies), [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

[↑ Back to Table of Contents](#table-of-contents)

---

## 22. Browser Storage Comparison and Token Safety

**Definition:** Choosing browser storage means matching the persistence, scope, size and security properties of localStorage, sessionStorage and cookies to the data you are storing — and storing authentication tokens wherever they are least stealable (ideally server-set HttpOnly cookies).

**Key points**

| Property | localStorage | sessionStorage | Cookies |
|---|---|---|---|
| Lifetime | until cleared | until tab closes | per `Expires`/`Max-Age` (or session) |
| Scope | per origin, all tabs | per origin, per tab | per domain+path |
| Capacity | ~5–10 MB | ~5 MB | ~4 KB per cookie |
| API | synchronous JS | synchronous JS | `document.cookie` / server-set |
| Sent with requests | never | never | automatically, every matching request |
| Server can read/write | no | no | yes (`Set-Cookie`) |
| XSS readable | yes | yes | only if not `HttpOnly` |
| Typical use | prefs, drafts | wizard state, filters | auth session, consent flags |

- Token-storage decision (common senior question): a JWT in localStorage is easy to use with an `Authorization` header but is fully readable by any injected script (XSS risk). An HttpOnly, Secure, SameSite cookie is unreadable to JavaScript, so XSS cannot exfiltrate it directly, but you must handle CSRF (SameSite, CSRF tokens).
- Access tokens are short-lived; refresh tokens deserve the stronger storage (HttpOnly cookie) — a solid interview answer.
- Never store passwords, card data, or secrets in any browser storage.

**Diagram — storage selection flowchart**

```
 need to persist data in the browser?
        |
 |__ must the SERVER receive it automatically on requests
 |   (auth session, CSRF-safe flows)?
 |        |__ YES -> cookie (HttpOnly + Secure + SameSite)
 |
 |__ only the client needs it?
          |
          |__ should it survive closing the tab/browser
          |   (theme, onboarding-done flag)?
          |        |__ YES -> localStorage
          |
          |__ only this tab's lifetime matters
              (wizard step, temporary filters)?
                   |__ YES -> sessionStorage

 token storage specifically:
   access token -> memory (state/context) or short-lived storage
   refresh token -> HttpOnly cookie set by the server
```

**Reference:** [MDN — Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API), [OWASP — Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 5: HOOKS

## 23. Rules of Hooks

**Definition:** The Rules of Hooks are React's two constraints for hook usage: hooks may only be called at the top level of a component or custom hook (never inside loops, conditions or nested functions), and only from React function components or custom hooks (never from plain functions or classes).

**Key points**
- Reason for rule 1: React tracks state and effects by the **order in which hooks are called**. Every render must run the hooks in the same order; a conditional hook shifts the order and corrupts state mapping.
- Reason for rule 2: hooks need React's render context; plain JavaScript functions don't have it.
- Conditionals around hooks should be moved **inside** the hook (`useEffect(() => {...}, cond ? [x] : [])` is also discouraged — instead keep deps constant and branch inside the effect body).
- Keep `eslint-plugin-react-hooks` enabled in every project — it enforces both rules automatically.

**Diagram — why order matters**

```
 Render #1:  useState(0)     -> slot 1 = count
             useState("")    -> slot 2 = name
             useEffect(...)   -> slot 3 = effect A

 Render #2 (if a condition skipped the first useState):
             useState("")     -> slot 1  ...which React believes is `count`
                                state values are now mismatched -> bug
 Therefore: same order every render => top-level calls only.
```

**Reference:** [react.dev — Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)

[↑ Back to Table of Contents](#table-of-contents)

---

## 24. useState in Depth

**Definition:** `useState(initialValue)` declares reactive local state and returns a pair `[currentValue, setter]`; calling the setter with a new value schedules a re-render of the component.

**Key points**
- Basics were covered in [Section 5](#5-state-and-usestate). The depth points:
- **Functional updates:** `setCount(c => c + 1)` guarantee you read the latest value even inside queued/batched updates.
- **Lazy initialisation:** `useState(() => expensive())` computes the initial value only on the first render.
- **Objects/arrays:** replace, never mutate (`setForm({...form, city: "Pune"})`).
- **Related state:** if several fields change together, prefer one object/reducer over many unrelated `useState` calls ([Section 29](#29-usereducer)).
- **State should store minimal data** — derived values (totals, filtered lists) belong to render-time computation or `useMemo`, not to state.

**Diagram**

```
 setter(new value)                  setter(prev => next)
        |                                    |
        +----------- both queue an update ---+
                         |
                         v
              React merges updates (batching)
                         |
                         v
              next render reads fresh value
 (object/array state must be NEW references for the change to register)
```

**Code — the depth patterns**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  // lazy initial value: computed once, not on every render
  const [config] = useState(() => JSON.parse(localStorage.getItem("config")) ?? { lang: "en" });
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);            // all three applied
  }

  return (
    <div>
      <p>Language: {config.lang}</p>
      <h2>Count: {count}</h2>
      <button onClick={addThree}>+3</button>
    </div>
  );
}
```

**Reference:** [react.dev — useState reference](https://react.dev/reference/react/useState)

[↑ Back to Table of Contents](#table-of-contents)

---

## 25. useEffect in Depth

**Definition:** `useEffect(setupFn, deps)` runs your **side effects** (network requests, subscriptions, timers, DOM writes outside React, localStorage) after the render is committed to the screen, and optionally cleans up before the effect runs again or the component unmounts.

**Key points**
- Dependency array semantics:
  - omitted → runs after **every** render,
  - `[]` → runs once after mount (plus cleanup at unmount),
  - `[a, b]` → runs after mount and whenever `a` or `b` changes (compared with `Object.is`).
- Effects **synchronize React state with external systems**; they are not lifecycle ceremonies ("do this on mount") — that mental model produces redundant effects.
- Always consider cleanup: `clearInterval`, `removeEventListener`, `controller.abort()` — missing cleanup causes leaks and double effects under Strict Mode.
- Everything the effect reads should be in its deps; to ignore a frequently-changing dep, use functional updates or refs for the latest value rather than lying in the deps array.
- For server data, prefer TanStack Query ([Section 18](#18-api-calls-in-react)) over hand-written fetch effects at scale.

**Diagram — effect lifecycle flowchart**

```
                component mounts
                       |
                effect runs once          (fetch / setInterval / addEventListener)
                       |
        +--------------+-----------------+
        |                                   |
   deps changed?                      unmounting?
        | yes                                | yes
        v                                    v
 cleanup of previous effect            cleanup of last effect
        |                                    |
        v                                    v
 new effect runs                    (component gone; nothing more)
```

**Code — timer + fetch with full cleanup**

```jsx
// src/App.jsx
import { useState, useEffect } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [user, setUser] = useState(null);

  // interval with cleanup
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);        // prevents duplicate intervals
  }, []);

  // fetch with race protection
  useEffect(() => {
    let ignore = false;
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((r) => r.json())
      .then((data) => { if (!ignore) setUser(data); });
    return () => { ignore = true; };       // stale response discarded
  }, []);

  return (
    <div>
      <h3>Timer: {seconds}s</h3>
      {user ? <p>Name: {user.name}</p> : <p>Loading...</p>}
    </div>
  );
}
```

**Reference:** [react.dev — Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [react.dev — useEffect reference](https://react.dev/reference/react/useEffect)

[↑ Back to Table of Contents](#table-of-contents)

---

## 26. useRef

**Definition:** `useRef(initialValue)` returns a mutable container `{ current: value }` whose contents persist across renders **without triggering a re-render** when changed.

**Key points**
- Primary use 1: holding real DOM nodes — `<input ref={myRef} />` then `myRef.current.focus()`.
- Primary use 2: storing values that should not participate in rendering: interval IDs, previous values, latest values needed inside stale callbacks.
- `ref.current` mutation does **not** re-render — the opposite of `useState` ([Section 24](#24-usestate-in-depth)).
- Reading/writing `ref.current` during render is discouraged; do it in event handlers and effects.
- Do not confuse with refs passed to components (forwardRef era) — see [Section 42](#42-react-19-features) for the React 19 change.

**Code — autofocus, render counter, previous value**

```jsx
// src/App.jsx
import { useEffect, useRef, useState } from "react";

export default function App() {
  const inputRef = useRef(null);       // DOM node
  const renders = useRef(0);           // mutable counter
  const prevName = useRef("");         // previous value tracker

  const [name, setName] = useState("");

  renders.current += 1;                // safe: no re-render caused

  useEffect(() => { inputRef.current.focus(); }, []);
  useEffect(() => { prevName.current = name; }, [name]);

  return (
    <div>
      <input ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} />
      <p>Rendered {renders.current} times</p>
      <p>Previous name: {prevName.current || "—"}</p>
    </div>
  );
}
```

**Reference:** [react.dev — useRef reference](https://react.dev/reference/react/useRef), [react.dev — Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs)

[↑ Back to Table of Contents](#table-of-contents)

---

## 27. useContext

**Definition:** `useContext(SomeContext)` reads the current value of a context directly inside any component under its provider, bypassing intermediate props — turning prop chains into a single subscription to shared data.

**Key points**
- The full provider pattern, the re-render warning and a decision diagram live in [Section 33](#33-context-api).
- Quick reminders: create with `createContext`, supply with `<Ctx.Provider value={x}>` (React 19 also allows `<Ctx value={x}>`), consume with `useContext(Ctx)`.
- Missing provider → you get the default value; guarding by throwing a custom hook keeps misuse loud.

**Reference:** [react.dev — useContext reference](https://react.dev/reference/react/useContext)

[↑ Back to Table of Contents](#table-of-contents)

---

## 28. useMemo useCallback and React.memo

**Definition:** `useMemo(fn, deps)` caches a computed value so the expensive computation only reruns when dependencies change; `useCallback(fn, deps)` caches the function reference itself; `React.memo(Component)` skips re-rendering a child when its props compare shallow-equal — together they let memoized children actually benefit from stable inputs.

**Key points**
- `useMemo` = cache a **value**; `useCallback` = cache a **function reference**; conceptually `useCallback(fn, deps)` equals `useMemo(() => fn, deps)`.
- `React.memo` only helps when props stay shallow-equal — which is why parent handlers need `useCallback` and derived arrays/objects need `useMemo`.
- They are **optimisations, not guarantees**: React may discard cache under memory pressure; code must remain correct without them.
- Measure with the Profiler before adding memoization everywhere; misplaced memoization adds complexity without benefit.
- The React Compiler ([Section 42](#42-react-19-features)) performs much of this automatically in modern setups.

**Diagram — the trio cooperating**

```
 parent re-renders (e.g., unrelated state changed)
        |
        | renders <TodoList todos={sorted} onRemove={remove} />
        |
        | useMemo keeps `sorted`    useCallback keeps `remove`
        | -> references stay identical to the previous render
        v
 React.memo(TodoList): props shallow-equal?
        |-- yes -> child render SKIPPED (money saved)
        |-- no  -> child renders normally
```

**Code — the trio together**

```jsx
// src/components/TodoList.jsx
import { memo } from "react";

function TodoList({ todos, onRemove }) {
  console.log("TodoList rendered");     // verify skip behaviour in console
  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          {t.text} <button onClick={() => onRemove(t.id)}>Remove</button>
        </li>
      ))}
    </ul>
  );
}

export default memo(TodoList);
```

```jsx
// src/App.jsx
import { useState, useMemo, useCallback } from "react";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Study" },
    { id: 2, text: "Sleep" },
  ]);
  const [bg, setBg] = useState("white");       // unrelated state

  const sortedTodos = useMemo(
    () => [...todos].sort((a, b) => a.text.localeCompare(b.text)),
    [todos]
  );

  const removeTodo = useCallback(
    (id) => setTodos((prev) => prev.filter((t) => t.id !== id)),
    []
  );

  return (
    <div style={{ background: bg }}>
      <TodoList todos={sortedTodos} onRemove={removeTodo} />
      <button onClick={() => setBg(bg === "white" ? "#eee" : "white")}>
        Toggle theme (should NOT re-render the list)
      </button>
    </div>
  );
}
```

**Reference:** [react.dev — useMemo](https://react.dev/reference/react/useMemo), [react.dev — useCallback](https://react.dev/reference/react/useCallback), [react.dev — memo](https://react.dev/reference/react/memo)

[↑ Back to Table of Contents](#table-of-contents)

---

## 29. useReducer

**Definition:** `useReducer(reducerFn, initialState)` manages state through dispatched actions: the reducer is a pure function `(state, action) => newState`, and components dispatch action objects (`{ type: "increment" }`) instead of calling setters — the Redux-style pattern built into React.

**Key points**
- Prefer it when state is a cluster of related fields or the next state depends on complex logic/previous state.
- Reducers must be **pure**: no fetching, no `Date.now()` randomness, no side effects.
- An action convention (`type`, optional `payload`) keeps transitions readable and testable.
- Bonus interview point: `useReducer` + Context is a lightweight store; `dispatch` identity is stable, so children receiving only `dispatch` re-render less.

**Code — counter with step, then todo-style reducer**

```jsx
// src/App.jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment": return { ...state, count: state.count + state.step };
    case "decrement": return { ...state, count: state.count - state.step };
    case "setStep":   return { ...state, step: action.value };
    default:          return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0, step: 1 });

  return (
    <div>
      <h2>{state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>+{state.step}</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-{state.step}</button>
      <input
        value={state.step}
        onChange={(e) =>
          dispatch({ type: "setStep", value: Number(e.target.value) || 1 })
        }
      />
    </div>
  );
}
```

**Reference:** [react.dev — useReducer](https://react.dev/reference/react/useReducer)

[↑ Back to Table of Contents](#table-of-contents)

---

## 30. Other Hooks Overview

**Definition:** This section is a quick map of the remaining built-in hooks — one-line definition each plus when you would reach for it; deep code examples exist for the starred ones elsewhere in this file.

**Key points**

| Hook | One-line definition | When to use |
|---|---|---|
| `useLayoutEffect` | runs its effect synchronously **after DOM mutation but before the browser paints** | measuring/repositioning DOM before first paint (tooltip anchoring); default to `useEffect` otherwise |
| `useId` | generates a stable, unique id string consistent between server and client | pairing `<label htmlFor>` with inputs in SSR-friendly components |
| `useTransition` | marks updates as non-urgent and exposes `isPending` | keep typing responsive while a heavy re-render (big list filter) happens |
| `useDeferredValue` | returns a deliberately slightly-outdated copy of a value | same goal as above, API-side: pass `deferredQuery` into the expensive subtree |
| `useSyncExternalStore` | subscribes React safely to an external store | libraries wrapping browser APIs/Redux-like stores; rarely handwritten |
| `useImperativeHandle` | customises the API exposed on a `ref` | smoothing legacy class-style imperative APIs behind refs |
| `useOptimistic` (React 19) | renders an optimistic value until the async action resolves, rolling back on failure | like buttons, optimistic list inserts ([Section 42](#42-react-19-features)) |
| `useActionState` (React 19) | pairs an async Action with its result state and `isPending` flag | forms with submit/error/pending states |
| `use` (React 19) | reads a promise or context during render (usable inside conditions) | Suspense-integrated async data reads |

**Code — transition example (responsiveness under heavy work)**

```jsx
// src/App.jsx
import { useState, useTransition } from "react";

const bigList = Array.from({ length: 8000 }, (_, i) => `Item ${i}`);

export default function App() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    setQuery(e.target.value);                          // urgent: input stays snappy
    startTransition(() => setFilter(e.target.value));  // non-urgent: heavy list
  }

  const results = bigList.filter((i) => i.toLowerCase().includes(filter));

  return (
    <>
      <input value={query} onChange={handleChange} placeholder="Search 8000 items" />
      {isPending && <p>Filtering...</p>}
      <ul>{results.slice(0, 15).map((r) => <li key={r}>{r}</li>)}</ul>
    </>
  );
}
```

**Reference:** [react.dev — API Reference index](https://react.dev/reference/react)

[↑ Back to Table of Contents](#table-of-contents)

---

## 31. Custom Hooks

**Definition:** A custom hook is a plain JavaScript function whose name begins with `use` and which internally calls other React hooks, letting you extract and reuse stateful component logic across components.

**Key points**
- Components reuse **UI**; custom hooks reuse **logic** — this distinction is a favourite interview point.
- Each component calling the hook gets its **own state instance** — the hook shares behaviour, not data.
- Naming rule (`use` prefix) is required for tooling and the rules of hooks apply inside it.
- Return whatever shape is ergonomic (`[value, setValue]`, object, single value); document the dependencies.
- Great extraction signal: the same `useEffect` + state trio appearing in multiple components.

**Code — three reusable hooks and their use**

```jsx
// src/hooks/useLocalStorage.jsx
import { useState, useEffect } from "react";

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
```

```jsx
// src/hooks/useDebounce.jsx
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);        // later keystrokes cancel earlier timers
  }, [value, delay]);

  return debounced;
}
```

```jsx
// src/hooks/useFetch.jsx
import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      try {
        setLoading(true); setError("");
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        setData(await res.json());
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    run();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
```

```jsx
// src/App.jsx — all three hooks in action
import { useState, useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";
import { useFetch } from "./hooks/useFetch";

export default function App() {
  const [theme] = useLocalStorage("theme", "light");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 700);
  const { data, loading, error } = useFetch(
    debouncedSearch
      ? `https://jsonplaceholder.typicode.com/users?name_like=${debouncedSearch}`
      : "https://jsonplaceholder.typicode.com/users"
  );

  useEffect(() => {
    console.log("API call fired only for:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <>
      <p>Theme: {theme}</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users" />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {data && <ul>{data.map((u) => <li key={u.id}>{u.name}</li>)}</ul>}
    </>
  );
}
```

**Reference:** [react.dev — Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 6: ARCHITECTURE AND STATE MANAGEMENT

## 32. Lifting State Up

**Definition:** Lifting state up means moving state from a child to the nearest common ancestor of all components that need it, so that several siblings can share one single source of truth instead of duplicated local copies.

**Key points**
- Symptom: two siblings show the same data but drift apart — duplicated state can't stay in sync.
- Lift to the closest common parent, then push values down as props and receive changes through callbacks.
- Don't over-lift: state placed too high re-renders everything under it.
- If prop chains become long (3+ levels that merely forward props), the next tools are composition, Context ([Section 33](#33-context-api)) or a state library ([Section 35](#35-state-management-options)).

**Diagram**

```
 BEFORE (duplicated, drifting):            AFTER (single source of truth):
 +--------+   +--------+                  +---------------------+
 |Celsius |   |Fahren. |                  |       Parent        |
 |state:x |   |state:y |                  |  state: tempC       |
 +--------+   +--------+                  +----------+----------+
 two separate values                        props down | callback up
                                            +------+ +------+
                                            |Celsius| |Fahren.|
                                            |(pure UI)| |(pure UI)|
                                            +------+ +------+
```

**Code — complete example**

```jsx
// src/App.jsx
import { useState } from "react";

function TempSlider({ value, onChange }) {
  return (
    <input type="range" min="0" max="150" value={value}
      onChange={(e) => onChange(Number(e.target.value))} />
  );
}

function Boiling({ celsius }) {
  return <p>{celsius >= 100 ? "Boiling" : "Not boiling yet"}</p>;
}

export default function App() {
  const [temp, setTemp] = useState(50);      // lifted state

  return (
    <>
      <TempSlider value={temp} onChange={setTemp} />
      <Boiling celsius={temp} />
      <p>{temp} C</p>
    </>
  );
}
```

**Reference:** [react.dev — Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)

[↑ Back to Table of Contents](#table-of-contents)

---

## 33. Context API

**Definition:** Context is React's built-in mechanism to pass data to an entire subtree without threading props through every level: a Provider supplies a value and any component below it can read it with `useContext`.

**Key points**
- Three-step recipe: `createContext` → wrap the tree with `<Ctx.Provider value={...}>` (React 19 also allows `<Ctx>` directly) → read it anywhere below with `useContext(Ctx)`.
- Best fit: values that change **rarely** but are needed in **many** places — theme, language, authenticated user.
- **Re-render caution:** every consumer re-renders when the context value changes; passing a freshly created object literal (`value={{ a, b }}`) re-renders all consumers on every provider render — memoize the value.
- Context is a **transport mechanism, not a state container** — it does not store anything, it only delivers what you give it.
- Consume through a custom hook that throws when the provider is missing; misuse fails loudly.

**Diagram — drilling vs context**

```
 PROP DRILLING:                         CONTEXT:
 App(user) -> Layout(user) ->              App wraps everything in
   Sidebar(user) -> Profile(user)          <UserProvider value={user}>
 (four hops, middle layers                   Sidebar -----,
 just courier it)                            Layout -----+-- useUser()
                                             Profile ----'   reads directly
                                             (zero couriers)
```

**Code — full provider pattern**

```jsx
// src/theme/ThemeContext.jsx
import { createContext, useContext, useMemo, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [theme]
  );   // memoized so consumers only re-render when `theme` truly changes

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
```

```jsx
// src/components/ThemedButton.jsx
import { useTheme } from "../theme/ThemeContext";

export default function ThemedButton() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      style={{ background: theme === "light" ? "#fff" : "#222",
               color: theme === "light" ? "#000" : "#fff" }}
    >
      Toggle theme ({theme})
    </button>
  );
}
```

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
```

**Reference:** [react.dev — Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context)

[↑ Back to Table of Contents](#table-of-contents)

---

## 34. React Router

**Definition:** React Router is the standard routing library for React SPAs: it maps URL paths (and dynamic segments like `/user/:id`) to components so navigation happens without full page reloads, exposing navigation hooks (`useNavigate`), param hooks (`useParams`) and nested layout routes (`<Outlet />`).

**Key points**
- Wrap the app in `<BrowserRouter>`, declare `<Routes>` with `<Route path element>`, navigate with `<Link>`/`<NavLink>` (NavLink auto-applies an active class).
- **Programmatic navigation:** `useNavigate()` (`navigate("/login")`, `navigate(-1)`).
- **Dynamic segments:** `/user/:id` read via `useParams()`.
- **Nested routes:** parent route renders `<Outlet />` where child matches appear.
- **Query strings:** `useSearchParams()`.
- **Protected routes:** guard component checks auth, then renders `<Navigate to="/login" replace />` or the children.
- Prefer `<Link>` over `<a href>` inside SPAs — anchors cause full reloads and lose SPA state.
- `path="*"` is the 404 catch-all.

**Diagram — URL to component mapping**

```
 browser URL changes (Link click / back button)
        |
        v
 <BrowserRouter> listens (History API)
        |
        v
 <Routes> matches the best path
        |
        |__ "/"              -> <Home />
        |__ "/about"         -> <About />
        |__ "/user/:id"      -> <User />          useParams -> id
        |__ "/dashboard"     -> <Protected><Dashboard/></Protected>
        |      |__ nested "/dashboard/settings"
        |                     Dashboard renders <Outlet /> -> <Settings/>
        |__ "*"              -> <NotFound />
```

**Code — complete routing demo (needs `npm i react-router-dom`)**

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

```jsx
// src/App.jsx
import {
  Routes, Route, NavLink, Navigate, Outlet,
  useNavigate, useParams,
} from "react-router-dom";

function Home()      { return <h2>Home</h2>; }
function About()     { return <h2>About</h2>; }
function NotFound()  { return <h2>404 — nothing here</h2>; }

function User() {
  const { id } = useParams();                     // /user/42 -> "42"
  return <h2>User ID: {id}</h2>;
}

function Dashboard() {
  return (
    <>
      <h2>Dashboard</h2>
      <Outlet />                                   {/* nested route renders here */}
    </>
  );
}

function Settings() { return <h3>Settings</h3>; }

function Protected({ auth, children }) {
  return auth ? children : <Navigate to="/" replace />;
}

export default function App() {
  const navigate = useNavigate();
  const isLoggedIn = true;

  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink> |
        <NavLink to="/about">About</NavLink> |
        <NavLink to="/user/42">User 42</NavLink> |
        <NavLink to="/dashboard/settings">Dashboard settings</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<User />} />
        <Route
          path="/dashboard"
          element={<Protected auth={isLoggedIn}><Dashboard /></Protected>}
        >
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>

      <button onClick={() => navigate("/about")}>Go programmatically</button>
    </>
  );
}
```

**Reference:** [React Router docs](https://reactrouter.com/home)

[↑ Back to Table of Contents](#table-of-contents)

---

## 35. State Management Options

**Definition:** State management is the discipline of deciding where each piece of application state lives and how components read and update it — the practical ladder being: local state → lifted state → Context → server-cache library (TanStack Query / RTK Query) for API data → client-store library (Redux Toolkit or Zustand) for shared, frequently-changing client state.

**Key points**
- Decide per **class of data**, not per project fashion:
  - **Server data** (users, products, feed) → **TanStack Query / RTK Query** — caching, refetching, loading/error states, dedupe.
  - **Local UI state** (input, open/closed) → `useState` / `useReducer`.
  - **Shared, rarely-changing client values** (theme, auth flags) → Context ([Section 33](#33-context-api)).
  - **Shared, frequently-changing client state** (cart, complex app state) → Redux Toolkit or Zustand.
- Redux vocabulary (interview staple): **store** (single global object), **action** (`{type, payload}` — what happened), **reducer** (pure fn: previous state + action → next state), **dispatch** (send action), **selector** (read a slice).
- Redux Toolkit (RTK) removes old Redux boilerplate with `createSlice` + Immer (safe "mutating" syntax inside reducers) + devtools/time-travel.
- Zustand is a minimal store where components subscribe through **selectors** (`useStore(s => s.cart)`), so only the components using that slice re-render.

**Diagram — decision flowchart**

```
 what kind of state is this?
        |
 |__ data that mainly comes FROM THE SERVER (lists, profiles)?
 |        -> TanStack Query / RTK Query (server cache, not client state)
 |
 |__ used by one component (or its direct children)?
 |        -> useState / useReducer (keep it local)
 |
 |__ shared by siblings close together in the tree?
 |        -> lift state up (Section 32)
 |
 |__ shared widely + changes RARELY (theme, auth)?
 |        -> Context API (memoized value)
 |
 |__ shared widely + changes OFTEN, complex logic,
    needs devtools/time-travel or large-team conventions?
        -> Redux Toolkit  (boring, predictable, tooling)
        -> Zustand        (tiny, selector-based)
```

**Code — Redux Toolkit slice (complete)**

```jsx
// src/store.js   (npm i @reduxjs/toolkit react-redux)
import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem(state, action) {
      // Immer runs under the hood: "mutating" here is a safe draft
      state.items.push(action.payload);
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
```

```jsx
// src/main.jsx
import { Provider } from "react-redux";
import { store } from "./store";
// render: <Provider store={store}><App /></Provider> inside root
```

```jsx
// src/components/Cart.jsx
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem } from "../store";

export default function Cart() {
  const items = useSelector((s) => s.cart.items);   // selector read
  const dispatch = useDispatch();

  return (
    <>
      <button onClick={() => dispatch(addItem({ id: Date.now(), text: "Book" }))}>
        Add item
      </button>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.text}
            <button onClick={() => dispatch(removeItem(i.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}
```

**Code — Zustand equivalent (comparison)**

```jsx
// src/useCartStore.js  (npm i zustand)
import { create } from "zustand";

export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
}));

// any component:
// const items = useCartStore((s) => s.items);   // selector: re-renders only
// const addItem = useCartStore((s) => s.addItem); // when that slice changes
```

**Reference:** [Redux Toolkit docs](https://redux-toolkit.js.org/), [Zustand docs](https://zustand.docs.pmnd.rs/), [TanStack Query overview](https://tanstack.com/query/latest/docs/framework/react/overview)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 7: PERFORMANCE

## 36. Performance Optimization

**Definition:** React performance optimization is the measured process of reducing wasted renders, wasted computation and wasted downloaded JavaScript — using profiling first and targeted fixes (state placement, memoization, code splitting, virtualization) second.

**Key points — the ordered checklist**
1. **Profile first:** React DevTools Profiler shows which components render and how long. Never optimize blind.
2. **Fix state placement:** move state down to the smallest component that needs it; unrelated state high in the tree re-renders whole subtrees.
3. **Memoize deliberately:** `React.memo` + `useCallback`/`useMemo` for proven re-render hotspots ([Section 28](#28-usememo-usecallback-and-reactmemo)).
4. **Virtualize long lists:** render only visible rows with `react-window` / `@tanstack/react-virtual`.
5. **Code split:** `React.lazy` + `Suspense` for routes, heavy modals and big third-party widgets.
6. **Debounce/throttle** expensive reactions to rapid input (search APIs) — see `useDebounce` ([Section 31](#31-custom-hooks)).
7. **Use concurrent features:** `useTransition`/`useDeferredValue` keep typing responsive during heavy renders ([Section 30](#30-other-hooks-overview)).
8. Keep render pure and cheap; move heavy logic into `useMemo` or event handlers, not the render body.
9. **React Compiler** automates much of the manual memoization ([Section 42](#42-react-19-features)).

**Diagram — code splitting (lazy loading)**

```
 WITHOUT splitting:                     WITH lazy + Suspense:
 one main.js bundle                      initial bundle: main.js (small)
 (Home + Admin + Charts + Modal)          -> first paint fast
 -> user waits for ALL of it              user visits /admin LATER:
                                            network fetches admin chunk
                                            <Suspense fallback> shows "Loading..."
                                            chunk arrives -> <Admin/> renders
```

**Code — lazy route with Suspense**

```jsx
// src/App.jsx
import { Suspense, lazy } from "react";

const AdminPanel = lazy(() => import("./components/AdminPanel")); // separate chunk

export default function App() {
  return (
    <>
      <h1>Main app rendered instantly</h1>
      <Suspense fallback={<p>Loading admin panel...</p>}>
        <AdminPanel />
      </Suspense>
    </>
  );
}
```

```jsx
// src/components/AdminPanel.jsx — deliberately heavy component
export default function AdminPanel() {
  const rows = Array.from({ length: 100000 }, (_, i) => i);
  return <div>Heavy admin panel — {rows.length} rows would render here.</div>;
}
```

**Reference:** [react.dev — Performance overview](https://react.dev/reference/react/performance)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 8: ADVANCED AND MODERN REACT

## 37. Fragments

**Definition:** A Fragment is React's way to return multiple sibling elements from one component **without adding an extra DOM node** — written as the short syntax `<>...</>` or the long form `<Fragment key={...}>`.

**Key points**
- Extra wrapper `<div>`s can break CSS grid/flex layouts and bloat the DOM.
- The short `<>` syntax cannot take props; when a list needs keys, use `<Fragment key={id}>` from `import { Fragment } from "react"`.

```jsx
import { Fragment } from "react";

export default function Rows() {
  const items = ["Paneer", "Dosa", "Biryani"];
  return (
    <table>
      <tbody>
        {items.map((food) => (
          <Fragment key={food}>
            <tr><td>{food}</td></tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}
```

**Reference:** [react.dev — Fragment](https://react.dev/reference/react/Fragment)

[↑ Back to Table of Contents](#table-of-contents)

---

## 38. Portals

**Definition:** A portal renders children into a DOM node that lives **outside the parent component's DOM hierarchy** (typically `document.body`), while keeping the JSX declared inside your component tree.

**Key points**
- Use for modals, tooltips, toasts — anything broken by an ancestor's `overflow: hidden`, `transform`, or `z-index` stacking.
- Key interview detail: events still bubble through the **React tree**, not the real DOM position — a portal click still reaches parent handlers.
- Closing pattern: backdrop click (`onClick`) with `stopPropagation` on the inner panel.

**Diagram**

```
 React tree:            Real DOM:
 <App>                  <body>
   <Modal>  ................portal........... <div class="modal"> (child of body)
   <Page>                <div id="root"> (rest of app)
 events from the modal bubble to <App>'s handlers, not to document.body's siblings
```

```jsx
// src/components/Modal.jsx
import { createPortal } from "react-dom";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}
```

**Reference:** [react.dev — createPortal](https://react.dev/reference/react-dom/createPortal)

[↑ Back to Table of Contents](#table-of-contents)

---

## 39. Error Boundaries

**Definition:** An Error Boundary is a class component implementing `static getDerivedStateFromError` and `componentDidCatch` that catches render-phase errors from its children and shows a fallback UI instead of letting the whole tree crash to a blank screen.

**Key points**
- Boundaries catch **child** render errors only — not errors in their own render, not event-handler errors, not async/promise rejections, not server errors (use try/catch there).
- Function components cannot be boundaries today; this is the surviving practical reason class components still exist.
- Wrap risky sections (widgets, charts) granularly, log errors in `componentDidCatch` (to Sentry etc.), and provide a retry path.
- Libraries like `react-error-boundary` give hooks-friendly wrappers if writing classes is unwanted.

**Diagram**

```
        <App>
          +- ErrorBoundary (provides fallback)
                +- <BuggyWidget />  <-- throws during render
        boundary catches (componentDidCatch) -> renders fallback:
        "Something went wrong. [Retry]"
        the rest of the page stays alive.
```

```jsx
// src/components/ErrorBoundary.jsx
import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };                 // trigger fallback render
  }

  componentDidCatch(error, info) {
    console.error("Logged from boundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <button onClick={() => this.setState({ hasError: false })}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// usage: <ErrorBoundary><BuggyWidget /></ErrorBoundary>
```

**Reference:** [react.dev — Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

[↑ Back to Table of Contents](#table-of-contents)

---

## 40. Strict Mode

**Definition:** Strict Mode is a development-only wrapper (`<StrictMode>`) that runs extra checks — including double-invoking renders and mount/unmount/remount cycles — to surface impure renders and missing effect cleanups early; it has zero production effect.

**Key points**
- "useEffect runs twice" in dev is Strict Mode deliberately replaying your component to expose unsafe patterns (missing cleanup, impure effects).
- The correct response is to **write proper cleanup** and pure render, not to remove Strict Mode.
- In production builds the double behaviour does not exist at all.

```jsx
// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

**Reference:** [react.dev — StrictMode](https://react.dev/reference/react/StrictMode)

[↑ Back to Table of Contents](#table-of-contents)

---

## 41. Concurrent React

**Definition:** Concurrent React (from React 18) means React can pause, resume and prioritize rendering work: updates marked as transitions can be interrupted by more urgent ones (like typing), instead of one long render blocking the whole browser.

**Key points**
- Urgent updates — typing, clicking — render immediately; transition updates (filtering thousands of rows) render without freezing the urgent work.
- APIs: `startTransition`, `useTransition` ([Section 30](#30-other-hooks-overview)), `useDeferredValue`, and `<Suspense>` for awaiting slow subtrees.
- Automatic batching also arrived with concurrent React (updates inside promises/timeouts batch too).

**Diagram**

```
 LEGACY (blocking):                CONCURRENT:
 user types "a"                     user types "a" ->
 big re-render starts ->            urgent render (input) first,
 browser frozen 300ms ->            input repaints instantly
 user's next keystrokes delayed     startTransition(() => setList(...))
                                    renders in chunks; React may throw it
                                    away if the user types again
                                    -> UI feels smooth throughout
```

**Reference:** [react.dev — useTransition](https://react.dev/reference/react/useTransition)

[↑ Back to Table of Contents](#table-of-contents)

---

## 42. React 19 Features

**Definition:** React 19 is the release that made Server Components stable and moved async form handling into the framework via **Actions**: async functions passed to forms that give pending state, errors and submission results first-class APIs (`useActionState`, `useOptimistic`, `useFormStatus`), alongside `use()`, ref-as-a-prop and the React Compiler.

**Key points**
- **Actions:** `<form action={fn}>` — React tracks submission, pending state and errors; manual `onSubmit + setLoading + setError` boilerplate disappears.
- **`useActionState`:** `const [state, formAction, isPending] = useActionState(fn, initialState)` — pairs an async action with its result state and a pending flag.
- **`useOptimistic`:** render an optimistic value during an async action and auto-rollback on failure — ideal for like buttons and instant list inserts.
- **`useFormStatus`:** a child component reads parent form submission status (published via context) to show spinners/disable buttons.
- **`use()`:** reads a promise or context during render; unlike hooks it may be called conditionally, and integrates with Suspense.
- **ref as a prop:** function components accept `ref` directly; `forwardRef` becomes unnecessary for new code.
- **Document metadata:** `<title>`, `<meta>`, `<link>` inside components are hoisted to `<head>` automatically.
- **React Compiler** (stable v1 in 2025): build-time auto-memoization — most manual `useMemo`/`useCallback`/`memo` usage fades away; hooks rules still apply.
- Improved hydration error messages, Web Components interop, resource hints (`preload`, `preinit`).

**Diagram — Action + useActionState flow**

```
 user presses Save
        |
 <form action={formAction}>      (React manages submission)
        |
 async action runs ---------------------> isPending = true (button shows spinner)
        |   await server.save(formData)
        |
 action returns { ok, message }
        |
 state updates --------------------> isPending = false -> UI shows result
 (failure path: action returns/throws error -> state.error -> inline message)
```

**Code — React 19 form with useActionState and useOptimistic**

```jsx
// src/App.jsx (React 19)
import { useActionState, useOptimistic } from "react";

async function saveTodo(prevState, formData) {
  const text = formData.get("text");
  await new Promise((r) => setTimeout(r, 1000));       // simulate network
  if (!text) return { ok: false, message: "Empty todo is not allowed" };
  return { ok: true, message: `Saved: ${text}` };
}

export default function App() {
  const [state, formAction, isPending] = useActionState(saveTodo, {
    ok: null,
    message: "",
  });

  const [likes, setLikes] = useOptimistic(0);

  async function like() {
    setLikes(likes + 1);                               // shows instantly
    await new Promise((r) => setTimeout(r, 800));      // server delay
    // on failure React rolls back automatically to the real value
  }

  return (
    <>
      <form action={formAction}>
        <input name="text" placeholder="New todo" />
        <button disabled={isPending}>
          {isPending ? "Saving..." : "Add"}
        </button>
        {state.message && <p>{state.message}</p>}
      </form>

      <button onClick={like}>Like ({likes})</button>
    </>
  );
}
```

**Reference:** [React Blog — React 19](https://react.dev/blog/2024/12/19/react-19), [react.dev — useActionState](https://react.dev/reference/react/useActionState), [react.dev — useOptimistic](https://react.dev/reference/react/useOptimistic)

[↑ Back to Table of Contents](#table-of-contents)

---

## 43. CSR vs SSR vs Server Components

**Definition:** Client-Side Rendering means the browser downloads JavaScript and builds the page itself; Server-Side Rendering means the server sends fully-formed HTML for each request which the browser then hydrates; React Server Components are an architectural split where some components execute only on the server and ship no JavaScript to the browser at all.

**Key points**
- CSR (Vite SPA): simple hosting, rich interactivity; slower first paint and weaker SEO unless handled.
- SSR: fast first paint, good SEO; then hydration attaches events; server cost per request.
- RSC: component-level choice — data-heavy components run on the server (`"use server"`-aware frameworks like Next.js App Router), interactive ones stay client (`"use client"`); server components never ship to the bundle.
- SSR delivers pages; RSC splits components by where they run — they combine, they don't compete.
- Hydration mismatch errors appear when server HTML and first client render differ — fix with deterministic rendering, `useId`, and browser-only logic in effects.

**Diagram**

```
 CSR: browser -> server: gets shell HTML -> downloads bundle.js
      -> React renders -> UI appears (late first paint)

 SSR: browser -> server renders full HTML (with data)
      -> user sees content immediately (SEO bots happy)
      -> bundle.js arrives -> HYDRATION makes it interactive

 RSC: build/request time
      [Server Components: run on server, output serialized UI,
       their JS never reaches the browser]
                 +
      [Client Components "use client": interactive,
       shipped only where needed]
      => smaller client bundle + data-heavy UI stays server-side
```

**Reference:** [react.dev — Server Components guide](https://react.dev/reference/rsc/server-components)

[↑ Back to Table of Contents](#table-of-contents)

---

## 44. Testing Basics

**Definition:** React component testing with React Testing Library means rendering components into a test DOM and asserting on what the **user perceives** (roles, text, behaviour), rather than asserting on internal state or implementation details.

**Key points**
- Toolchain: Jest or Vitest (runner) + RTL (queries and events) + jsdom (fake browser).
- Queries by priority: `getByRole` > `getByText`/`getByLabelText` — accessible queries double as an accessibility check.
- `getBy` throws if not found; `queryBy` returns null (asserting absence); `findBy` waits for async appearance.
- Interactions via `userEvent` (realistic) or `fireEvent` (low-level).

```jsx
// src/App.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("count button increments", () => {
  render(<App />);
  fireEvent.click(screen.getByText("+1"));
  expect(screen.getByText(/Count: 1/i)).toBeInTheDocument();
});
```

**Reference:** [Testing Library docs](https://testing-library.com/docs/react-testing-library/intro/)

[↑ Back to Table of Contents](#table-of-contents)

---

## 45. Styling Approaches

**Definition:** Styling approaches in React range from global CSS files, through scoped CSS Modules, utility-first Tailwind, and runtime CSS-in-JS libraries — the choice trades off scoping, bundle size, runtime cost and team conventions.

| Approach | Nature | When it fits |
|---|---|---|
| Plain CSS (`App.css`) | global classes | small apps, learning |
| CSS Modules (`x.module.css`) | class names scoped per file | medium apps, zero deps |
| Tailwind CSS | utility classes, build-time pruning | rapid, consistent UI work |
| styled-components / Emotion | CSS written in JS (runtime) | theme-heavy dynamic styles; mind runtime cost |
| Sass | variables, nesting | legacy preference |

Note: inline `style={{...}}` objects are recreated each render — reserve them for genuinely dynamic values and memoize when they feed memoized children.

**Reference:** [react.dev — CSS-in-JS discussion](https://react.dev/reference/react/css-in-js)

[↑ Back to Table of Contents](#table-of-contents)

---

## 46. Tooling and Project Setup

**Definition:** Modern React tooling means starting projects with **Vite** (lightning-fast dev server and builds for SPAs) or a full framework like **Next.js** (routing, SSR/RSC, API routes) — Create React App is deprecated and no longer the recommended starter.

**Key points**
- New SPA: `npm create vite@latest my-app -- --template react` (or `react-ts`).
- Full framework: Next.js or Remix when you need SSR/RSC, routing conventions and server data out of the box.
- Always enable ESLint with `eslint-plugin-react-hooks` — it enforces the Rules of Hooks and exhaustive deps.
- This workspace itself follows the multi-app pattern: one numbered folder (`01_intro-to-react`, `02_components`, ...) per learning stage, each a self-contained Vite app with its own `package.json` and `vite.config.js`.

**Reference:** [Vite guide](https://vite.dev/guide/), [Next.js docs](https://nextjs.org/docs)

[↑ Back to Table of Contents](#table-of-contents)

---

## 47. React with TypeScript Basics

**Definition:** Using TypeScript with React means typing props, state and events with types so that component contracts and hook values are checked at compile time instead of exploding in the browser.

**Key points**
- Type props via `type`/`interface`; use `React.ReactNode` for `children`.
- Type events precisely: `React.ChangeEvent<HTMLInputElement>`, `React.MouseEvent<HTMLButtonElement>`.
- Type hook generics: `useState<Student | null>(null)`.

```tsx
// src/App.tsx
import { useState } from "react";

type Student = { id: number; name: string; marks: number };

export default function App() {
  const [students] = useState<Student[]>([
    { id: 1, name: "Roshan", marks: 92 },
  ]);

  return (
    <ul>
      {students.map((s) => (
        <li key={s.id}>{s.name} — {s.marks}</li>
      ))}
    </ul>
  );
}
```

**Reference:** [react-typescript-cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 9: MUST-KNOW TERMS GLOSSARY

| Term | One-line definition |
|---|---|
| Component | Reusable, self-contained UI unit (a function returning JSX) |
| JSX | JavaScript syntax extension compiled into element-describing JS calls |
| Props | Read-only inputs passed from parent to child |
| State | Component-owned data whose change triggers re-render |
| Hook | `use`-prefixed function tapping React features from function components |
| Virtual DOM | Lightweight JS representation of the real DOM |
| Reconciliation | Diffing new vs old virtual trees and applying minimal DOM changes |
| Diffing | The comparison heuristics (type, attributes, keys) used during reconciliation |
| Fiber | React's interruptible, priority-aware reconciler engine |
| Render | Component functions running to compute the next UI (pure) |
| Commit | Applying the diff to the real DOM |
| Re-render | A component running again due to its state, its parent, or consumed context |
| Batching | Multiple state updates combined into one render |
| Mount / Unmount | Component appearing in / leaving the DOM |
| Two-way data binding | View and state staying synchronized in both directions (controlled inputs implement it in React) |
| Controlled input | Field whose value is driven by React state |
| Uncontrolled input | Field whose value lives in the DOM, read via ref |
| Lifting state up | Moving shared state to the nearest common ancestor |
| Prop drilling | Forwarding props through levels that don't use them |
| Cleanup function | Value an effect returns, run before re-run/unmount for releasing resources |
| Stale closure | Handler/effect capturing an outdated state or prop value |
| Memoization | Caching computed values/functions/components (`useMemo`, `useCallback`, `memo`) |
| Context | React's deep-data delivery mechanism (Provider + useContext) |
| Custom hook | `use`-prefixed function encapsulating reusable hook logic |
| Portal | Rendering into a DOM node outside the component's subtree |
| Error Boundary | Class component catching child render errors and showing fallback UI |
| Code splitting | Breaking the bundle into chunks loaded on demand (`lazy` + Suspense) |
| Virtualization | Rendering only the visible portion of long lists |
| Action (React 19) | Async form mutation handled natively by React |
| Optimistic UI | Showing the expected result before server confirmation, with rollback (`useOptimistic`) |
| React Compiler | Build-time automatic memoization |
| Strict Mode | Development-only double-render/remount checks |
| SyntheticEvent | React's normalized cross-browser event wrapper |
| Key | Stable identity for list elements across renders |
| Store / Action / Reducer / Dispatch / Selector | Redux-family state management vocabulary |
| HOC | Higher-Order Component: function taking a component and returning an enhanced component (legacy pattern) |
| HTTP request | Client message: method + URL + headers + optional body |
| REST API | Resource-oriented endpoints consumed through standard HTTP methods |
| Status code | Three-digit server response outcome (2xx success, 4xx client fault, 5xx server fault) |
| Idempotent | Request safely repeatable without extra effect (GET, PUT, DELETE; not POST) |
| localStorage | Origin-scoped persistent browser key-value store (strings only, ~5-10 MB, synchronous) |
| sessionStorage | Tab-scoped browser store cleared when the tab's session ends |
| Cookie | Browser-stored ~4 KB value auto-sent with matching requests; attributes HttpOnly/Secure/SameSite control safety |
| JWT | Signed token (header.payload.signature) carrying claims, commonly used for auth headers |
| Hydration | Attaching client interactivity to server-rendered HTML |
| RSC | React Server Components — components executing on the server, absent from the client bundle |
| SPA | Single Page Application — one HTML shell with client-side view swapping |

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 10: BEST PRACTICES

**Naming and structure**
1. Component files and names in PascalCase (`StudentCard.jsx`); hooks `useSomething`; handlers `handleSubmit` / `handleClick`.
2. One primary component per file; keep private subcomponents in the same file only when trivial.
3. Suggested folder layout:
   ```
   src/
     components/   # reusable UI (Button, Card)
     features/     # app-specific screens/sections
     hooks/        # custom hooks
     context/      # providers
     utils/        # pure helpers
     App.jsx  main.jsx  index.css
   ```

**State rules**
4. Keep state as local as possible; place it at the lowest common owner.
5. Never store derived data in state — compute it during render (or `useMemo`).
6. Update state immutably: new arrays/objects via spread.
7. Group tightly related fields into one object/reducer.
8. Treat server data as a cache: use TanStack Query / RTK Query, not duplicated client state.

**Effect rules**
9. Effects are for synchronizing with external systems; don't model them as lifecycle ceremonies.
10. Always write the cleanup (interval, listener, subscription, AbortController).
11. Keep dependency arrays honest; prefer functional updates to avoid adding churn.

**Rendering rules**
12. Render must be pure — no fetching, DOM writes, `Math.random()` or `Date.now()` in the render body.
13. Use stable, unique keys; index keys only as a last resort.
14. Memoize after profiling, with stable references to back it up.

**Forms and inputs**
15. Default to controlled inputs; validate on submit plus after first error.
16. Validate again on the server — client validation is UX, not security.

**Storage and network**
17. Store only strings in web storage (`JSON.stringify`/`parse`), wrap access in hooks, guard with try/catch.
18. Show loading, error and empty states for every request; branch messages on status codes (401 → re-auth, 429 → retry later).
19. Protect requests with AbortController/ignore flags; debounce user-driven requests.
20. Prefer HttpOnly Secure SameSite cookies (set by server) for refresh tokens; keep access tokens short-lived.

**Quality and safety**
21. Use semantic elements (`button`, `label`, `nav`), `aria-*` attributes and keyboard-friendly focus.
22. Avoid `dangerouslySetInnerHTML`; sanitize anything you must inject.
23. Never ship API keys in client bundles — proxy through your server.
24. Keep `eslint-plugin-react-hooks` enabled and resolve its warnings rather than suppressing them.

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 11: COMMON MISTAKES

| # | Mistake | Correct approach |
|---|---|---|
| 1 | Mutating state (`arr.push`, `obj.x = 1`) | New references: `[...arr, item]`, `{...obj, x: 1}` |
| 2 | `onClick={fn()}` (runs during render) | Pass the reference or an arrow wrapper |
| 3 | Calling hooks inside loops/conditions | Top-level hook calls only |
| 4 | Missing effect dependencies → stale values | Complete deps + functional updates |
| 5 | No effect cleanup for timers/listeners | Return the cleanup function |
| 6 | `key={index}` on reorderable lists | Stable unique ids |
| 7 | Duplicating derived data into state | Compute during render / `useMemo` |
| 8 | Hand-rolled fetch flags everywhere | TanStack Query / RTK Query |
| 9 | `count && <Tag/>` with numeric count | `count > 0 && <Tag/>` |
| 10 | Forgetting `e.preventDefault()` on submits | Prevent default (or use React 19 Actions) |
| 11 | Trying to modify props in the child | Change parent state through callbacks |
| 12 | Fresh object/array as context value every render | Memoize the provider value |
| 13 | Writing `class=` / `for=` in JSX | `className` / `htmlFor` |
| 14 | Plain `<a href>` for internal navigation | `<Link>` / `<NavLink>` |
| 15 | Blank `React.memo` everywhere without stable props | Profile first; memoize inputs too |
| 16 | Treating Strict Mode double-run as a bug | Fix cleanup/purity; keep Strict Mode on |
| 17 | DOM queries (`querySelector`) for child state | Use props/state/data flow |
| 18 | Ignoring fetch races | AbortController / ignore flag in cleanup |
| 19 | Ignoring `response.ok` with `fetch` | Check status explicitly or use axios semantics |
| 20 | Storing tokens/secrets in localStorage | HttpOnly Secure cookies for sessions; nothing sensitive in web storage |

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 12: INTERVIEW QUESTIONS WITH ANSWERS

Refined from the research sources listed in [Sources](#sources). Read the answer, then say it in your own words with one example.

### Section A — Fundamentals (freshers)

**Q1. What is React, and why did it become so popular?**
An open-source JavaScript library for building UIs from components; popular because of its declarative model, virtual-DOM efficiency, huge ecosystem, and one mental model across web (React) and mobile (React Native).

**Q2. Is React a library or a framework?**
A library — it owns the view layer; routing, data fetching and server rendering come from other libraries/frameworks built around it.

**Q3. What is JSX and how does it reach the browser?**
An HTML-like syntax extension over JavaScript; build tools compile it to plain `React.createElement` calls that produce the element objects React renders. Special names: `className`, `htmlFor`, camelCase events.

**Q4. Difference between props and state?**
Props are read-only inputs from the parent; state is the component's own changeable data whose update triggers a re-render.

**Q5. Can a child modify its props?**
No — props are immutable. It asks the parent to change state via a callback prop.

**Q6. What are controlled and uncontrolled components?**
Controlled: field value driven by state (`value` + `onChange`) — recommended, and how React implements two-way binding. Uncontrolled: DOM holds the value; read with refs; required for file inputs.

**Q7. What are keys, and why do lists need them?**
Stable identities reconciliation uses to match list elements across renders — enabling DOM/state reuse and correct updates. Prefer data ids over indexes.

**Q8. Explain the Virtual DOM and reconciliation.**
The virtual DOM is a lightweight JS copy of the DOM; on state change React renders a new virtual tree, diffs it against the previous one (reconciliation), and commits only the minimal mutations to the real DOM.

**Q9. Virtual DOM vs Shadow DOM?**
Shadow DOM is a browser encapsulation feature for custom elements; virtual DOM is React's JS-level rendering optimisation. Different purposes.

**Q10. What is React Fiber?**
The reconciler rewrite (React 16+) making rendering interruptible and priority-aware — the engine behind concurrent features.

**Q11. What are pure components / `React.PureComponent` / `React.memo`?**
Components that can skip re-render when props/state are shallow-equal. Class-era name: PureComponent; function-era equivalent: `React.memo`. Also ties to purity of render itself.

**Q12. What are Higher-Order Components?**
Functions taking a component and returning an enhanced component (`withAuth(Component)`); a legacy reuse pattern largely replaced by hooks and composition.

**Q13. What are fragments and why use them?**
Grouping multiple returned elements without an extra DOM node; `<Fragment key>` variant supports keys.

**Q14. What is prop drilling and how do you avoid it?**
Passing props through layers that don't use them. Avoid with composition (children), Context, or a state store.

**Q15. What is lifting state up?**
Moving shared state to the closest common parent so siblings read/write one source of truth.

### Section B — Rendering internals and hooks (0–3 years)

**Q16. Why do hooks exist?**
To let function components own state and effects, colocate related logic, and reuse it via custom hooks — solving class-era fragmentation across lifecycle methods and awkward reuse (HOCs/render props).

**Q17. State the Rules of Hooks and the reason behind them.**
Top-level calls only, and only inside components/custom hooks — because React maps hooks to state slots by call order, which must be identical every render.

**Q18. What does `useEffect` do, and explain its dependency array forms.**
Runs side effects after commit. Omitted deps → every render; `[]` → once after mount; `[a,b]` → when a or b changes; returned cleanup runs before re-run/unmount.

**Q19. When does a component re-render?**
Its state changes, its parent re-renders, or a context value it consumes changes.

**Q20. Why do two rapid `setCount(count+1)` calls add only 1? Fix?**
State is a snapshot and updates are scheduled, so both calls read the same old value. Use `setCount(c => c + 1)`.

**Q21. What is automatic batching?**
React merging multiple state updates into one render — since React 18, including inside promises, timers and native handlers.

**Q22. `useMemo` vs `useCallback` vs `React.memo`?**
Value cache, function-reference cache, and child-render skip on shallow-equal props respectively — effective together with stable inputs; none are semantic guarantees.

**Q23. `useRef` vs `useState`?**
Ref changes don't re-render and persist across renders (DOM access, latest values); state changes trigger renders and drive UI.

**Q24. What is a stale closure in React?**
A handler/effect holding an outdated state/prop because it captured the render-time snapshot; fixed with functional updates, complete deps, or refs for latest values.

**Q25. `useEffect` vs `useLayoutEffect`?**
Both run after render commit; `useLayoutEffect` runs synchronously before paint for DOM measurement/flicker prevention; default to `useEffect`.

**Q26. What are custom hooks and their rules?**
`use`-prefixed functions encapsulating hook logic for reuse; must follow hook rules, and each caller gets isolated state.

**Q27. `useReducer` vs multiple `useState` — how do you choose?**
Related fields and complex transitions → reducer with typed actions; independent simple values → `useState`.

**Q28. Why does Strict Mode double-run effects in dev?**
Deliberate exposure of impure effects and missing cleanups; absent in production. Fix the code, keep the wrapper.

**Q29. How do you structure API-call states (loading/error/data)?**
Three explicit states plus cleanup-based cancellation; at scale, TanStack Query supplies them with caching.

**Q30. How would you optimize a slow React page?**
Profiler first, then: lower state placement, virtualize long lists, code split with lazy/Suspense, targeted memoization with stable props, debounce inputs, transitions for heavy renders.

**Q31. `useTransition` / `useDeferredValue` — purpose?**
Mark updates non-urgent so urgent input stays responsive while heavy rendering completes in interruptible chunks.

**Q32. What are portals and their event behaviour?**
Rendering into DOM outside the parent subtree (modals); events still bubble through the React tree, not DOM position.

**Q33. What do Error Boundaries catch — and not catch?**
Child render-phase errors only; not event-handler errors, async/promise rejections, server errors, or their own render errors.

**Q34. Why must render be pure?**
Predictable UI from inputs; React may render multiple times (Strict Mode, concurrent interruptions), so side effects in render run unpredictably.

**Q35. Explain diffing for lists and why state sometimes resets.**
Same-type elements update in place; list children match by key — key changes remount the subtree, resetting state; preserving state requires stable structure/keys.

### Section C — Architecture, state, performance (3+ years)

**Q36. Context vs Redux vs Zustand — how do you decide?**
By data class: rare-changing wide values → Context; frequently-changing complex client state with devtools/time-travel → Redux Toolkit; minimal selector-based store → Zustand; server data → TanStack/RTK Query first.

**Q37. Where should a piece of state live?**
Closest common owner among its users; global UI flags in context/store; server data in a query cache.

**Q38. How do you handle forms at scale today?**
Controlled fields plus schema validation (react-hook-form + zod) or React 19 Actions with `useActionState` for pending/error submission UX.

**Q39. What is code splitting and where do you apply it?**
Bundle chunks loaded on demand via `lazy` + `Suspense` — routes, heavy modals, costly third-party widgets.

**Q40. Explain React's render and commit phases precisely.**
Render: React calls components to build the virtual tree (interruptible, pure). Commit: mutations applied to the DOM synchronously, then layout effects, then passive effects, then scheduled paint.

**Q41. What are Suspense and concurrent rendering?**
Suspense shows fallbacks while awaited subtrees resolve; concurrent rendering lets React pause/prioritize rendering, enabling transitions and keeping urgent input smooth.

**Q42. How do you test React components?**
With RTL against user-visible behaviour — roles/text queries and realistic events — plus integration flows; avoid asserting internals and snapshot-only tests.

### Section D — React 19 and modern topics

**Q43. Summarize React 19's headline changes.**
Stable Server Components; Actions with `useActionState`; `useOptimistic` and `useFormStatus`; `use()` API; ref-as-a-prop (forwardRef no longer needed); `<Context>` as provider; document metadata hoisting; improved hydration errors; React Compiler maturing alongside.

**Q44. What is a React 19 Action versus a classic onSubmit?**
Action is an async function handed to the form; React manages submission lifecycle — pending flag, errors, and result state — removing manual loading/error state plumbing.

**Q45. Explain `useOptimistic` with an example.**
It renders an assumed-success value during an async action and rolls back automatically on failure — a like button shows the new count immediately and reverts if the server rejects it.

**Q46. SSR vs React Server Components — difference?**
SSR is the delivery mechanism of fully-rendered HTML plus hydration; RSC is a component placement strategy where server components run server-side and ship no JS. They combine (Next.js App Router).

**Q47. What does the React Compiler change?**
It auto-memoizes components at build time, removing most manual memo/useMemo/useCallback while keeping the rules of React.

**Q48. What replaces Create React App, and why?**
CRA is deprecated — use Vite for SPAs or Next.js/Remix for framework features; both give faster toolchains and current defaults.

**Q49. How does `use()` differ from hooks?**
It can be called conditionally (not bound by rules of hooks) and reads promises/context during render, integrating with Suspense.

**Q50. What is a hydration mismatch and how do you fix it?**
Server HTML differing from first client render — deterministic rendering, `useId`, browser-only work in effects, and guarded SSR branches.

**Q51. `useSyncExternalStore` in one line.**
Standard concurrent-safe subscription hook for external stores, used by state libraries and browser-API wrappers.

**Q52. How do React 19 form hooks simplify error handling?**
The action returns error/result state that `useActionState` exposes with `isPending`; children use `useFormStatus` for spinners — manual wiring collapses.

### Section E — Scenario and coding favourites

**Q53. Build a live search that doesn't spam the API.**
Debounced query (custom `useDebounce` or `useDeferredValue`), effect keyed on the debounced value only, cancellation via AbortController/ignore flag — full code in Sections 18 and 31.

**Q54. A list reorders and its inputs mix up. Why?**
Index keys: positional matching rebinds DOM/state to wrong logical items. Stable `item.id` keys fix it.

**Q55. Your useEffect fires twice on mount — bug?**
Dev-only Strict Mode replay proving cleanup is missing; write cleanup, behaviour converges, production never double-fires.

**Q56. A child re-renders needlessly — debug walkthrough.**
Profiler to confirm → push unrelated parent state down → memoize child with stable props (`useCallback`/`useMemo`) → still stuck: split context or selector store.

### Section F — Web foundations, storage and API questions (newly added)

**Q57. Explain two-way data binding and how React approaches it.**
View and state syncing in both directions automatically. React has no built-in directive; controlled inputs wire both directions explicitly (`value={state}` and `onChange`), preserving one-way architecture while achieving the same behaviour.

**Q58. Difference between one-way and two-way binding, with trade-offs.**
One-way: single direction (state → view), predictable debugging, explicit updates. Two-way: automatic sync, terser code, harder to trace mutations (classic Angular `ngModel` pains). React chooses one-way flow and layers two-way convenience through controlled inputs.

**Q59. localStorage vs sessionStorage vs cookies — compare.**
localStorage: per-origin, persistent until cleared, ~5-10 MB, synchronous API, never sent to the server. sessionStorage: per-tab, cleared when the tab's session ends, similar API and size. Cookies: ~4 KB, per domain/path, automatically attached to matching requests, server-readable and settable, with security attributes (HttpOnly, Secure, SameSite).

**Q60. Where should you store JWTs and why?**
Prefer server-set HttpOnly Secure SameSite cookies for refresh tokens (JS cannot read them, mitigating XSS theft), short-lived access tokens in memory; localStorage storage is convenient but fully readable by injected scripts. Mention CSRF considerations for cookies.

**Q61. Explain HTTP methods and idempotency.**
GET reads, POST creates (not idempotent — retries can duplicate), PUT fully replaces (idempotent), PATCH partially updates, DELETE removes (idempotent). Idempotent methods can be retried safely.

**Q62. Explain status-code classes and the codes you use daily.**
1xx informational, 2xx success (200, 201, 204), 3xx redirects/caching (301, 302, 304), 4xx client faults (400, 401, 403, 404, 405, 422, 429), 5xx server faults (500, 502, 503, 504). Frontend branches UX on them: 401 → re-auth, 429 → backoff, 5xx → retry screen.

**Q63. How does `fetch` handle non-2xx responses?**
It resolves with a response object and only rejects on network failure — you must check `response.ok`/`response.status` yourself; axios rejects on non-2xx by default.

**Q64. How do you prevent double-fire or stale-response bugs in effects?**
Cleanup with `AbortController.abort()` or an ignore flag so late responses discard; React 18 Strict Mode also rehearses mount/unmount, which surfaces missing cleanup early.

**Q65. Why use TanStack Query instead of useEffect + useState for server data?**
You get a cached, deduplicated, retryable server-state layer with loading/error states, background refetch, pagination and invalidation — replacing hand-written state machines that drift and race.

**Q66. Browser caches and 304 — what happens?**
The client sends validators (ETag / If-Modified-Since); if unchanged, the server answers 304 Not Modified with no body, and the cached representation is reused — saving bandwidth without missing freshness.

---

# PART 13: LAST-MINUTE REVISION CARD

```
 FOUNDATION
   Data flows DOWN via props; events flow UP via callbacks.
   State is a snapshot; updates are scheduled; use the updater form.
   Immutable updates only; derived values computed, not stored.
   React implements two-way binding as controlled inputs (value + onChange).

 RENDERING
   Render (pure, cheap-ish) -> diff virtual DOM -> commit minimal DOM changes.
   Keys give list identity; wrong keys mean wrong state reuse.
   Re-render triggers: own state, parent render, consumed context.
   Effects synchronize with external systems; always clean up.

 HOOKS
   Top-level, same order, every render (Rules of Hooks).
   memo trio: useMemo=value, useCallback=fn reference, React.memo=child skip.
   useRef persists without re-rendering (DOM + latest values).
   Custom hooks reuse logic; components reuse UI.

 WEB & STORAGE
   fetch resolves even on 4xx/5xx: check response.ok; axios rejects.
   4xx client fault, 5xx server fault; 401 re-auth, 429 back off.
   localStorage=per-origin persistent; sessionStorage=per-tab session;
   cookies=auto-sent, HttpOnly/Secure/SameSite for auth safety.

 STATE & ROUTING
   Server data -> TanStack/RTK Query; client state ->
   useState -> lift -> Context -> RTK/Zustand as complexity grows.
   Router maps URLs to components; useParams/useNavigate/Outlet.

 PERFORMANCE & MODERN
   Profile -> state placement -> virtualize -> lazy split -> memo.
   React 19: Actions, useActionState, useOptimistic, use(), ref-as-prop,
   Compiler; CRA dead -> Vite/Next; RSC runs server-side with no client JS.
```

[↑ Back to Table of Contents](#table-of-contents)

---

## Sources

Research performed December 2026 with web searches across fundamentals, hooks/rendering, React 19, state management and performance interview content; React conceptual guidance cross-checked with the official react.dev documentation.

**Interview question research:**
- [100+ React Interview Questions — GreatFrontend](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers)
- [Top 30 ReactJS Interview Questions (experienced) — GreatFrontend](https://greatfrontend.com/blog/top-30-reactjs-interview-questions-and-answers)
- [100 React Interview Questions and Answers — Code & Debug](https://codeanddebug.in/blog/react-interview-questions/)
- [React Interview Questions — Hyring toolkit](https://hyring.com/jobseeker-toolkit/interview-questions/technical/react)
- [React Interview Questions and Answers 2026-27 — HireDeveloper](https://hiredeveloper.dev/insights/react-interview-questions-answers/)
- [Top 50+ React Coding Interview Questions — Internshala](https://internshala.com/blog/top-react-coding-interview-questions/)
- [React JS Interview Questions — foundit](https://www.founditgulf.com/career-advice/react-js-interview-questions-answers/)
- [30 React Interview Questions — VerveCopilot](https://www.vervecopilot.com/blog/master-react-interview-questions)
- [React Interview Questions and Answers — Simplilearn](https://www.simplilearn.com/tutorials/reactjs-tutorial/reactjs-interview-questions)
- [React Interview Questions 2026 — CloudSoft Solutions](https://cloudsoftsol.com/blog/react-interview-questions-2026/)
- [23 Answers on Hooks, React 19 & Coding — OphyAI](https://ophyai.com/blog/interview-tips/react-interview-questions)
- [React Interview Q&A 2026 — dev.to](https://dev.to/nostrobeai/react-interview-questions-and-answers-2026-gol)
- [React Interview Questions: Complete Guide — gitgood.dev](https://gitgood.dev/blog/react-interview-questions-complete-guide-2026)
- [React interviews fresher-to-expert — Olibr](https://olibr.com/blog/javascript-react-interview-questions)
- [React Interview Q&A for React 19 — Autocoder.live](https://www.autocoder.live/guides/react-interview-questions)
- [React Interview Questions — Huru.ai](https://huru.ai/react-interview-questions/)
- [React Medior Interview Q&A — Pablo Martín (Medium)](https://palmartin.medium.com/react-medior-developer-interview-questions-answers-2025-edition-6c4d7e3929cf)
- [Practical 2026-ready React Q&A — TheLinuxCode](https://thelinuxcode.com/react-interview-questions-and-answers-a-practical-2026-ready-playbook/)
- [React Interview Questions with Coding Exercises — TechScreen](https://techscreen.app/articles/react-interview-questions-2026)
- [React Interview Q&A 2026 — StackOverflowTips](https://www.stackoverflowtips.com/interview/react-interview-questions)

**React 19 and tooling:**
- [React 19 Q&A — NerdLevelTech](https://nerdleveltech.com/mastering-the-react-interview-top-questions-and-best-practices)
- [useActionState interview questions — shubhra.dev](https://shubhra.dev/resources/react-19-useactionstate-interview-questions)
- [React 19 Actions/useOptimistic — juliobenavente.com](https://www.juliobenavente.com/blog/react-19-actions-useoptimistic)
- [React 19 architecture guide — meshworld.in](https://meshworld.in/blog/web-dev/react-19-architecture-interview-guide/)
- [React 19 optimistic updates & form failures — Prachub](https://prachub.com/resources/react-19-interview-questions-actions-optimistic-updates-and-form-failures)

**State management:**
- [State management interview questions — reactjsquiz.com](https://reactjsquiz.com/react-interview-questions/state-management)
- [Context vs Zustand vs RTK — react.wiki](https://react.wiki/interview/context-vs-zustand-rtk)
- [Choosing Context, Redux or Zustand — oneuptime.com](https://oneuptime.com/blog/post/2026-01-15-choose-react-state-management-context-redux-zustand/view)
- [useState vs Context vs Zustand — dev.to](https://dev.to/gavincettolo/react-state-management-when-to-use-usestate-context-or-zustand-4j1f)
- [State Management in 2026 — dev.to](https://dev.to/digitalunicon/state-management-in-2026-redux-vs-zustand-vs-react-context-5336)

**Performance:**
- [React performance interview Q&A — reactjsquiz.com](https://reactjsquiz.com/react-interview-questions/performance)
- [React Rendering & Performance Questions — GeekSkai](https://geekskai.com/blog/react/react-js-interview-questions-react-rendering-performance/)
- [React Performance Optimization — Stanza.dev](https://www.stanza.dev/concepts/react-performance)
- [Render optimization patterns — dev.to](https://dev.to/cristiansifuentes/react-render-optimization-mastery-from-memoization-quiz-answers-to-production-patterns-4mgd)
- [Performance Optimization Top Q&A — LearnCodeWithDurgesh](https://learncodewithdurgesh.com/tutorials/react-handbook/react-performance-optimization-top-interview-qa)

**Web foundations (HTTP, storage, cookies):**
- [MDN — HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN — HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [MDN — Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN — Window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- [MDN — HTTP Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)
- [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP — Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

**Official React documentation used for concept accuracy:**
- [react.dev — Learn React](https://react.dev/learn)
- [react.dev — React API Reference](https://react.dev/reference/react)
- [React Blog — React 19](https://react.dev/blog/2024/12/19/react-19)

---

This file pairs with the earlier quick-reference notes (`React-Concepts-and-Interview-Guide.md`) in this workspace: use that file for a casual first read, and this one as your structured interview path. Study well — answer with a definition, one diagram-from-memory and one small example, and you will sound senior even for basics. All the best.
