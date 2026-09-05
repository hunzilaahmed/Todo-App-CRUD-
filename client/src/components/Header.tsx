import type { FC } from "react";
import { CheckCircle2 } from "lucide-react";

interface HeaderProps {
  totalCount: number;
  completedCount: number;
}

export const Header: FC<HeaderProps> = ({ totalCount, completedCount }) => {
  return (
    <header className="app-header">
      <div className="header-info">
        <h1 className="brand-title">Todo App</h1>
        <p className="brand-subtitle">
          {totalCount === 0
            ? "No tasks yet"
            : `${completedCount} of ${totalCount} completed`}
        </p>
      </div>
      {totalCount > 0 && completedCount === totalCount && (
        <div className="all-done-badge">
          <CheckCircle2 size={16} />
          <span>All caught up!</span>
        </div>
      )}
    </header>
  );
};
