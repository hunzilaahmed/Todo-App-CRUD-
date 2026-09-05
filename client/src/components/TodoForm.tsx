import { useState } from "react";
import type { FormEvent, FC } from "react";
import { Plus } from "lucide-react";
import type { CreateTodoInput } from "../types/todo";

interface TodoFormProps {
  onAddTodo: (data: CreateTodoInput) => Promise<void>;
  isLoading: boolean;
}

export const TodoForm: FC<TodoFormProps> = ({ onAddTodo, isLoading }) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title");
      return;
    }

    setError("");
    try {
      await onAddTodo({ title: title.trim() });
      setTitle("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to add task");
      }
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="add-btn"
          disabled={isLoading || !title.trim()}
        >
          <Plus size={18} />
          <span>Add</span>
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};
