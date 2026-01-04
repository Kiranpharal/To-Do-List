import { useState } from "react";

function TodoForm({ addTodo, todos }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Task cannot be empty");
      return;
    }

    if (trimmedText.length < 3) {
      setError("Task must be at least 3 characters");
      return;
    }

    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase() === trimmedText.toLowerCase()
    );

    if (isDuplicate) {
      setError("Task already exists");
      return;
    }

    addTodo(trimmedText);
    setText("");
    setError("");
  };

  return (
     <form onSubmit={handleSubmit}>
  <div className="form-row">
    <input
      type="text"
      placeholder="Enter a task..."
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        setError("");
      }}
    />
    <button type="submit">Add</button>
  </div>

  {error && <p className="error">{error}</p>}
</form>
);
}

export default TodoForm;
