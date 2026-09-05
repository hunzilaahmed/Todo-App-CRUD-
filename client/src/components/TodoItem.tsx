import { useState } from "react";
import type { FC } from "react";
import { Check, Pencil, Trash2 } from "lucide-react";
import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number, completed: boolean) => Promise<void>;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => Promise<void>;
}

export const TodoItem: FC<TodoItemProps> = ({
  todo,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = async () => {
    if (isUpdating) return;
    setIsUpdating(true);
    try {
      await onToggleComplete(todo.id, !todo.completed);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onDelete(todo.id);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <button
        type="button"
        className={`checkbox ${todo.completed ? "checked" : ""}`}
        onClick={handleToggle}
        disabled={isUpdating}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <span className="todo-title" onClick={handleToggle}>
        {todo.title}
      </span>

      <div className="todo-actions">
        <button
          type="button"
          className="action-btn edit"
          onClick={() => onEdit(todo)}
          title="Edit"
        >
          <Pencil size={15} />
        </button>
        <button
          type="button"
          className="action-btn delete"
          onClick={handleDelete}
          disabled={isDeleting}
          title="Delete"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
};
