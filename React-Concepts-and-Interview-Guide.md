# React JS — Complete Concepts Guide + Interview Preparation

> Ek hi file mein sab kuch: **saare React concepts**, unke **sub-concepts**, **key points**, **full chhota code example**, **ASCII diagrams/flowcharts**, **must-know terms**, **best practices**, aur **45+ research-based interview questions with answers**.
>
> Language: Simple Indian English — jaise dost ko samjhate ho, waise hi likha hai. 🙂
>
> Last researched: December 2026 (React 19 era, Vite-based setup)

---

## 📑 MASTER LIST — All Concepts & Sub-concepts (Index)

| # | Concept | Sub-concepts covered in this file |
|---|---------|-----------------------------------|
| 1 | What is React | Library vs framework, declarative UI, component-based |
| 2 | JSX | Syntax rules, expression embedding, transpiling |
| 3 | Components | Function components, class components, composition, `children` |
| 4 | Props | Read-only, default, spread, prop drilling |
| 5 | State | `useState`, immutable updates, state as snapshot |
| 6 | Data Flow | One-way binding, parent → child |
| 7 | Virtual DOM & Reconciliation | Diffing, keys, Fiber |
| 8 | Rendering | Render vs commit, re-render reasons, batching |
| 9 | Lists & Keys | `.map()`, stable keys, index-key problem |
| 10 | Conditional Rendering | ternary, `&&`, early return, enum |
| 11 | Event Handling | SyntheticEvent, handlers in components |
| 12 | Forms | Controlled vs uncontrolled, validation |
| 13 | Lifting State Up | Sharing state between siblings |
| 14 | Hooks — Basics | Rules of Hooks, `useState`, `useEffect` (+ cleanup) |
| 15 | Hooks — Refs & Perf | `useRef`, `useMemo`, `useCallback`, `React.memo` |
| 16 | Hooks — Advanced | `useReducer`, `useContext`, `useLayoutEffect`, `useId`, `useTransition`, `useDeferredValue`, `useSyncExternalStore`, `useImperativeHandle` |
| 17 | Custom Hooks | Why, naming rules, examples |
| 18 | Context API | Provider/Consumer, `useContext`, re-render warning |
| 19 | React Router | Routes, nested routes, `useParams`, `useNavigate`, `NavLink`, protected route |
| 20 | State Management | Lifting vs Context vs Redux Toolkit vs Zustand vs TanStack Query — decision flowchart |
| 21 | Performance | memoization, code splitting (`lazy` + `Suspense`), virtualization, profiling |
| 22 | Fragments | `<></>` |
| 23 | Portals | Rendering outside root |
| 24 | Error Boundaries | Class-based, `componentDidCatch`, libraries |
| 25 | Strict Mode | Double render in dev |
| 26 | Concurrent React (18) | Time slicing, `startTransition`, Suspense for data |
| 27 | React 19 | Actions, `useActionState`, `useOptimistic`, `useFormStatus`, `use()`, ref-as-prop, forwardRef removal, React Compiler, Server Components |
| 28 | SSR / Server Components / RSC | Difference diagram |
| 29 | Testing (basics) | React Testing Library, "render like user sees" |
| 30 | Styling Approaches | CSS file, modules, Tailwind, styled-components |
| 31 | Project Tooling | Vite vs CRA (dead) vs Next.js, ESLint |
| 32 | TypeScript + React (basics) | Typing props, hooks |

Phir iske baad:
- 📖 Must-Know Terms Glossary
- ✅ Best Practices (coding ke rules)
- ❌ Common Mistakes
- 🎤 45+ Interview Questions with Answers (Fresher → Advanced → React 19)

---

# PART A — CONCEPTS (with diagrams + full code)

Har concept ka format same rahega:

> **Concept ka naam**
> 🔑 Key Points (bullets)
> 💻 Full code (chhota lekin complete — copy karke Vite app mein chal jayega)
> 📊 Diagram (ASCII)

---

## 1. What is React?

**🔑 Key Points**
- React ek **JavaScript library** hai (framework nahi) jo UI banane ke liye use hoti hai — Facebook (Meta) ne banayi thi, ab open source hai.
- **Component-based**: poori app chhote-chhote reusable pieces (components) se banti hai, jaise LEGO blocks.
- **Declarative**: tum HTML kaisa dikhega wo describe karte ho, "kaise" update hoga wo React khud handle karta hai. DOM manipulation manually nahi karni padti.
- **Learn once, write anywhere**: Web (React), Mobile (React Native) — same idea.
- React sirf **View layer** handle karta hai — routing, data fetching, etc. ke liye alag libraries (React Router, TanStack Query) lagti hain. Isi liye ise "library" kehte hain, "framework" nahi.

**📊 Diagram — Declarative vs Imperative**

```
 WITHOUT React (Imperative):          WITH React (Declarative):
 ──────────────────────────           ─────────────────────────
 tum khud:                            tum sirf:
 1. DOM dhundo (querySelector)         1. state = { count: 0 }
 2. element banao (createElement)      2. UI likho: <h1>{count}</h1>
 3. text badlo (textContent)           3. setState(count+1)
 4. DOM mein ghusao (appendChild)      ── React khud DOM update
 5. purana hatao (removeChild)           karta hai! 🎉
 6. har step pe galti ka darr 😰
```

**💻 Full Code (`src/App.jsx`)**

```jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Mera pehla React app 🎉</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Badhao (+1)</button>
    </div>
  );
}
```

Dekho — koi `document.querySelector` nahi, koi `innerHTML` nahi. Bas state batayi, React ne screen pe dikha diya.

---

## 2. JSX — JavaScript + XML

**🔑 Key Points**
- JSX = JavaScript mein HTML-jaisa syntax likhna. Browser JSX ko directly nahi samajhta — **Vite/Babel transpile** karke plain JavaScript bana dete hai.
- Ek component se **sirf ek root element** return karna chahiye (ab React 19 mein Fragment ho toh theek hai).
- `{}` curly braces ke andar **koi bhi valid JavaScript expression** daal sakte ho (`{2 + 2}`, `{name}`, `{items.map(...)}`).
- JSX mein `class` → `className`, `for` → `htmlFor`, `onclick` → `onClick` (camelCase events). Kyunki `class` aur `for` JavaScript ke reserved words hain.
- JSX behind the scenes `React.createElement()` calls mein convert hota hai.

**📊 Diagram — JSX ka safar (build time se browser tak)**

```
 tum likhte ho (App.jsx)
        │
        ▼
 ┌────────────────────┐
 │  JSX: <h1>Hi</h1> │
 └────────────────────┘
        │  Vite/Babel (build step)
        ▼
 ┌─────────────────────────────────────┐
 │ React.createElement("h1", null,Hi)  │
 └─────────────────────────────────────┘
        │  browser runs it
        ▼
 ┌────────────────────┐     ┌───────────────┐
 │ Virtual DOM tree   │ ──▶ │ Real DOM (UI) │
 └────────────────────┘     └───────────────┘
```

**💻 Full Code**

```jsx
// src/App.jsx
import "./App.css";

const user = { name: "Roshan", marks: 88 };

function formatMarks(m) {
  return `${m}/100`;
}

export default function App() {
  const isLoggedIn = true;

  return (
    // Fragment: multiple elements bina extra div ke return karne ke liye
    <>
      {/* JSX comment aise likha jata hai */}
      <h1 className="title">Hello, {user.name}!</h1>
      <p>Marks: {formatMarks(user.marks)}</p>
      <p>2 + 2 = {2 + 2}</p>
      {isLoggedIn && <p>Welcome back 👋</p>}
    </>
  );
}
```

---

## 3. Components — Building Blocks

**🔑 Key Points**
- Component = **JavaScript function jo JSX return karta hai**. Naam hamesha **Capital letter** se shuru (Warna React ise HTML tag samjhega).
- Do tarike ke components: **Function components** (modern, recommended) aur **Class components** (purane, legacy code mein milte hai).
- Ek file mein ek component rakhna clean practice hai (`Button.jsx`, `Navbar.jsx`).
- **Composition**: bade component ke andar chhote component rakhte ho — `<Card><Avatar/></Card>` — jaise HTML nested tags.
- `children` prop se component ke opening-closing tag ke beech ka content milta hai.

**📊 Diagram — Component Tree (ye poore React ka dil hai)**

```
                    ┌─────────┐
                    │  <App>  │          App = root component
                    └────┬────┘
              ┌──────────┼─────────────┐
              ▼          ▼             ▼
        ┌────────┐  ┌─────────┐  ┌──────────┐
        │<Navbar>│  │ <Hero>  │  │ <Footer> │      Parent = App
        └────────┘  └────┬────┘  └──────────┘      Children = Navbar,
                        ┌─┴──┐                         Hero, Footer
                        ▼    ▼
                 ┌────────┐ ┌─────────┐
                 │<Title> │ │<Button> │               Grand-children
                 └────────┘ └─────────┘

   RULE: Data sirf UPPAR se NEECHE jaata hai (props ke through).
   Event/data neeche se upar callback props se jaata hai.
```

**💻 Full Code — 3 files, ek chhota app**

```jsx
// src/components/Navbar.jsx
export default function Navbar() {
  return <nav style={{ padding: 10, background: "#222", color: "#fff" }}>My App</nav>;
}
```

```jsx
// src/components/Card.jsx  — composition + children demo
export default function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {/* jo bhi <Card> ... </Card> ke beech likha, yahaan aayega */}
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
        <p>Ye content Card ke andar `children` prop se aaya hai.</p>
        <button>Click me</button>
      </Card>
    </>
  );
}
```

**Class component (sirf padhne ke liye — legacy)**

```jsx
import { Component } from "react";

class OldCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        {this.state.count}
      </button>
    );
  }
}
```

---

## 4. Props — Parent se Data Dena

**🔑 Key Points**
- Props = **properties**. Parent component child ko data bhejne ke liye use karta hai — jaise function ko arguments dete ho.
- Props **read-only** hain. Child props ko change NAHI kar sakta (immutability). Change karna hai toh parent ka state change karo.
- Props koi bhi JS value ho sakti hai: string, number, boolean, array, object, **function (callback)**, ya JSX.
- **Default props**: `function Card({ title = "No Title" })`.
- **Prop drilling**: state ko 3-4 levels neeche props ke through bhejna — irritating hota hai — uska solution Context ya state management hai (Concept 18 & 20).

**📊 Diagram — Props data, callbacks events**

```
   ┌─────────── Parent: <App> ────────────┐
   │  const [name, setName] = useState()   │
   └───────┬───────────────────────▲───────┘
     props │ name="Roshan"         │ handleClick()
   (neeche │                       │ (upar data/event
     jaata │                       │  callback se aata
      hai) ▼                       │   hai)
      ┌──────── Child: <Student name={name} onKick={handleClick} /> ────┐
      │   props.name       → padhne ke liye                              │
      │   props.onKick()   → event bhejne ke liye                         │
      └───────────────────────────────────────────────────────────────────┘
```

**💻 Full Code**

