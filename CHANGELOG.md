# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Saved locations state management

- **Did:** Chose the state approach for the saved locations collection and its per-item fetch lifecycle.
- **Options considered:** `useState` with direct updates or `useReducer` with named actions; compare how each represents related collection and status transitions. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose `useReducer`; the student connected it to Flux architecture, where actions such as “load,” “success,” and “error” drive state changes.
- **Concepts explained:** `useState` stores a value and updates it; `useReducer` centralizes updates in response to actions; `useEffect` synchronizes with external systems such as network requests.
- **TODO:** Decide what logic belongs in a custom hook versus a component, and define the behavior-focused test strategy.
