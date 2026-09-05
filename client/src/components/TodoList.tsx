import type { FC } from "react";
import type { Todo, FilterStatus } from "../types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  currentFilter: FilterStatus;
  onToggleComplete: (id: number, completed: boolean) => Promise<void>;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => Promise<void>;
}

export const TodoList: FC<TodoListProps> = ({
  todos,
  isLoading,
  currentFilter,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return <div className="loading-state">Loading tasks...</div>;
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-text">
          {currentFilter === "completed"
            ? "No completed tasks yet"
            : currentFilter === "active"
            ? "No active tasks"
            : "No tasks added yet"}
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
