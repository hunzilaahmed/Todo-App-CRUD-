import type { FC } from "react";
import type { FilterStatus } from "../types/todo";

interface FilterBarProps {
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const FilterBar: FC<FilterBarProps> = ({
  currentFilter,
  onFilterChange,
  counts,
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        <button
          type="button"
          className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
          onClick={() => onFilterChange("all")}
        >
          All ({counts.all})
        </button>
        <button
          type="button"
          className={`filter-btn ${currentFilter === "active" ? "active" : ""}`}
          onClick={() => onFilterChange("active")}
        >
          Active ({counts.active})
        </button>
        <button
          type="button"
          className={`filter-btn ${currentFilter === "completed" ? "active" : ""}`}
          onClick={() => onFilterChange("completed")}
        >
          Completed ({counts.completed})
        </button>
      </div>
    </div>
  );
};