```jsx
// src/components/Student.jsx
export default function Student({ name, age, marks = 60, onCelebrate }) {
  return (
    <div className="student">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Marks: {marks}</p>
      <button onClick={onCelebrate}>Celebrate 🎉</button>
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
    setMsg("Party time! 🥳");   // parent ka state, parent hi badalta hai
  }

  return (
    <>
      <Student name="Roshan" age={21} marks={92} onCelebrate={celebrate} />
      <p>{msg}</p>
    </>
  );
}
```

---

## 5. State — Component ki Yaad (Memory)

**🔑 Key Points**
- State = component ka **apna data jo time ke saath change ho sakta hai** (counter, input ki value, loading flag...).
- `useState` ek hook hai: `[value, setValue] = useState(initialValue)`.
- **State update re-render trigger karta hai** — React function ko dobara chalata hai aur naya UI banata hai.
- **State update async/scheduled hai**: turant nahi badalta. `setCount(count+1); setCount(count+1);` se count **1 hi badhega** (dono calls ne purani value dekhi). Isliye updater function use karo: `setCount(c => c + 1)`.
- **State ko kabhi directly mutate mat karo** (`arr.push()` ❌). Naya copy banao (`[...arr, item]` ✅) — kyunki React reference compare karke change detect karta hai.
- **State as snapshot**: render ke time jo value thi wahi dikhi; agar future value chahiye toh updater function ya `useEffect` use karo.

**📊 Diagram — State change se UI update tak ka pura round trip**

```
 user button click karta hai
        │
        ▼
 setCount(count + 1)            ── React ko request bheji gayi
        │                        (scheduled, immediate nahi)
        ▼
 React re-render SHEDULE karta hai
        │
        ▼
 component function DOBARA chalti hai (naya JSX banta hai)
        │
        ▼
 naya Virtual DOM  vs  purana Virtual DOM   (diffing)
        │
        ▼
 sirf badla-hua part Real DOM mein update  (commit)
        │
        ▼
 user ko naya UI dikhta hai 🎉   (agar state same rahi, React
                                   re-render skip kar sakta hai)
```

**💻 Full Code**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState(["Padho"]);
  const [form, setForm] = useState({ name: "", city: "" });

  // ✅ Sahi: updater function — har call fresh previous value milti hai
  function addTwo() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  // ✅ Immutable array update
  function addTodo() {
    setTodos([...todos, "Naya kaam"]);      // spread se nayi copy
    // ❌ todos.push("Naya kaam") — kabhi mat karna
  }

  // ✅ Immutable object update
  function changeCity() {
    setForm({ ...form, city: "Pune" });     // naya object
    // ❌ form.city = "Pune"
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={addTwo}>+2</button>

      <ul>{todos.map((t, i) => <li key={i}>{t}</li>)}</ul>
      <button onClick={addTodo}>Add todo</button>

      <p>{form.name} — {form.city}</p>
      <button onClick={changeCity}>City change</button>
    </div>
  );
}
```

---

## 6. One-Way (Unidirectional) Data Flow

**🔑 Key Points**
- React mein data hamesha **parent → child** direction mein flow karta hai (props ke through). Child se parent ko data bhejne ka tareeka hai callback function ko prop ke roop mein dena.
- Two-way binding (jaise Angular) nahi hai — isliye forms mein controlled pattern lagta hai (Concept 12).
- Isse data ka flow predictable hota hai — debug karna aasan.

**📊 Diagram**

```
        ┌────────── props (data neeche) ─────────┐
        │                                        ▼
   ┌────────┐   props    ┌──────────┐   props   ┌──────────┐
   │  App   │ ─────────▶ │  List    │ ────────▶ │ ListItem │
   │(state) │            │          │           │          │
   └────────┘            └──────────┘           └──────────┘
        ▲                   ▲                        │
        │                   │  callback (event upar) │
        └───────────────────┴────────────────────────┘
            STATE UPAR, EVENTS UPAR — data neeche, actions upar
```

---

## 7. Virtual DOM + Reconciliation (+ Fiber)

**🔑 Key Points (interview ka favourite topic!)**
- **Real DOM** browser ka asli tree hai; usme changes mehange (slow) padte hain.
- **Virtual DOM** = Real DOM ka halka JavaScript object copy. Har state change pe React ek naya Virtual DOM tree banata hai.
- **Reconciliation** = naya tree ko purane tree se compare karke **minimum changes** Real DOM pe apply karna.
- **Diffing algorithm** rules:
  1. Alag type ke elements (`<div>` → `<span>`) — poora subtree destroy karke naya banta hai (state bhi gayi).
  2. Same type — sirf changed attributes update hote hai.
  3. List children — position se compare kiya jata sakta hai, isliye **keys** lagate hai.
- **Fiber** = React ka internal engine (React 16 se) jo rendering ko chhote chunks mein tod sakta hai — priority-based updates aur Concurrent React possible banata hai.
- Note: Interview mein bolo — *"Virtual DOM fast hai kyunki direct DOM updates kam hote hai; React diff karke sirf changed parts ko touch karta hai."*

**📊 Diagram — Diffing ka flowchart**

```
             STATE / PROPS CHANGE
                      │
                      ▼
        ┌──────────────────────────┐
        │ Render phase:            │
        │ naya Virtual DOM tree    │
        │ banao (JS objects)       │
        └────────────┬─────────────┘
                     ▼
        ┌──────────────────────────┐
        │ Diffing (Reconciler):    │
        │ naya vs purana compare   │
        └────────────┬─────────────┘
                     ▼
        ┌──────────────────────────┐      changes hai?
        │ List of DOM mutations    │ ──── nahi ──▶ kuch mat karo
        └────────────┬─────────────┘
                     ▼  haan
        ┌──────────────────────────┐
        │ Commit phase:            │
        │ Real DOM pe apply karo   │
        │ (browser paint)          │
        └──────────────────────────┘

  Example diff:
  purana:  <ul><li>A</li><li>B</li></ul>
  naya:    <ul><li>A</li><li>B</li><li>C</li></ul>
  diff:    sirf ek naya <li>C</li> append hua → bas wahi DOM update
```

---

## 8. Rendering — Render vs Commit vs Re-render

**🔑 Key Points**
- **Rendering ≠ DOM update.** Rendering ka matlab: React ne component function ko call karke JSX (Virtual DOM) calculate kiya. DOM commit alag step hai.
- **Re-render kab hota hai?**
  1. Component ka apna state change hua,
  2. Parent re-render hua (default: children bhi re-render),
  3. Context value change hui jise component consume karta hai.
- **Batching**: React multiple `setState` calls ko ek hi re-render mein mila deta hai (React 18 se async code/promises mein bhi — automatic batching).
- **Rendering pure honi chahiye**: same input → same JSX, koi side effect nahi (API call, DOM touch, `Math.random()` sab render mein ❌).

**📊 Diagram**

```
 setA(1); setB(2); setC(3);   ──▶  React batches all
                                     │
                                     ▼
                     ONE render + ONE commit (efficient)
```

---

## 9. Lists & Keys

**🔑 Key Points**
- Array ko UI mein dikhane ke liye `.map()` use karte ho — har item ek JSX return karta hai.
- Har list item ko **unique, stable `key`** chahiye — React keys se pata chalta hai kaunsa item add/remove/move hua.
- **Index as key problem**: agar list reorder/delete hoti hai toh index key se React galat element se match karta hai — state galat item pe chipak sakti hai, input values mixed ho sakti hai, aur performance bhi kharab.
- Best key = data se aane wala unique id (`todo.id`, `user.email`). Aakhri option hi index lo, aur tab jab list kabhi reorder na ho.

**📊 Diagram — Key ka magic**

```
 key ke SAATH:                     key ke BINA (index):
 ──────────────────                ─────────────────────────
 list: [A(id1), B(id2)]            list: [A(0), B(1)]
 naya: [C(id3), A(id1), B(id2)]    naya: [C, A, B]
                                    index: [0, 1, 2]
 React: "C naya aaya, A/B same     React: "0 pehle A tha, ab C?
  rakho" → sirf C insert, A/B       (state/input us item se
  ka DOM wahi rehta hai ✅          juda galat ho sakta hai) ⚠️
```

**💻 Full Code**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "React padho" },
    { id: 2, text: "DSA karo" },
  ]);

  return (
    <>
      <button onClick={() => setTodos([{ id: Date.now(), text: "Naya" }, ...todos])}>
        Sabse upar todo add karo
      </button>
      <ul>
        {todos.map((todo) => (
          // ✅ unique id key — stable even after reorder
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </>
  );
}
```

---

## 10. Conditional Rendering

**🔑 Key Points**
- JSX mein conditions ke 4 tareeke: **ternary** `cond ? <A/> : <B/>`, **logical AND** `cond && <Banner/>`, **early return** function mein, aur object/enum se mapped JSX.
- `&&` mein dhyan: agar left side number `0` ho toh React `0` render kar dega (`count && <Tag/>` — count=0 pe screen pe "0" dikhega). Isliye boolean banao: `count > 0 && ...`.

**💻 Full Code (saare patterns)**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [unread, setUnread] = useState(0);
  const [role, setRole] = useState("admin"); // "admin" | "guest"

  // pattern 1: early return
  if (!isLogged) {
    return <button onClick={() => setIsLogged(true)}>Login karo</button>;
  }

  const roleBadge = { admin: <b>👑 Admin</b>, guest: <i>Guest</i> };

  return (
    <div>
      {/* pattern 2: ternary */}
      <h2>{isLogged ? "Welcome!" : "Bye!"}</h2>

      {/* pattern 3: && (boolean guard zaroori) */}
      {unread > 0 && <p>You have {unread} messages</p>}
      <button onClick={() => setUnread(unread + 1)}>+1 msg</button>

      {/* pattern 4: lookup object (switch jaisa, clean) */}
      <p>Role: {roleBadge[role]}</p>
    </div>
  );
}
```

---

## 11. Event Handling

**🔑 Key Points**
- JSX mein events camelCase: `onClick`, `onChange`, `onSubmit`, `onMouseEnter`.
- Handler ko **reference do, call nahi**: `onClick={handleClick}` ✅, `onClick={handleClick()}` ❌ (render pe hi chal jayega).
- **SyntheticEvent**: React apna cross-browser wrapper event deta hai — sab browsers mein same behaviour.
- Arguments pass karna ho: arrow function `onClick={() => remove(id)}`.
- Form submit pe default page reload rokne ke liye `e.preventDefault()`.

**💻 Full Code**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [greet, setGreet] = useState("");

  function handleClick(e) {
    console.log("event type:", e.type);        // SyntheticEvent
    setGreet("Namaste! 🙏");
  }

  return (
    <div>
      <button onClick={handleClick}>Greet</button>
      <button onClick={(e) => { e.stopPropagation(); setGreet("Sirf yahi button"); }}>
        Stop propagation demo
      </button>
      <h3>{greet}</h3>
    </div>
  );
}
```

---

## 12. Forms — Controlled vs Uncontrolled

**🔑 Key Points**
- **Controlled**: input ki value React state se aati hai (`value={state}` + `onChange`). Har keystroke pe state sync — validation, formatting sab easy. Recommended.
- **Uncontrolled**: input apni value DOM khud rakhta hai; React sirf submit/jarurat ke waqt `ref` se padhta hai. Simple forms mein kam code.
- File inputs hamesha uncontrolled hote hai.
- Multiple inputs: ek hi state object + computed property name (`[e.target.name]: e.target.value`) — clean pattern.

