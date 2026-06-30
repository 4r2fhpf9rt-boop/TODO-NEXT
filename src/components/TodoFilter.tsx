"use client";

import { Filter } from "./TodoApp";

type Props = {
  filter: Filter;
  onFilter: (f: Filter) => void;
  activeCount: number;
  hasCompleted: boolean;
  onClearCompleted: () => void;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "미완료" },
  { value: "completed", label: "완료" },
];

export default function TodoFilter({
  filter,
  onFilter,
  activeCount,
  hasCompleted,
  onClearCompleted,
}: Props) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 text-xs text-gray-500">
      <span>{activeCount}개 남음</span>

      <div className="flex gap-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilter(f.value)}
            className={`px-3 py-1 rounded-md transition-colors ${
              filter === f.value
                ? "bg-blue-100 text-blue-600 font-medium"
                : "hover:bg-gray-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className="hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        완료 삭제
      </button>
    </div>
  );
}
