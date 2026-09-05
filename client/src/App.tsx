import { useState, useEffect, useMemo } from "react";
import type { Todo, CreateTodoInput, UpdateTodoInput, FilterStatus } from "./types/todo";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "./services/api";
import { Header } from "./components/Header";
import { TodoForm } from "./components/TodoForm";
import { FilterBar } from "./components/FilterBar";
import { TodoList } from "./components/TodoList";
import { EditTodoModal } from "./components/EditTodoModal";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentFilter, setCurrentFilter] = useState<FilterStatus>("all");
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const loadTodos = async () => {
    try {
      setIsLoading(true);
      const data = await fetchTodos();
      setTodos(data);
    } catch (err: unknown) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAddTodo = async (data: CreateTodoInput) => {
    setIsSubmitting(true);
    try {
      const newTodo = await createTodo(data);
      setTodos((prev) => [newTodo, ...prev]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleComplete = async (id: number, completed: boolean) => {
    try {
      setTodos((prev) =>
        prev.map((item) => (item.id === id ? { ...item, completed } : item))
      );
      const updated = await updateTodo(id, { completed });
      setTodos((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    } catch (err: unknown) {
      console.error(err);
      loadTodos();
    }
  };

  const handleOpenEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (id: number, data: UpdateTodoInput) => {
    const updated = await updateTodo(id, data);
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? updated : item))
    );
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((item) => item.id !== id));
    } catch (err: unknown) {
      console.error(err);
    }
  };

  const counts = useMemo(() => {
    const all = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = all - completed;
    return { all, active, completed };
  }, [todos]);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (currentFilter === "active") return !todo.completed;
      if (currentFilter === "completed") return todo.completed;
      return true;
    });
  }, [todos, currentFilter]);

  return (
    <div className="app-wrapper">
      <div className="app-card">
        <Header
          totalCount={counts.all}
          completedCount={counts.completed}
        />

        <TodoForm
          onAddTodo={handleAddTodo}
          isLoading={isSubmitting}
        />

        <FilterBar
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
          counts={counts}
        />

        <TodoList
          todos={filteredTodos}
          isLoading={isLoading}
          currentFilter={currentFilter}
          onToggleComplete={handleToggleComplete}
          onEdit={handleOpenEdit}
          onDelete={handleDeleteTodo}
        />
      </div>

      <EditTodoModal
        isOpen={isEditModalOpen}
        todo={editingTodo}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingTodo(null);
        }}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
