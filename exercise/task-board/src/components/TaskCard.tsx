import type { Task } from "@/types/task";
import Link from "next/link";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <Link href={`/board/${task.id}`}>
      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 border border-gray-100 dark:border-gray-600 hover:shadow hover:border-gray-300 dark:hover:border-gray-500 transition-all cursor-pointer">
        <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-100">{task.title}</h2>
        {task.description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{task.description}</p>
        )}
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{task.createdAt}</p>
      </div>
    </Link>
  );
}