**📊 Diagram — Controlled loop**

```
  typing "R"
     │
     ▼ onChange fires
 state update: name="R"  ──▶ re-render
     │
     ▼
 <input value="R" />   ──▶ UI mein "R" dikhta hai
     │
  user type karta rehta hai... loop chalta rehta hai
```

**💻 Full Code (controlled form with validation)**

```jsx
// src/App.jsx
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));   // ek hi input state handle
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email.includes("@")) return setError("Sahi email daalo");
    if (form.password.length < 6) return setError("Password chhota hai");
    setError("");
    console.log("Submitted:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Sign up</button>
    </form>
  );
}
```

```jsx
// Uncontrolled version (ref se padhna)
import { useRef } from "react";

export default function SimpleForm() {
  const emailRef = useRef();

  return (
    <form onSubmit={(e) => { e.preventDefault(); console.log(emailRef.current.value); }}>
      <input ref={emailRef} defaultValue="a@b.com" />
      <button>Send</button>
    </form>
  );
}
```

---

## 13. Lifting State Up

**🔑 Key Points**
- Do sibling components ko same data chahiye? State ko unke **common parent** mein le jao aur props/callbacks se dono ko do.
- Rule of thumb: **state ko us sabse-close component mein rakho jo usko use karne walon ka common ancestor ho** — na zyada upar, na zyada neeche.
- Bahut zyada lifting ho rahi hai (prop drilling 3+ levels) → socho Context/state library ki.

**📊 Diagram**

```
 PEHLE (duplicate state — dono apna temperature rakhte):     BAAD (lifted):
 ┌────────┐  ┌────────┐                                    ┌──────────────┐
 │Celsius │  │Fahren. │                                    │    Parent    │
 │ own    │  │ own    │      ── lift up ──▶               │ state: temp°C │
 │ state  │  │ state  │                                    └──────┬───────┘
 └────────┘  └────────┘                                  props ▼     ▲ onChange
 (sync nahi hota 😕)                              ┌────────┐    ┌────────┐
                                                 │Celsius │    │Fahren. │
                                                 │(props) │    │(props) │
                                                 └────────┘    └────────┘
                                                 (ek hi source of truth ✅)
```

**💻 Full Code**

```jsx
// src/App.jsx
import { useState } from "react";

function Boiling({ celsius }) {
  return <p>{celsius >= 100 ? "Boiling hai! 🍵" : "Abhi nahi."}</p>;
}

function TempSlider({ value, onChange }) {
  return <input type="range" min="0" max="150" value={value} onChange={(e) => onChange(+e.target.value)} />;
}

export default function App() {
  const [temp, setTemp] = useState(50);   // state PARENT mein lift kiya

  return (
    <>
      <TempSlider value={temp} onChange={setTemp} />
      <Boiling celsius={temp} />
      <p>{temp}°C</p>
    </>
  );
}
```

---

# PART B — HOOKS (React ka sabse important chapter)

## 14. Rules of Hooks + `useState` + `useEffect`

### 14a. Rules of Hooks (interview mein pakka pucha jata hai)

- **Rule 1**: Hooks sirf **top level** par bulaao — loops, conditions, ya nested functions ke andar nahi. Kyunki React hooks ko **call order** se track karta hai (har render mein same order chahiye taaki sahi state-mile).
- **Rule 2**: Hooks sirf **React function components ya custom hooks** mein chalte hai — normal JS functions/classes mein nahi.
- ESLint rule `react-hooks/rules-of-hooks` galti pakad leti hai — usko kabhi off mat karna.

**📊 Diagram — kyun order matter karta hai**

```
 Render #1:  useState(0)    ── slot 1 ──▶ count
              useState("")   ── slot 2 ──▶ name
              useEffect(...) ── slot 3 ──▶ effect#1

 Render #2 (agar if() ke andar useState gayab): 
              useState("")   ── slot 1 ──▶ ❌ ab ye "count" ka slot padh raha
                                        hai → state confuse, bug!
 Isliye: hooks hamesha top-level, same order. ✅
```

### 14b. `useState` recap
(Details Concept 5 mein dekha) — `[state, setState] = useState(initial)`, immutable updates, updater function form `setX(prev => next)`.

### 14c. `useEffect` — Side Effects sambhalne wala hook

**🔑 Key Points**
- Effect = wo kaam jo **rendering ke bahar** hona chahiye: API calls, subscriptions, timers, DOM manipulation, `localStorage`, `document.title`.
- Format: `useEffect(setupFn, depsArray)`.
- **Deps array ke 3 roop**:
  - Diya hi nahi → **har render** ke baad chalta hai.
  - `[]` → sirf **mount ke baad ek baar**.
  - `[a, b]` → mount + jab `a` ya `b` change ho.
- **Cleanup**: setup function se ek cleanup function return kar sakte ho — unmount/re-run se pehle React use chala deta hai (unsubscribe, `clearInterval`, AbortController).
- **Dep array mein wo sab daalo jo effect ke andar use ho raha hai** — warna stale values milengi. ESLint exhaustive-deps rule guide karta hai.
- **Effect sync chalata hai, subscribe nahi** — har dependency change pe pura effect dobara chalta hai. Isliye cleanup important hai.

**📊 Diagram — useEffect lifecycle (flowchart)**

```
                 ┌──────────────────┐
                 │  component mount │
                 └────────┬─────────┘
                          ▼
              ┌───────────────────────┐
   (1st time) │   RUN EFFECT          │  e.g. fetch(), setInterval
              └───────────┬───────────┘
                          │
        ┌─────────────────┴──────────────────┐
        ▼                                    ▼
 deps change? YES                    component unmount? YES
        │                                    │
        ▼                                    ▼
 ┌─────────────────┐                ┌──────────────────┐
 │ RUN CLEANUP of  │                │  RUN CLEANUP of   │
 │ previous effect │                │  last effect      │
 └────────┬────────┘                └──────────────────┘
          ▼
   RUN NEW EFFECT ──▶ wapas upar jaise hi deps change
```

**💻 Full Code — data fetch + cleanup + timer**

```jsx
// src/App.jsx
import { useState, useEffect } from "react";

export default function App() {
  const [user, setUser] = useState(null);
  const [seconds, setSeconds] = useState(0);

  // 1) Mount pe ek baar: API call
  useEffect(() => {
    let ignore = false;                       // race condition se bachne ke liye
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((r) => r.json())
      .then((data) => { if (!ignore) setUser(data); });
    return () => { ignore = true; };          // cleanup
  }, []);                                     // [] → sirf mount

  // 2) Timer with cleanup — warna memory leak / multiple intervals
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h3>Timer: {seconds}s</h3>
      {user ? <p>Name: {user.name}</p> : <p>Loading... ⏳</p>}
    </div>
  );
}
```

---

## 15. Refs & Performance Hooks

### 15a. `useRef`

**🔑 Key Points**
- `useRef(initial)` ek **mutable box** deta hai: `ref.current` — change hone pe **re-render NAHI hota** (state se difference yahi hai).
- Do main use:
  1. **Real DOM element pakadna** (`<input ref={inputRef}/>` → focus, scroll, play video).
  2. **Interval id, previous value, ya latest value store karna** jo render ko affect nahi karta.
- Ref current value render ke beech read/write karna generally avoid karo (except event handlers/effects).

**💻 Full Code**

```jsx
// src/App.jsx
import { useEffect, useRef, useState } from "react";

export default function App() {
  const inputRef = useRef(null);       // DOM ke liye
  const renderCount = useRef(0);       // re-render count (state nahi!)
  const prevName = useRef("");

  const [name, setName] = useState("");

  useEffect(() => { prevName.current = name; }, [name]);

  renderCount.current += 1;

  useEffect(() => { inputRef.current.focus(); }, []);   // mount pe autofocus

  return (
    <div>
      <input ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} />
      <p>Rendered {renderCount.current} times</p>
      <p>Previous name: {prevName.current || "—"}</p>
    </div>
  );
}
```

### 15b. `useMemo` — value yaad rakhna

**🔑 Key Points**
- `useMemo(() => heavyCalc(a, b), [a, b])` — memoized value cache hoti hai; jab tak deps same hai, expensive calculation dobara nahi chalta.
- Use cases: bada computation (sort/filter/large math), aur **referential equality** — object/array pass kar rahe ho memoized child ya dependency array mein.
- Warning: yeh optimisation hai, **semantic guarantee nahi** — React cache bhool bhi sakta hai (memory pressure). API aise design karo ki useMemo na ho toh bhi sahi chale.

### 15c. `useCallback` — function yaad rakhna

**🔑 Key Points**
- `useCallback(fn, deps)` memoized **function reference** deta hai — function dobara nahi banta jab tak deps change na ho.
- Use case: memoized child (`React.memo`) ko stable props dena, ya effect dependency.
- **Interview point**: `useMemo` value cache karta hai, `useCallback` function reference cache karta hai — conceptually `useCallback(fn, deps) === useMemo(() => fn, deps)`.

### 15d. `React.memo`

**🔑 Key Points**
- HOC jo component ko wrap karke bolta hai: **agar props shallow-equal rahi, re-render skip karo**.
- Parent bahut baar re-render ho raha hai par child ko nahi badalna → `React.memo(Child)`.
- **Zaroorat nahi har component pe** — pehle measure (React DevTools Profiler), phir optimise. Blind memoisation code bhaari bana deti hai.

**📊 Diagram — memo + useCallback mil ke kaise kaam karte hai**

```
                    ┌──────────────┐
   App re-render    │   <App/>     │  state change → App render
   (e.g. theme)    └──────┬───────┘
                          │ props de raha hai: onClick + items
                          ▼
             props same reference hai?  (shallow compare)
                    │                    memoized child
           YES ─────┴───── NO
            │                │
            ▼                ▼
     React.memo SKIP     child re-render hota hai
     render (bachinga! 🎉)
   (useCallback/useMemo se props ka reference stable rahega
    tabhi YES wala path milega)
```

**💻 Full Code — teeno saath mein**

```jsx
// src/components/TodoList.jsx
import { memo } from "react";

function TodoList({ todos, onRemove }) {
  console.log("TodoList rendered");           // verify: skip hone pe nahi aayega
  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          {t.text} <button onClick={() => onRemove(t.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default memo(TodoList);   // ← props same → re-render skip
```

```jsx
// src/App.jsx
import { useState, useMemo, useCallback } from "react";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([{ id: 1, text: "Padho" }, { id: 2, text: "So jao" }]);
  const [bg, setBg] = useState("white");   // iska change TodoList ko hilana nahi chahiye

  const sortedTodos = useMemo(
    () => [...todos].sort((a, b) => a.text.localeCompare(b.text)),
    [todos]
  );

  const removeTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));   // stable reference
  }, []);

  return (
    <div style={{ background: bg }}>
      <TodoList todos={sortedTodos} onRemove={removeTodo} />
      <button onClick={() => setBg(bg === "white" ? "#eee" : "white")}>Theme toggle</button>
    </div>
  );
}
```

