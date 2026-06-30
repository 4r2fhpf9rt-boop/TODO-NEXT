"use client";

import { useState } from "react";

type Props = { onAdd: (text: string) => void };

export default function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 p-4 border-b border-gray-100">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="할 일을 입력하세요..."
        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-400 text-gray-700 placeholder-gray-400"
      />
      <button
        type="submit"
        className="px-5 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 active:bg-blue-700 transition-colors disabled:opacity-40"
        disabled={!value.trim()}
      >
        추가
      </button>
    </form>
  );
}
