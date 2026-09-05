import { useState, useEffect } from "react";
import type { FormEvent, FC } from "react";
import { X } from "lucide-react";
import type { Todo, UpdateTodoInput } from "../types/todo";

interface EditTodoModalProps {
  isOpen: boolean;
  todo: Todo | null;
  onClose: () => void;
  onSave: (id: number, data: UpdateTodoInput) => Promise<void>;
}

export const EditTodoModal: FC<EditTodoModalProps> = ({
  isOpen,
  todo,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setError("");
    }
  }, [todo]);

  if (!isOpen || !todo) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title cannot be empty");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      await onSave(todo.id, { title: title.trim() });
      onClose();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to update task");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit Task</h3>
          <button type="button" className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <input
              type="text"
              className="modal-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLoading}
              autoFocus
            />
            {error && <p className="form-error">{error}</p>}
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="save-btn"
              disabled={isLoading || !title.trim()}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