---

## 16. Advanced Hooks

### 16a. `useReducer` — jab state logic complex ho

**🔑 Key Points**
- `(state, dispatch) = useReducer(reducerFn, initialState)` — Redux jaisa pattern, bina Redux ke.
- Complex state (multiple related fields, next state purani state pe depend karta hai) mein `useState` se saaf dikhta hai.
- Pure reducer: `(prevState, action) => newState` — side effects reducer ke andar nahi.

**💻 Full Code — counter + todo reducer**

```jsx
// src/App.jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment": return { ...state, count: state.count + 1 };
    case "decrement": return { ...state, count: state.count - 1 };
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
      <input value={state.step} onChange={(e) => dispatch({ type: "setStep", value: +e.target.value || 1 })} />
    </div>
  );
}
```

### 16b. `useContext` — Concept 18 mein detail.

### 16c. `useLayoutEffect`

DOM measure/mutate karne ke liye jo **paint se pehle** chalna chahiye (tooltip position nikaalna). 99% cases mein `useEffect` hi kaafi hai — ye sirf layout flicker bug aane par.

### 16d. `useId`

Server/client mein bhi same rehne wala unique id generate karta hai — label-input pairing (accessibility) ke liye best: `const id = useId(); <label htmlFor={id}>`.

### 16e. `useTransition` aur `useDeferredValue` (Concurrent React)

**🔑 Key Points**
- Bade update (1000 rows filter) typing ko slow karte hai. `useTransition` un updates ko **non-urgent** mark karta hai — UI responsive rehta hai, heavy update thoda baad mein commit hota hai.
- `const [isPending, startTransition] = useTransition();`
- `useDeferredValue(value)` = aasan version: latest nahi, thoda purani (deferred) value render kar do jab tak bhaari render ready ho.

```jsx
// src/App.jsx
import { useState, useTransition } from "react";

const bigList = Array.from({ length: 8000 }, (_, i) => `Item ${i}`);

export default function App() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    setQuery(e.target.value);                        // urgent: typing smooth
    startTransition(() => setFilter(e.target.value)); // non-urgent: heavy list
  }

  const results = bigList.filter((i) => i.includes(filter));

  return (
    <>
      <input value={query} onChange={handleChange} placeholder="Search 8000 items..." />
      {isPending && <p>Filtering... ⏳</p>}
      <ul>{results.slice(0, 15).map((r) => <li key={r}>{r}</li>)}</ul>
    </>
  );
}
```

### 16f. `useSyncExternalStore` (bas jaan lo)
Third-party store (browser API, Redux-like store) ko React ke concurrent rendering ke saath safely subscribe karne ke liye. Libraries internally use karti hai.

### 16g. `useImperativeHandle` (bas jaan lo)
`ref` forwarded hone par custom sab kuch expose karne deta hai (`ref.current.focusInput()`), purani class-style APIs ke saath bridging ke liye.

---

## 17. Custom Hooks — Apne Rules

**🔑 Key Points**
- Custom hook = **`use` se shuru hone wala normal function jo andar React hooks use karta hai** (jaise `useFetch`, `useLocalStorage`, `useDebounce`).
- Fayda: logic reuse hota hai (component se alag), code clean rehta hai — **logic reuse ke liye, UI reuse ke liye components**.
- Custom hooks har component ke liye apni alag state banate hai — share nahi hoti, sirf **logic** share hota hai.
- Rules of Hooks custom hooks par bhi lagte hai.

**💻 Full Code — 2 reusable custom hooks**

```jsx
// src/hooks/useLocalStorage.jsx
import { useState, useEffect } from "react";

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initial;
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
    return () => clearTimeout(id);       // naya type → purana timer cancel
  }, [value, delay]);

  return debounced;
}
```

```jsx
// src/App.jsx — dono hooks ka use
import { useEffect, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";

export default function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");  // refresh pe bhi yaad
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 700);             // API spam nahi

  useEffect(() => {
    if (debouncedSearch) console.log("Search API call:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Theme: {theme}
      </button>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
    </>
  );
}
```

---

## 18. Context API — Prop Drilling ka Ilaj

**🔑 Key Points**
- `createContext()` → `Provider` + `useContext` — tree ke **kisi bhi depth** tak data pahuncha do bina har level pe props thokne.
- Best for: **theme, current user, language, auth status** — jo value **kam badalti hai** aur **kai jagah chahiye**.
- **Re-render warning**: Context value change hone par **har consumer re-render** hota hai — value ko object literal `<Ctx.Provider value={{a,b}}>` ke roop mein mat do, warna har render pe naya reference banega. `useMemo` se wrap karo.
- Context **state management nahi** hai — wo sirf data transport hai. Frequently changing bada state ke liye Zustand/Redux behtar (Concept 20).

**📊 Diagram — Prop drilling vs Context**

```
 PROP DRILLING (3 levels, har level be bas pass karta raha):    CONTEXT:
 ┌─App──┐                                                       ┌─App───────┐
 │ user │──▶┌────────┐──▶┌──────────┐──▶┌────────────┐         │ <Provider  │
 └──────┘   │ Layout │   │ Sidebar  │   │ Profile ✅  │         │  value= u> │
            │ (use?) │   │ (use?)   │   └─────────────┘         │   ▼ ▼ ▼    │
            └────────┘   └────────┘    user 3 baar travel     │ Layout     │
                                          karke pahuncha 😫     │  Sidebar   │
                                                               │   Profile ✅│
                                                               └────────────┘
                                                          koi bhi directly
                                                          useContext(UserContext) 😎
```

**💻 Full Code**

```jsx
// src/theme/ThemeContext.jsx
import { createContext, useContext, useMemo, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // value memoize — warna har provider render pe sab consumers
  // naya object dekh ke re-render ho jaate
  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")) }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme ko Provider ke andar hi use karo");
  return ctx;
}
```

```jsx
// src/components/ThemedButton.jsx — tree ke kisi bhi level pe
import { useTheme } from "../theme/ThemeContext";

export default function ThemedButton() {
  const { theme, toggleTheme } = useTheme();     // direct access — no drilling
  return (
    <button
      onClick={toggleTheme}
      style={{ background: theme === "light" ? "#fff" : "#222", color: theme === "light" ? "#000" : "#fff" }}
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
    <ThemeProvider>       {/* app-level provider */}
      <App />
    </ThemeProvider>
  </StrictMode>
);
```

---

## 19. React Router — Navigation (SPA mein page change)

**🔑 Key Points**
- Single Page App mein alag HTML pages nahi hote — Router **URL ko state ki tarah** use karta hai aur component swap karta hai, poora reload nahi hota.
- Core pieces: `BrowserRouter` (app ko wrap karo), `Routes` + `Route path="/x" element={<X/>}`, `NavLink`/`Link` (click), `useNavigate` (code se jao), `useParams` (URL se value lo), nested routes with `<Outlet/>`, `useSearchParams` (query string).
- v6+ syntax: element-based routes, relative paths allowed.
- Protected route pattern: guard component jo auth check karke `<Navigate to="/login"/>` ya children render karta hai.

**📊 Diagram — URL → Component mapping (flowchart)**

```
 browser URL change (Link click / back button)
        │
        ▼
  <BrowserRouter> sunta hai (History API)
        │
        ▼
  <Routes> path MATCHING karta hai
        │
        ├── "/"         ──▶ <Home />
        ├── "/about"    ──▶ <About />
        ├── "/user/:id" ──▶ <User />      (useParams → id)
        ├── "/dash/*"   ──▶ <Dashboard> ── <Outlet/> ──▶ nested child route
        └── koi nahi     ──▶ <NotFound />

  ⚠️ Link ka farak: <Link> se navigate karo — full page reload nahi
     hota; <a href> se SPA state aur scroll kho jaata.
```

**💻 Full Code (`npm i react-router-dom` pehle)**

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
import { Routes, Route, NavLink, Navigate, useNavigate, useParams, Outlet } from "react-router-dom";

function Home()  { return <h2>Home 🏠</h2>; }
function About() { return <h2>About ℹ️</h2>; }

function User() {
  const { id } = useParams();                     // /user/42 → id = "42"
  return <h2>User ID: {id}</h2>;
}

function Dashboard() {
  return (
    <>
      <h2>Dashboard</h2>
      <Outlet />                                  {/* nested route yahaan */}
    </>
  );
}

function Settings() { return <h3>Settings ⚙️</h3>; }

function Protected({ auth, children }) {
  return auth ? children : <Navigate to="/" replace />;
}

function NotFound() { return <h2>404 — yahaan kuch nahi 😅</h2>; }

export default function App() {
  const navigate = useNavigate();
  const isLoggedIn = true;

  return (
    <>
      <nav>
        {/* NavLink active class khud handle karta hai */}
        <NavLink to="/">Home</NavLink> |{" "}
        <NavLink to="/about">About</NavLink> |{" "}
        <NavLink to="/user/42">User 42</NavLink> |{" "}
        <NavLink to="/dashboard/settings">Dashboard</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="/dashboard" element={<Protected auth={isLoggedIn}><Dashboard /></Protected>}>
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>

      <button onClick={() => navigate("/about")}>Programmatic navigate</button>
    </>
  );
}
```

---

## 20. State Management — Kaun Kab? (Decision Flowchart)

**🔑 Key Points**
- Pehle native options: local state (`useState`/`useReducer`), lifting, Context.
- Server data (API se aane wala) ke liye alag soch: **TanStack Query / React Query / RTK Query** — caching, refetch, loading/error states free milte hai. Server ko state ki tarah manually `useEffect` + `useState` se sambhalna purana (aur buggy) pattern hai.
- Client state (cart, UI state) ke liye: chhota → Context; bada/complex → **Redux Toolkit** (predictable, devtools, middleware) ya **Zustand** (chhota API, bohot kam boilerplate).
- Redux ke core words: **store** (ek hi global object), **action** (`{type, payload}` — "kya hua"), **reducer** (pure fn jo action se naya state banata hai), **dispatch** (action bhejna), **selector** (state se value padhna).

**📊 Decision Flowchart**

```
 state ka change chahiye app mein?
        │
        ├─ SIRF server se aaya data (list, profile)?
        │        └──▶ TanStack Query / RTK Query (server-cache library)
        │
        ├─ EK hi component (ya uske children) use karta hai?
        │        └──▶ useState / useReducer (local)
        │
        ├─ 2-3 siblings share karte hai, tree nearby hai?
        │        └──▶ Lift state up (common parent)
        │
        ├─ KAI components, alag-alag depth, KAM badalti value
        │  (theme, auth, language)?
        │        └──▶ Context API (+ useMemo value)
        │
        └─ KAI components, ZYADA badalti/complex value, time-travel
            debugging, bada team?
                 ├──▶ Redux Toolkit  (boring-predictable, devtools best)
                 └──▶ Zustand       (lightweight, minimal code)

 ⚠️ Rule: Context ≠ performance tool. Value badli = consumers
    render. Frequent updates ke liye selector-based store better.
