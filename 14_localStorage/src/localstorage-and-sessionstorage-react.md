# `localStorage` and `sessionStorage` in JavaScript & React

## Simple Definition

- **`localStorage`** is browser storage that saves key-value pairs as **strings** on the user's device and keeps them **even after the browser closes**, shared across all tabs on the same origin (protocol + domain + port).
- **`sessionStorage`** uses the exact same methods, but saves data **only for the current browser tab** and wipes it automatically when that tab closes.

## `localStorage` vs. `sessionStorage`

| Feature | `localStorage` | `sessionStorage` |
| :--- | :--- | :--- |
| **Lifespan** | Permanent until deleted by code or browser data is cleared | Temporary; cleared automatically when the tab or window closes |
| **Tab Scope** | Shared across all tabs and windows on the same origin | Isolated to one specific tab |
| **Best Use Cases** | Theme preferences, saved profiles/notes, shopping carts | Multi-step form drafts, temporary filters, single-tab workflows |

## Refined Code (`localStorage` + `sessionStorage` + Deep Clone)

```js
// ============================================================
// 1. LOCAL STORAGE: BASIC STRING OPERATIONS
// ============================================================

// Save key-value pairs (both key and value are stored as strings;
// calling setItem with an existing key overwrites its previous value)
localStorage.setItem("user", "Roshan Rai");
localStorage.setItem("user2", "Roshan Rai");

// Read the value for the 'user' key (returns null if the key does not exist)
const user = localStorage.getItem("user");

// Read the key name stored at index 0 (returns the key name, not its value;
// key order is not guaranteed and returns null if the index is out of range)
const key = localStorage.key(0);

// Remove only the 'user' key and its value; 'user2' remains stored
localStorage.removeItem("user");

// Delete every key-value pair in localStorage for the current origin
localStorage.clear();

// ============================================================
// 2. LOCAL STORAGE: OBJECTS, JSON, AND structuredClone()
// ============================================================

// Rename outer variable to `userProfile` so `userProfile.username` reads clearly
const userProfile = {
  username: "Rahul",
  age: 22,
  city: "Mumbai",
  address: {
    add1: "xyz",
  },
};

// Web Storage only stores strings, so convert the object into a JSON string first
localStorage.setItem("userProfile", JSON.stringify(userProfile));

// Create a deep copy (including the nested `address` object) in memory
const updatedProfile = structuredClone(userProfile);

// Mutate top-level and nested properties on the clone only
updatedProfile.username = "Roshan";
updatedProfile.address.add1 = "abc";

// Original object still has username: "Rahul" and address.add1: "xyz"
console.log("Original object:", userProfile);

// Cloned object has username: "Roshan" and address.add1: "abc"
console.log("Deep-cloned object:", updatedProfile);

// Read the JSON string back and parse it into a brand-new JavaScript object
// (still has "Rahul" and "xyz" because `updatedProfile` has not been saved yet)
const rawSavedProfile = localStorage.getItem("userProfile");
const savedProfile = rawSavedProfile ? JSON.parse(rawSavedProfile) : null;
console.log("Saved in localStorage:", savedProfile);

// To persist the updated clone to localStorage, serialize and save it explicitly:
// localStorage.setItem("userProfile", JSON.stringify(updatedProfile));

// ============================================================
// 3. SESSION STORAGE: TAB-SCOPED STORAGE (SAME API)
// ============================================================

// Save a temporary draft object for this tab only (survives page refresh,
// disappears when this tab closes, and is not visible in other tabs)
sessionStorage.setItem("draftProfile", JSON.stringify(updatedProfile));

// Read and parse the tab-scoped draft safely (guarding against null)
const rawDraft = sessionStorage.getItem("draftProfile");
const parsedDraft = rawDraft ? JSON.parse(rawDraft) : null;
console.log("Saved in sessionStorage:", parsedDraft);

// Get the key name at index 0 in sessionStorage (returns null if empty)
const sessionKey = sessionStorage.key(0);

// Remove just the 'draftProfile' entry from this tab's sessionStorage
sessionStorage.removeItem("draftProfile");

// Clear all sessionStorage keys for this tab only (leaves localStorage intact)
sessionStorage.clear();
```

## How This Works Step by Step

1. **String-only storage (`JSON.stringify` and `JSON.parse`):** If you pass an object directly to `setItem("userProfile", userProfile)`, JavaScript coerces it to `"[object Object]"`. `JSON.stringify()` turns the object and its nested `address` into a valid JSON text string, and `JSON.parse()` rebuilds a fresh object when you read it back.
2. **Guarding against `null`:** `getItem()` returns `null` when a key is missing. Checking `rawSavedProfile ? JSON.parse(rawSavedProfile) : null` prevents unexpected `null` values or runtime errors when reading properties later.
3. **Why `userProfile`, `updatedProfile`, and `savedProfile` don't overwrite each other:**
   - A shallow copy like `{ ...userProfile }` only copies top-level keys, so `address` would still share the same memory reference—changing `address.add1` would mutate `userProfile.address.add1` too.
   - `structuredClone(userProfile)` recursively copies nested objects like `address`, keeping `userProfile` untouched (`"Rahul"`, `"xyz"`).
   - `localStorage` holds a serialized text snapshot taken *before* the clone was edited, so `savedProfile` also stays `"Rahul"` / `"xyz"` until you call `localStorage.setItem("userProfile", JSON.stringify(updatedProfile))`.
4. **Origin isolation and `clear()` scope:** `localStorage.clear()` wipes only `localStorage` for your current origin (for example, `http://localhost:5173`), leaving `sessionStorage` untouched. Likewise, `sessionStorage.clear()` clears only the current tab's session data.

## Why Use This Pattern (Especially in React)

- **Persistence without a backend:** Users keep preferences, saved items, or multi-step form drafts across refreshes without needing a database call on every keystroke.
- **Safe state updates in React:** React detects changes by checking object references. Deep-cloning before updating nested fields (like `address.add1`) prevents accidental in-place mutation bugs before passing the new object to `setState` and saving it to storage.
- **Right lifespan for the job:** Put long-lived preferences (theme, saved profile settings) in `localStorage`, and short-lived single-tab workflow state (checkout steps, temporary form drafts) in `sessionStorage` so two open tabs don't overwrite each other's drafts.
- **Keep it out of the render body:** In a React component, run reads inside a lazy `useState(() => ...)` initializer and run writes/removals inside `useEffect` or event handlers (`onClick`, `onSubmit`) so `clear()` or `setItem()` doesn't fire on every re-render.
- **Avoid sensitive data:** Do not store passwords, credit card numbers, or private tokens in Web Storage because JavaScript running on the page can read it.
