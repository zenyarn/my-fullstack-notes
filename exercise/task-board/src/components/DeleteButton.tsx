"use client";

import { deleteTask } from "@/app/actions/task-actions";

export default function DeleteButton({ id }: { id: string }) {
  return (
    <form
      action={deleteTask}
      onSubmit={(e) => {
        if (!confirm("确定要删除吗？")) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        className="text-sm px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-800 transition-colors"
        type="submit"
      >
        删除
      </button>
    </form>
  );
}