```

**💻 Full Code — Redux Toolkit mini slice**

```jsx
// store.js  (npm i @reduxjs/toolkit react-redux)
import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem(state, action) {
      // ⚠️ yaha "mutation" likh sakte ho — Immer internally
      // immutable copy bana deta hai (sirf RTK mein!)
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
// main.jsx
import { Provider } from "react-redux";
import { store } from "./store";
// <Provider store={store}><App/></Provider>
```

```jsx
// components/Cart.jsx
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem } from "../store";

export default function Cart() {
  const items = useSelector((s) => s.cart.items);   // selector se read
  const dispatch = useDispatch();

  return (
    <>
      <button onClick={() => dispatch(addItem({ id: Date.now(), text: "Kitaab" }))}>
        Add item
      </button>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.text} <button onClick={() => dispatch(removeItem(i.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
}
```

```jsx
// Zustand version (sabse chhota global store — bas comparison ke liye)
// npm i zustand
import { create } from "zustand";

const useCart = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
}));

// component mein:
// const items = useCart((s) => s.items);   ← selector: sirf items change
//   hone par hi re-render — yahi Zustand ka USP hai.
```

---

## 21. Performance Optimisation

**🔑 Key Points (interview mein bahut poocha jata hai)**
- **Step 0: Measure first.** React DevTools Profiler se dekho kaunsa component kitni baar render ho raha hai. Blind optimisation mat karo.
- Common fixes:
  1. **State ko neeche rakho** — jo state sirf ek input ka hai, use App se hatao; App ke re-render se poora tree re-render hota hai.
  2. **Virtualization** — 10,000 rows render na karo; `react-window`/`@tanstack/react-virtual` sirf visible rows render karta hai.
  3. **Code splitting** — `React.lazy` + `Suspense` se route/modal-level chunks alag bundle bante hai (Concept neeche diagram).
  4. **Memoisation** — `React.memo`, `useMemo`, `useCallback` (Concept 15) — jab Profiler ne prove kiya ho.
  5. **Debounce/throttle** — search input pe API spam rokne ke liye.
  6. Stable keys, immutable updates, lightweight props.
- `useTransition`/`useDeferredValue` (Concept 16e) heavy search/filter ko responsive rakhte hai.
- **React Compiler** (React 19 era): build-time tool jo components ko khud memoise kar deta hai — manual `useMemo`/`useCallback` kaafi had tak khatam ho jate hai.

**📊 Diagram — Code splitting (lazy loading)**

```
 BINA code splitting:                    LAZY + Suspense ke SAATH:
 ───────────────────────                ──────────────────────────────
 ┌───────────────────┐                  initial bundle:  main.js (200KB)
 │ main.js            │                  ┌─────────┐
 │  Home + Admin +    │  sab pehle       │  Home   │ dikh gaya ✅
 │  Charts + Modal    │  load             └──────────────────┐
 │  (800KB) 😴        │                                       │ user "/admin" pe
 └───────────────────┘                                       ▼  gaya TAB
                                                       network: Admin chunk
                                                       (300KB) fetch ho raha
                                                       Suspense fallback:
                                                       "Loading..." ⏳
                                                             │
                                                             ▼
                                                      <Admin /> render 🎉
```

**💻 Full Code**

```jsx
// src/App.jsx
import { Suspense, lazy } from "react";

const AdminPanel = lazy(() => import("./components/AdminPanel"));  // alag chunk

export default function App() {
  return (
    <>
      <h1>Main app turant load hua ⚡</h1>
      <Suspense fallback={<p>Admin panel aa raha hai... ⏳</p>}>
        <AdminPanel />
      </Suspense>
    </>
  );
}
```

```jsx
// src/components/AdminPanel.jsx — bhaari component, apna chunk banega
export default function AdminPanel() {
  const rows = Array.from({ length: 100000 }, (_, i) => i);
  return <div>Heavy admin panel — {rows.length} rows ka data yaha aayega 🧮</div>;
}
```

---

# PART C — ADVANCED CONCEPTS

## 22. Fragments

**🔑 Key Points**
- Ek component se multiple elements return karne hai bina extra `<div>` add kiye → Fragment `<></>` ya `<React.Fragment key={...}>`.
- DOM clean rehta hai (extra wrapper div CSS/flex/grid layout bigad sakta hai).
- Fragment ko key chahiye ho toh long form `<React.Fragment key={id}>` use karo — short form key support nahi karta.

```jsx
export default function Row() {
  return (
    <>
      <td>Paneer</td>
      <td>₹250</td>
    </>
  );
}
```

---

## 23. Portals

**🔑 Key Points**
- `<div id="root">` ke **bahar** render karna ho (modal, tooltip, toast notification) — kyunki parent ka `overflow:hidden`/`z-index`/`transform` stacking bigaad sakta hai.
- `createPortal(jsx, domNode)` — event bubbling ab bhi React tree ke hisaab se hota hai (DOM location se nahi). Ye subtle point interview mein achha answer hai.

```jsx
// src/components/Modal.jsx
import { createPortal } from "react-dom";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Band karo</button>
      </div>
    </div>,
    document.body                                  // root ke bahar render
  );
}
```

```jsx
// App.jsx mein: <Modal open={show} onClose={() => setShow(false)}>Hello!</Modal>
```

---

## 24. Error Boundaries

**🔑 Key Points**
- Kisi child component mein render error aayi toh poora React tree **white screen** ho jata hai. Error Boundary wo component hai jo error **pakad ke fallback UI** dikha deta hai.
- **Function component ban sakta hai? Nahi** — yeh feature class components ke `static getDerivedStateFromError` + `component componentDidCatch` se hi milta hai. Isliye classes abhi bhi zinda hai (sirf is ek kaam ke liye).
- Boundaries sirf **render-phase errors** pakadti hai; event handlers, async code, aur server errors nahi — waha try/catch ya `onError` use karo.
- Production mein aksar library use hoti hai (jaise `react-error-boundary`).

**📊 Diagram**

```
        <App>
          ┌─ ErrorBoundary (fallback UI provide karti hai) ─┐
          │   <BuggyWidget />  💥 render mein crash          │
          └──────────────────────────────────────────────────┘
                    │ error upar throw hui
                    ▼
          boundary ne pakad liya ( componentDidCatch )
                    │
                    ▼
          <h1>Kuch toot gaya 😅 (retry button)</h1>  ← user ko fallback
          (poora page blank nahi gaya ✅)
