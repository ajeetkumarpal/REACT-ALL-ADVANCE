/*
# React Reusable Components Notes

## 1. Reusable Component kya hota hai?

Reusable component ek aisa component hota hai jise hum multiple jagah use kar sakte hain bina code repeat kiye.

// Example: Button, Card, Input, Modal

---

## 2. Why use Reusable Components?

* Code repeat nahi hota
* Maintenance easy hoti hai
* UI consistent rehta hai
* Development fast hota hai

---

## 3. Example: Reusable Button Component

```jsx
// Button.jsx

const Button = ({ title, className = "" }) => {
  return (
    <button
      className={`px-4 py-2 bg-blue-500 text-white rounded ${className}`}
    >
      {title}
    </button>
  );
};

export default Button;
```

// Comment:
// title = button ka text
// className = extra styling add karne ke liye

---

## 4. Usage Example

```jsx
// App.jsx

<Button title="Submit" />
<Button title="Cancel" className="bg-red-500" />
<Button title="Save" className="bg-green-500" />
```

// Comment:
// Har button same component use kar raha hai
// Bas props change ho rahe hain

---

## 5. Example: Reusable Card Component

```jsx
const Card = ({ children, className = "" }) => {
  return (
    <div className={`p-4 shadow-md rounded-lg bg-white ${className}`}>
      {children}
    </div>
  );
};

export default Card;
```

// Comment:
// children = andar ka content (text, image, etc.)

---

## 6. Usage of Card

```jsx
<Card>
  <h1>Hello</h1>
  <p>This is reusable card</p>
</Card>
```

---

## 7. Key Concept Summary

// Reusable component = 1 baar likho, multiple baar use karo
// Props = data pass karne ka tarika
// Children = nested content pass karne ka way

---

## 8. Best Practice

// Always use props for dynamic data
// Avoid hardcoding values
// Keep components small and clean

*/