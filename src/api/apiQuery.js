const BASE_URL = "https://dummyjson.com/todos";

// Fetch todos (GET)
export const fetchTodos = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const data = await response.json();
  console.log("data", data);

  return data;
};

// Add todo (POST)
export const addTodo = async (todo) => {
  const res = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!res.ok) throw new Error("Failed to add todo");

  return res.json();
};

// Update todo (PUT)
export const updateTodo = async ({ id, completed }) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });

  if (!res.ok) throw new Error("Failed to update todo");

  return res.json();
};

// Delete todo (DELETE)
export const deleteTodo = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete todo");
  return id;
};