```

```jsx
// src/components/ErrorBoundary.jsx
import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };            // render fallback decide
  }

  componentDidCatch(error, info) {
    console.error("Boundary ne pakda:", error, info);   // log/report bhejo
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Kuch gadbad ho gayi 😅</h2>
          <button onClick={() => this.setState({ hasError: false })}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// App.jsx: <ErrorBoundary><BuggyWidget/></ErrorBoundary>
```

---

## 25. Strict Mode — Development ka Dost

**🔑 Key Points**
- `<StrictMode>` dev-only checks chalata hai — production build mein zero effect.
- React 18 se ye **components ko double render** karta hai, aur **mount-unmount-mount** simulate karta hai — **effects double chal sakte hai**. Ye bug NAHI hai: ye jaan-boojh kar hota hai taaki tumhare effects ka missing cleanup, impure render, unsafe patterns pakde jayein.
- Solution "double useEffect" problem ka: `cleanup theek se likho` — StrictMode sirf expose karta hai. Purane effects cleanup ke bina nahi rehne do.
- Production mein StrictMode ka double-render exist hi nahi karta.

---

## 26. Concurrent React (React 18)

**🔑 Key Points**
- Pehle React render shuru karta toh **blocking** tha — bada render chal raha toh browser input pe reply nahi deta tha.
- Concurrent rendering mein React kaam ko **tode sakta hai, prioritize kar sakta hai, beech mein chhod sakta hai** — urgent updates (typing) ko urgent rakhta hai, bhaari updates (filtering) ko `startTransition` ke through non-urgent bana sakta hai.
- Related APIs: `startTransition`, `useTransition`, `useDeferredValue`, `<Suspense>` (fallback dikhata hai jab tak children/loaders ready na ho).
- Sab features backward compatible hai — automatic batching (promises ke andar bhi) bhi 18 se aaya.

**📊 Diagram**

```
 LEGACY (blocking):                 CONCURRENT:
 render huge list ──────── 300ms   user types ─┐ "a"
 browser FROZEN 😫 (no input)      │ urgent render pehle (input turant dikhe)
 user type ──→ delayed 😤          ▼
                                   startTransition(() => setBigList(...))
                                   │ non-urgent: chhote chunks mein kaam
                                   │ interrupt ho sakta hai naye input se
                                   ▼
                                   list baad mein aata hai, typing smooth 😎
```

---

## 27. React 19 — Naye Features (2026 interviews ka hot topic)

**🔑 Key Points**
- **Actions**: `<form action={fn}>` — async function directly form pe de do; React pending state, errors, aur submission handle karta hai. Purana `onSubmit + setLoading + setError` boilerplate ki jagah.
- **`useActionState`**: `const [state, formAction, isPending] = useActionState(fn, initialState)` — form ke saath pending flag aur result state automatically mil jata hai.
- **`useOptimistic`**: server confirm hone se **pehle** UI ko "assume success" karke update karo; server fail ho toh React purane state pe **rollback** kar deta hai (like/unlike pe best example).
- **`useFormStatus`**: child component form ke submit hone ki state (published context se) padhta hai — button disable/spinner ke liye.
- **`use()` API**: promise ya context ko render ke beech read karne ka naya hook — Suspense ke saath jodkar async data.
- **ref as prop**: function components ko `ref` directly prop ki tarah pass ho sakta hai — `forwardRef` ab **zaroori nahi** (legacy code mein dikhega, removal planned hai).
- **Cleanup for `useRef`**: ref callback se cleanup function return kar sakte ho.
- **Document metadata**: `<title>`, `<meta>`, `<link>` directly components mein likho — React khud `<head>` mein hoist karta hai.
- **Hydration error improvement**: `useId` aur hydration mismatches ke messages sudhare gaye.
- **React Compiler** (alag se enable hota hai): manual `useMemo`/`useCallback`/`memo` kaafi kaam compiler khud kar deta hai — code automatic memoization. 2026 mein stable v1 mara gaya hai.
- **Web components support**, `preload`/`preinit` resource hints bhi add hue.

**📊 Diagram — Action + useActionState flow**

```
 user "Save" click
        │
        ▼
 <form action={formAction}>     (React manage karta hai)
        │
        ▼
 useActionState ka fn chalta hai ──▶ isPending = true (button spinner)
        │                                  │
        │ await server.save(formData)       │ UI: "Saving... ⏳"
        ▼                                  │
 return { ok:true, message }               │
        │                                  │
        ▼                                  ▼
 state update ──▶ isPending=false ──▶ UI: "Saved ✅"
 (agar error aayi → state.error dikhega — manual try/catch ki zaroorat kam)
```

**💻 Full Code — React 19 form**

```jsx
// src/App.jsx  (React 19)
import { useActionState, useOptimistic } from "react";

async function saveTodo(prevState, formData) {
  const text = formData.get("text");
  await new Promise((r) => setTimeout(r, 1000));   // network jaisa wait
  if (!text) return { ok: false, message: "Khaali todo nahi chalega!" };
  return { ok: true, message: `Saved: ${text}` };
}

export default function App() {
  const [state, formAction, isPending] = useActionState(saveTodo, {
    ok: null, message: "",
  });

  // optimistic like-button demo
  const [likes, setLikes] = useOptimistic(0);
  async function like() {
    setLikes(likes + 1);                    // turant dikhega (optimistic)
    await new Promise((r) => setTimeout(r, 800));
    // server fail hota to React apne aap purani value pe roll back
  }

  return (
    <>
      <form action={formAction}>
        <input name="text" placeholder="Naya todo" />
        <button disabled={isPending}>{isPending ? "Saving... ⏳" : "Add"}</button>
        {state.message && <p>{state.message}</p>}
      </form>

      <button onClick={like}>❤️ {likes} likes</button>
    </>
  );
}
```

---

## 28. SSR vs CSR vs Server Components (RSC)

**🔑 Key Points**
- **CSR (Client-Side Rendering)**: Vite React app — browser khud JS download karke HTML banata hai. Blank page dikhta hai jab tak JS load na ho (SEO weak default).
- **SSR (Server-Side Rendering)**: server har request pe ready HTML bhejta hai — SEO aur pehla paint strong; phir JS **hydrate** hota hai (event listeners chipkate hai). (Next.js `getServerSideProps` / pages router style.)
- **RSC (React Server Components)** — alag cheez hai SSR se:
  - Kuch components **server pe hi chalte hai** — unka JS client ko bheja hi nahi jata → bundle chhota.
  - Server pe DB/filesystem directly padh sakte ho; client components (`"use client"`) interactive rehte hai.
  - RSC ek **architectural split** hai (kaunsa component kahaan chal raha hai), SSR ek **delivery mechanism** (HTML pehle bhejo). Next.js App Router RSC use karta hai.
- Interview one-liner: *"SSR poori page ka HTML server se banwata hai; RSC component-level split hai jisme server components ka JS bundle mein aata hi nahi — dono ke saath-saath use ho sakte hai."*

**📊 Diagram**

```
 CSR:  browser ── request ──▶ server ── nearly-empty HTML ──▶ browser
       browser ── download bundle.js ──▶ React renders ──▶ UI dikhta hai (late)

 SSR:  browser ── request ──▶ server renders HTML (data ke saath, ready UI)
       browser ── turant content dikhta hai (SEO bot bhi khush ✅)
       browser ── bundle.js download ──▶ HYDRATION (clickable ban jata hai)

 RSC:  BUILD/REQUEST:  ┌─ Server Components ── "use server" side chale,
                       │   output = serialized UI tree, JS bhejte hi nahi
                       │
                       ├─ Client Components ("use client") ── interactive,
                       │   browser ko chahiye tabhi bundle mein aate hai
                       └─ result: chhota bundle + data-heavy components server pe
```

---

## 29. Testing Basics — React Testing Library (RTL)

**🔑 Key Points**
- Do tools ka combo: **Jest/Vitest** (test runner) + **RTL** (rendering + user-like queries).
- Philosophy: **"Test the behaviour, not the implementation"** — component ko test karne ke liye uske internals (state/hooks) nahi, user ko kya dikhega wo matter karta hai. Isliye RTL `getByRole`, `getByText` use karta hai — accessibility queries.
- Core: `render(<App/>)` → `screen.getByText(...)` → `fireEvent.click(...)` / `userEvent` → `expect(...)` assertions.
- Query types: `getBy` (error if missing), `queryBy` (absence check ke liye), `findBy` (async — await karta hai).

```jsx
// src/App.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("count button click pe badhta hai", () => {
  render(<App />);
  fireEvent.click(screen.getByText("+1"));
  expect(screen.getByText(/Count: 1/i)).toBeInTheDocument();
});
```

---

## 30. Styling Approaches — Overview

| Approach | Kaisa | Kab use karo |
|---|---|---|
| Plain CSS (`App.css`) | global classes | chhote projects, learning |
| CSS Modules (`Button.module.css`) | class scoped per-file, naam collision nahi | medium projects, zero-dependency scoping |
| Tailwind CSS | utility classes (`class="px-4 text-center"`), build-time tree-shake | fast iteration, consistent design |
| styled-components / Emotion | JS mein CSS (CSS-in-JS) | theme-heavy dynamic styles; runtime cost dhyan |
| Sass/Less | nesting, variables | legacy preference |

**Sub-points**: inline `style={{ }}` sirf dynamic values ke liye (poora CSS inline mat likho — slow aur unmaintainable). Inline style objects render pe naye bante hai — memoization ke saath rakho.

---

## 31. Tooling — Project Setup

**🔑 Key Points**
- **Create React App (CRA) officially deprecated/dead** hai — 2026 mein naya project ke liye **Vite** (`npm create vite@latest my-app -- --template react`) ya **Next.js** (full framework: routing, SSR/RSC, API routes) use karo.
- Vite: dev server instant HMR (hot module replacement) aur fast builds (esbuild/rollup).
- ESLint (`eslint-plugin-react-hooks` **zaroor** rakho) — hooks rules enforce karta hai. Optional: Prettier formatting, TypeScript.
- Monorepo/multi-app workspace (jaise is repo ke `01_intro-to-react`... folders): har app ka apna `package.json`, `node_modules`, aur `vite.config.js`.

---

## 32. React + TypeScript (basics)

**🔑 Key Points**
- Props ko type karo — autocomplete aur compile-time error ke liye.
- `children: React.ReactNode`, event: `React.ChangeEvent<HTMLInputElement>`.
- Hooks same hi hai — bas generic/type add karo: `useState<string | null>(null)`.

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

---

# PART D — 📖 MUST-KNOW TERMS GLOSSARY (interview vocabulary)

| Term | Ek-line meaning |
|---|---|
| Component | UI ka reusable, self-contained piece (function jo JSX return karta hai) |
| JSX | JS + HTML-jaisa syntax; build step convert karta hai |
| Props | Parent se child ko diya gaya read-only data |
| State | Component ki local, changeable memory; change = re-render |
| Hook | Function jo component ko React features (state, effects) se jodta hai — `use` se shuru |
| Virtual DOM | Real DOM ka lightweight JS representation |
| Reconciliation | Naya vs purana virtual DOM compare karke minimum DOM changes apply karna |
| Diffing | Wo comparison algorithm (type same → update attrs; alag type → replace subtree; keys → list identity) |
| Fiber | React ka reconciler engine — interruptible/priority-based rendering |
| Render | Component function ka chalna aur JSX/V-DOM banana (DOM touch nahi hota) |
| Commit | Diff ke baad real DOM pe changes lagana |
| Re-render | Component ka dobara chalna (state change, parent render, context change) |
| Batching | Multiple state updates ko ek hi render mein milana |
| Mount / Unmount | Component DOM mein aana / hat jaana |
| Lifting state up | State ko common parent mein le jaake siblings ke beech share karna |
| Prop drilling | Props ko 3-4 levels taaki pass karna (context iska ilaj) |
| Controlled input | Input ki value React state se controlled |
| Uncontrolled input | DOM khud value rakhta hai; `ref` se padhte hai |
| Cleanup function | Effect se return kiya function — unmount/re-run se pehle chalta hai (unsubscribe etc.) |
| Stale closure | Effect/handler mein purani state value atki hui (deps missing ka symptom) |
| Memoisation | Expensive result/function ko cache karna (`useMemo`, `useCallback`, `React.memo`) |
| Context | Tree mein deep tak data pahunchane ka React ka builtin system |
| Custom hook | `use`-prefixed function jo hooks reuse karta hai |
| Portal | Root DOM ke bahar render karna (modals) |
| Error Boundary | Render errors pakad ke fallback UI dikhane wala class component |
| Code splitting | Bundle ko chhote chunks mein todna, need pe load karna (`lazy`) |
| Virtualization | Sirf visible list rows render karna (long lists) |
| SSR / Hydration | Server se ready HTML + browser pe event listeners chipkana |
| RSC | React Server Components — components jo server pe hi chale, JS client ko nahi jaata |
| Action (React 19) | Form se directly async mutation handle karne ka naya pattern |
| Optimistic UI | Server ke response se pehle UI update; fail ho to rollback (`useOptimistic`) |
| React Compiler | Build-time auto-memoization tool |
| Strict Mode | Dev-only double-render/effects simulation — impure code pakadne ke liye |
| SynthéticEvent | React ka cross-browser normalized event wrapper |
| Key | List item ki stable identity — reconciliation ke liye |
| Store / Action / Reducer / Dispatch / Selector | Redux-family vocabulary (Concept 20) |
| HOC | Higher-Order Component — function jo component leta hai aur component return karta hai (legacy pattern) |

---

# PART E — ✅ BEST PRACTICES (coding rules)

### E1. Naming aur structure
1. Component file ka naam PascalCase (`StudentCard.jsx`), component bhi PascalCase.
2. Hooks ka naam `use` se (`useDebounce`), handlers ka naam `handle*` (`handleSubmit`).
3. Ek file = ek primary component + uske private chhote helpers.
4. Folder suggestion:
   ```
   src/
     components/     # reusable UI (Button, Card)
     features/       # app-specific (StudentList, Cart)
     hooks/          # custom hooks
     context/        # providers
     utils/          # pure helpers
     App.jsx  main.jsx  index.css
   ```

### E2. State rules
5. State jitna **local** rakho jitna ho sake; duniya bhar ka `App` mein state mat bharo.
6. Derived data state mein mat rakho — render mein calculate karo (`const total = items.reduce(...)`), `useState` mein copy nahi.
7. State immutably update karo: spread se naya object/array.
8. Multiple `setState` jo ek hi logic ke hain unhe ek object/reducer mein group karo jab related hon.
9. **Server data client state mat banao** — TanStack Query/RTK Query use karo.

### E3. Effects hygiene
10. Effect **synchronization** ke liye hai, "lifecycle theatre" ke liye nahi (mount pe ye karo, unmount pe wo — ye soch hi mat rakho).
11. Har effect mein cleanup socho — interval, listener, subscription, AbortController.
12. Effect ke andar jo bhi use ho raha wo deps array mein ho; functional updates (`setX(prev => ...)`) se unnecessary deps hatao.

### E4. Rendering rules
13. Render ko **pure** rakho — koi API call, `Math.random()`, ya DOM mutation render body mein nahi.
14. Keys unique aur stable; index key sirf last resort.
15. `memo`/`useMemo`/`useCallback` **Profiler ke baad**, aur props reference-stable rakho warna memo bekaar.

### E5. UX aur quality
16. `key`, `aria-label`, `htmlFor` jaise accessibility points use karo; `<button>` vs `<div>` sahi tag chuno.
17. Forms controlled rakhho aur validation user ke paas (submit ke pehle messages dikhao).
18. Loading (`Skeleton`), error (Error Boundary + inline messages), aur empty states teeno design karo.
19. Lists bade ho toh virtualize; routes bade ho toh lazy-load.
20. `console.log` aur dead code commit karne se pehle hatao; ESLint warnings ko ignore mat karo — especially hooks rules.

### E6. Security aur correctness
21. `dangerouslySetInnerHTML` bilkul zaroori na ho toh use mat karo; aur tab bhi sanitize karo.
22. User input se banne wale URLs/queries validate/encode karo; API keys client bundle mein kabhi nahi (proxy/server se).
23. Effects mein fetch race ko `ignore` flag ya AbortController se sambhalo.

---

# PART F — ❌ COMMON MISTAKES (checklist)

| # | Galti | Sahi tareeka |
|---|---|---|
| 1 | `useState` se state mutate karna (`arr.push`, `obj.x = 1`) | spread se naya object/array: `[...arr, item]`, `{...obj, x: 1}` |
| 2 | `onClick={fn()}` — render pe call ho jata | reference do: `onClick={fn}` ya arrow: `onClick={() => fn(id)}` |
| 3 | Loop/condition ke andar hook call karna | top-level par hamesha |
| 4 | `useEffect` mein missing deps → stale values | deps complete rakho; functional updates |
| 5 | Interval/listener bina cleanup chhoda | cleanup return karo |
| 6 | `key={index}` reorder hone wali list mein | stable unique id |
| 7 | Derived value `useState` mein copy ki (`const [total,setTotal]`) | render mein calculate karo |
| 8 | `useEffect` se hi sab data fetch + manual loading flags | TanStack Query/RTK Query |
| 9 | `count && <Tag/>` jaha count number ho | `count > 0 && <Tag/>` |
| 10 | Form reload rokna bhool gaya | `e.preventDefault()` (ya React 19 Action) |
| 11 | Props seedha change karne ki koshish | state parent mein, callback se update |
| 12 | Context value object literal har render naya | `useMemo` se value stable |
| 13 | `class=` / `for=` likhna JSX mein | `className=` / `htmlFor=` |
| 14 | `<a href>` se SPA navigation | `<Link>`/`<NavLink>` |
| 15 | Har component pe blind `React.memo` | measure → targeted memo + stable props |
| 16 | StrictMode ka double render "bug" samajh ke hatana | cleanup/immutability theek karo — mode on rakho |
| 17 | Children ke component se data uthane ke liye DOM query (`querySelector`) | props/state/data flow use karo |
| 18 | fetch race ignore kiya (late response pehle wale data se overwrite) | ignore-flag/AbortController |

---

# PART G — 🎤 INTERVIEW QUESTIONS (research-based, 45+)

> Ye questions multiple sources se refine kiye gaye hai — freshers ko basics pakadte hai, experienced ko rendering internals aur React 19 tak le jaate hai. Har Q ke saath chhota solid answer diya hai — ese bolna seekho, rattne ki zaroorat nahi.

### Section 1 — Fundamentals (Fresher level)

**Q1. What is React, and why is it popular?**
React ek JS **library** hai UI banane ke liye — component-based, declarative, aur reusable. Popular kyun: virtual DOM se efficient updates, bada ecosystem, aur ek hi skills se web + mobile (React Native).

**Q2. Library ya framework?**
Library — sirf view layer handle karti hai; routing/data fetching ke liye alag libraries lagti hai. Framework (Next.js) in sab opinions ke saath aata hai.

**Q3. What is JSX?**
JavaScript syntax extension jo HTML-jaisa likhne deta hai; build tool ise `React.createElement` calls mein compile karta hai. Rules: ek root element, `className`, `htmlFor`, `{}` expressions.

**Q4. Difference between props and state?**
Props parent se aata hai aur read-only hai; state component ki apni mutable memory hai jise change karne se re-render hota hai.

**Q5. Can a child component modify its props?**
Nahi — props read-only. Change parent ke state mein karo ya callback prop ke through parent se karwao. (Yeh React ka one-way flow hai.)

**Q6. What are controlled vs uncontrolled components?**
Controlled: input ki value React state se (`value` + `onChange`). Uncontrolled: DOM value rakhta hai, `ref` se padhte hai. Controlled recommended (validation/live feedback), file input unavoidable uncontrolled.

**Q7. What are keys and why are they needed?**
List items ki stable identity — diffing ke waqt React keys se pata karta hai kaunsa item add/remove/move hua, state aur DOM reuse hota hai. Index key risky hai reordering pe.

**Q8. What is the Virtual DOM and reconciliation? (classic)**
Virtual DOM real DOM ka lightweight JS copy hai. State change par React naya V-DOM banata hai, purane se **diff** karta hai (reconciliation), aur sirf changed parts ko real DOM pe commit karta hai — isliye direct DOM manipulation se sasta update hota hai.

**Q9. What is the difference between shadow DOM and virtual DOM?**
Shadow DOM browser ka encapsulation feature hai (custom elements ke styles/events isolate), virtual DOM React ka JS-level strategy hai — dono ka kaam alag hai.

**Q10. What is React Fiber?**
React 16+ ka reconciler rewrite jo rendering ko interruptible aur priority-based banata hai — concurrent features (transitions, Suspense) ka foundation.

**Q11. What are pure components / `React.PureComponent`?**
Class-era concept: props/state shallow compare karke skip render. Function world mein equivalent `React.memo`. "Pure component" bolna hai toh bolo: same props+state → same render, no side effects.

**Q12. What are Higher-Order Components (HOC)?**
Ek function jo component leta hai aur enhanced component return karta hai (`withAuth(Component)`). Legacy cross-cutting pattern — ab hooks/composition zyada common hai.

**Q13. What are fragments and why use them?**
Multiple elements return karne ke liye bina extra DOM node ke — layout break nahi hota; key chahiye toh `<Fragment key>`.

**Q14. What is prop drilling and how do you avoid it?**
State/props ko deep levels tak manually pass karna. Solutions: composition (children), Context, ya state library.

**Q15. What is lifting state up?**
Do siblings ko common data chahiye toh state unke common parent mein le jao aur props/callbacks se share karo — single source of truth.

### Section 2 — Hooks & Effects (0–3 yrs experience)

**Q16. Why do hooks exist? What problem do they solve?**
Class components mein related logic lifecycle methods mein bikhra rehta tha (`componentDidMount` + `update` + `unmount` alag jagah), aur logic reuse mushkil tha (HOC/render props). Hooks se stateful logic ek function mein reheta hai aur custom hooks se reuse hota hai.

**Q17. State the Rules of Hooks.**
(1) Top-level only — loops/conditions/functions ke andar nahi; (2) sirf React components ya custom hooks mein. Reason: React hooks ko call order se track karta hai.

**Q18. What does `useEffect` do, and explain its dependency array.**
Rendering ke baad side effects chalata hai. No dep array = har render; `[]` = sirf mount ke baad; `[a,b]` = mount + jab a ya b badle. Cleanup function return hota hai jo re-run/unmount se pehle chalta hai.

**Q19. When does a component re-render?**
Apna state change, parent re-render (child default re-render hota hai), ya consumed context value change. (Props change effectively parent re-render hi hai.)

**Q20. Why do two rapid `setCount(count+1)` calls give +1, not +2? How do you fix it?**
State updates scheduled hai aur closure mein purani value atki hoti hai (state as snapshot). Fix: updater form `setCount(c => c + 1)` — har call ko latest previous value milti hai.

**Q21. What is batched state update / automatic batching?**
React multiple setState calls ko ek render mein combine karta hai; React 18 se promises, timeouts, native handlers mein bhi automatic.

**Q22. `useMemo` vs `useCallback` vs `React.memo` — differences?**
`useMemo` computes value cache; `useCallback` function reference cache; `React.memo` child re-render skip karta hai jab props shallow-equal hon. Teeno saath kaam karte hai: parent ke stable references hi memoized child ko skip karwa paate hai.

**Q23. `useRef` vs `useState`?**
`ref.current` change se re-render nahi hota; state change hota hai. Ref DOM access aur render-independent values ke liye, state UI ke liye.

**Q24. What is a stale closure in React?**
Effect/event handler mein purani state ya props value capture reh jaana — missing deps ya missing dependency array ki wajah se. Fixes: functional updates, correct deps, ya ref for latest value.

**Q25. `useEffect` vs `useLayoutEffect`?**
Dono render ke baad chalte hai, par `useLayoutEffect` browser paint se **pehle** (blocking) — DOM measure/karrect layout flicker ke liye. Default `useEffect`.

**Q26. What are custom hooks? Rules?**
`use` prefix function jo hooks use karta hai — logic reuse ka React ka tareeka. Naming rule compulsory; state har caller ke liye alag banti hai; internal rules of hooks follow hote hai.

**Q27. `useReducer` vs multiple `useState` — when which?**
Complex/related state ya next state prev pe depend karta ho → reducer (one action type, predictable transitions); simple independent values → useState.

**Q28. What is Strict Mode double-rendering? Should you worry?**
Dev-only safety check — impure renders aur missing cleanups expose karta hai. Production mein nahi hota. Fix karo apna code, StrictMode hatao mat.

**Q29. How do you handle API errors/loading in effects? (practical)**
State machine (`loading/error/data`) + cleanup (ignore flag/AbortController); ya better — TanStack Query jo ye teeno states caching ke saath de deta hai.

**Q30. How would you optimize a slow React page? (process answer)**
Pehle Profiler se measure → (1) state placement sudharo, (2) list virtualize, (3) code split lazy/Suspense, (4) targeted memoization with stable props, (5) debounce inputs, (6) `useTransition` for heavy filtering. Blind optimization nahi — measurements pehle.

**Q31. What is `useTransition`/`useDeferredValue` for?**
Urgent updates (typing) ko smooth rakhna, heavy/non-urgent updates ko interruptible banane ke liye concurrent features.

**Q32. What are portals? Use cases?**
Root ke bahar DOM render karna — modals/tooltips (z-index/overflow problems se bachav). Events React tree ke hisaab se bubble hote hai, DOM position se nahi.

**Q33. What are Error Boundaries? Do they catch everything?**
Class-based fallback UI renderers — `getDerivedStateFromError` + `componentDidCatch`. Catch karte hai sirf child render-phase errors; nahi: event handlers, async callbacks, server errors.

**Q34. Why is rendering called pure? What breaks it?**
Same inputs → same output, no side effects. Break karta hai: mutation, `Math.random()`/`Date.now()` in render body, network calls, DOM writes — ye sab effects/event handlers mein hona chahiye.

**Q35. What is reconciliation's diffing heuristic for lists/keys?**
Same-level elements ko compare karta hai; list pe key se identity match hota hai — same key = update-in-place (state preserved), missing key = remount. Isliye stable keys performance + correctness dono ke liye hai.

### Section 3 — Architecture, State, Perf (3+ yrs)

**Q36. Context vs Redux vs Zustand — how do you choose?**
Constraint-first socho: kitne components padhte hai, kitni baar value badalti hai, aur data server se hai ya client ka. Kam-changing global values (theme/auth) → Context; frequently-changing complex state + devtools/time-travel → Redux Toolkit; minimal-boilerplate client store → Zustand; server data → React Query/RTK Query (in sab se pehle yahi).

**Q37. Where should a piece of state live?**
Sabse neeche common ancestor jo usko use karne walon ka parent ho; server data server-cache library mein; truly global UI state context/store mein.

**Q38. How do you handle forms at scale? (2026 answer)**
Controlled components + schema validation (react-hook-form + zod) for complex/performant forms; React 19 Actions + `useActionState` for mutations with pending/error states built-in.

**Q39. What is code splitting and when do you apply it?**
`React.lazy` + `Suspense` se route-level/modal-level chunks — initial bundle chhota, pehla load tez. Har route aur heavy third-party imports split karne layak hai.

**Q40. Explain React's render and commit phases.**
Render: React component functions chala kar V-DOM banata hai (interruptible). Commit: diff ko DOM pe lagata hai aur layout effects, phir passive effects, phir paint scheduling — commit sync aur atomic hota hai.

**Q41. What are Suspense and concurrent rendering?**
Suspense fallback dikhata hai jab tak children ready na ho (lazy load ya async data ke liye); concurrent rendering React ko interrupt/prioritize karne deta hai — transitions `startTransition` ke through non-urgent mark hote hai.

**Q42. How do you test React components?**
RTL ke saath behaviour testing — role/text queries, userEvent interactions, assertions; implementation (internal state) test nahi karte. Integration-heavy, snapshot-light approach best.

### Section 4 — React 19 & Modern (2026 hot topics)

**Q43. What changed in React 19?**
Actions + `useActionState` (form async mutations with pending/error state), `useOptimistic` (optimistic UI + auto rollback), `useFormStatus` (parent form state in children), `use()` API, ref-as-prop (forwardRef ki zaroorat khatam), `<Context>` as provider, document metadata hoisting (`title`/`meta` in components), better hydration error reporting, Web Components interop.

**Q44. What is a React 19 Action vs classic onSubmit handler?**
Action = form ko diya gaya async function jo React khud manage karta hai — pending state, errors, aur form reset cover ho jate hai; manual `useState` loading/error boilerplate khatam.

**Q45. What is `useOptimistic`? Give an example.**
Optimistic UI hook — like button pe server call se pehle count badhao; server fail hua to React rollback kar deta hai. Race-free optimistic pattern framework-level milta hai.

**Q46. Difference between SSR and React Server Components?**
SSR delivery mechanism hai (server se ready HTML + hydration); RSC component-level architecture hai — server components server pe hi render hote hai aur unka JS client ko nahi bheja jata, isliye bundle chhota hota hai. Dono saath use hote hai (Next.js App Router).

**Q47. What does the React Compiler do?**
Build-time compiler jo components ko automatically memoize karta hai — manual `useMemo`/`useCallback`/`memo` kaafi extent tak hat jaata hai, aur rules-of-React follow karne wala code automatically performant banta hai.

**Q48. What replaces Create React App now, and why?**
CRA deprecated — new projects: **Vite** (SPA, lightning dev server) ya **Next.js/Remix** (full framework with SSR/RSC). Migration path and ecosystem tooling interview mein discuss hota hai.

**Q49. How does `use()` differ from hooks?**
`use()` hook nahi hai technically — conditions/loops ke **andar bhi call ho sakta hai** (ye rules-of-hooks exception hai), aur promise/context ko render ke beech read karke Suspense ke saath integrate karta hai.

**Q50. What is hydration mismatch and how do you fix it?**
Server HTML aur client render ka output alag ho gaya (dates/random/browser-only values) — errors aur broken interactivity. Fixes: deterministic render, `useId` (not `Math.random`), effects mein browser-only logic, suppress only as last resort.

**Q51. Explain `useSyncExternalStore` in one line.**
External stores ko concurrent-safe subscribe karne ka standard hook — browser APIs aur state libraries isko internally use karti hai.

**Q52. How do React 19 form hooks simplify error handling?**
`useActionState` reducer-style state return karta hai — action se `{error, message}` return karo, `isPending` se button disable; children mein `useFormStatus` se spinner — manual state wiring bahut kam ho jata hai.

### Section 5 — Scenario/coding round favourites

**Q53. Build a live search that doesn't spam the API.**
Debounce value (`useDebounce` custom hook ya `useDeferredValue`), effect sirf debounced value pe depend kare, cleanup me AbortController, race ignore-flag — chhota code is file mein Concept 17 mein hai.

**Q54. A list reorders and checkboxes get mixed up. Why?**
Index keys — reorder pe identity mismatch, state DOM element se chipak ke reh jaati hai. Stable `key={item.id}` se fix.

**Q55. Your useEffect runs twice on mount. Bug?**
Dev Strict Mode simulation — cleanup likho (unsubscribe/abort). Production mein single hi chalta hai; missing cleanup real bug hai, double-run sirf symptom.

**Q56. Child re-renders unnecessarily — walk us through your debugging.**
Profiler se render count confirm → parent state neeche le jao → memo child + `useCallback` props → ab bhi issue ho toh context split ya selector-based store (Zustand/Redux).

---

# 📚 Sources (research ke liye consult kiye gaye)

Interview-question research (queries: React interview questions 2025/2026, React hooks/virtual DOM/reconciliation questions, React 19 Actions/useActionState/useOptimistic interviews, state management Context/Redux/Zustand comparisons, React performance optimization Q&A):

- [100+ React Interview Questions — GreatFrontend (2026)](https://www.greatfrontend.com/blog/100-react-interview-questions-straight-from-ex-interviewers)
- [Top 30 ReactJS Interview Questions (experienced) — GreatFrontend](https://greatfrontend.com/blog/top-30-reactjs-interview-questions-and-answers)
- [100 React Interview Questions and Answers (2026) — Code & Debug](https://codeanddebug.in/blog/react-interview-questions/)
- [React Interview Questions — Hyring toolkit](https://hyring.com/jobseeker-toolkit/interview-questions/technical/react)
- [100+ React Interview Questions and Answers 2026-27 — HireDeveloper](https://hiredeveloper.dev/insights/react-interview-questions-answers/)
- [Top 50+ React Coding Interview Questions — Internshala](https://internshala.com/blog/top-react-coding-interview-questions/)
- [React JS Interview Questions — foundit (Gulf)](https://www.founditgulf.com/career-advice/react-js-interview-questions-answers/)
- [30 React Interview Questions — VerveCopilot](https://www.vervecopilot.com/blog/master-react-interview-questions)
- [React Interview Questions and Answers — Simplilearn](https://www.simplilearn.com/tutorials/reactjs-tutorial/reactjs-interview-questions)
- [React Interview Questions 2026 — CloudSoft Solutions](https://cloudsoftsol.com/blog/react-interview-questions-2026/)
- [23 Answers on Hooks, React 19 & Coding — OphyAI](https://ophyai.com/blog/interview-tips/react-interview-questions)
- [React Interview Q&A 2026 — dev.to (Nostron)](https://dev.to/nostrobeai/react-interview-questions-and-answers-2026-gol)
- [React Interview Questions: Complete Guide — gitgood.dev](https://gitgood.dev/blog/react-interview-questions-complete-guide-2026)
- [React interviews fresher-to-expert — Olibr](https://olibr.com/blog/javascript-react-interview-questions)
- [React Interview Q&A for React 19 — Autocoder.live](https://www.autocoder.live/guides/react-interview-questions)
- [React Interview Questions — Huru.ai](https://huru.ai/react-interview-questions/)
- [React Medior Interview Q&A (2025) — Pablo Martín, Medium](https://palmartin.medium.com/react-medior-developer-interview-questions-answers-2025-edition-6c4d7e3929cf)
- [Practical 2026-ready React Q&A — TheLinuxCode](https://thelinuxcode.com/react-interview-questions-and-answers-a-practical-2026-ready-playbook/)
- [React Interview Questions with Coding Exercises — TechScreen](https://techscreen.app/articles/react-interview-questions-2026)
- [React Interview Q&A 2026 — StackOverflowTips](https://www.stackoverflowtips.com/interview/react-interview-questions)

React 19 & tooling-specific:
- [React 19 Q&A — NerdLevelTech](https://nerdleveltech.com/mastering-the-react-interview-top-questions-and-best-practices)
- [useActionState interview questions — shubhra.dev](https://shubhra.dev/resources/react-19-useactionstate-interview-questions)
- [React 19 Actions/useOptimistic — juliobenavente.com](https://www.juliobenavente.com/blog/react-19-actions-useoptimistic)
- [React 19 forms: Actions, useActionState and useOptimistic — meshworld.in](https://meshworld.in/blog/web-dev/react-19-architecture-interview-guide/)
- [React 19 optimistic updates & form failures — Prachub](https://prachub.com/resources/react-19-interview-questions-actions-optimistic-updates-and-form-failures)

State management:
- [State management interview questions — reactjsquiz.com](https://reactjsquiz.com/react-interview-questions/state-management)
- [Context vs Zustand vs Redux Toolkit — react.wiki](https://react.wiki/interview/context-vs-zustand-rtk)
- [Redux vs Context vs Zustand comparison — oneuptime.com](https://oneuptime.com/blog/post/2026-01-15-choose-react-state-management-context-redux-zustand/view)
- [When to use useState, Context, or Zustand — dev.to (Gavin Cettolo)](https://dev.to/gavincettolo/react-state-management-when-to-use-usestate-context-or-zustand-4j1f)
- [State Management in 2026: Redux vs Zustand vs Context — dev.to](https://dev.to/digitalunicon/state-management-in-2026-redux-vs-zustand-vs-react-context-5336)

Performance:
- [React performance interview Q&A — reactjsquiz.com](https://reactjsquiz.com/react-interview-questions/performance)
- [React Rendering & Performance Questions — GeekSkai](https://geekskai.com/blog/react/react-js-interview-questions-react-rendering-performance/)
- [React Performance Optimization practical guide — Stanza.dev](https://www.stanza.dev/concepts/react-performance)
- [Performance optimization patterns — dev.to (Cristian Sifuentes)](https://dev.to/cristiansifuentes/react-render-optimization-mastery-from-memoization-quiz-answers-to-production-patterns-4mgd)
- [React Performance Optimization Top Interview Q&A — LearnCodeWithDurgesh](https://learncodewithdurgesh.com/tutorials/react-handbook/react-performance-optimization-top-interview-qa)

*(Concepts aur best practices ke liye React ke official docs react.dev ke current guidance ka bhi use hua hai — hooks rules, effects, state as snapshot, React 19 APIs.)*

---

## 🏁 Last-minute Revision Card

```
 ◆ Data neeche (props), events upar (callbacks).
 ◆ State = snapshot; updates scheduled; use updater form.
 ◆ Virtual DOM → diff → commit; keys = identity.
 ◆ Render pure; side effects → useEffect + cleanup.
 ◆ Hooks top-level, use-prefix; custom hooks = logic reuse.
 ◆ Context = transport, not performance tool.
 ◆ Server data → TanStack Query; client data → useState/Context/Zustand/RTK.
 ◆ Perf: measure (Profiler) → state placement → virtualize → lazy split → memo.
 ◆ React 19: Actions, useActionState, useOptimistic, use(), ref-as-prop,
   Compiler; CRA dead → Vite/Next.
 ◆ Errors: Error Boundaries (render-phase only).
```

Happy learning — practice karo, chhote projects banao (counter → todo → weather app → router wala multi-page), aur interviews mein "definition ratta" ki jagah **example ke saath** jawab dena. All the best! 🚀
