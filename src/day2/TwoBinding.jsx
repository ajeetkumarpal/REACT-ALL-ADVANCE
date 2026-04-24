/*
📌 Definition

Two-way binding ka matlab hai:
👉 Input field (UI) aur React state ek dusre ke saath synced hote hain.

Matlab:
UI change → State update
State change → UI update


🔥 Example (React)
const [name, setName] = useState("");

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>


⚙️ Working
1. State → UI
value={name}
State ki value input field me show hoti hai

2. UI → State
onChange={(e) => setName(e.target.value)}
User jo type karta hai → state update hoti hai
*/