import type { Task } from "@/types/task";
import Link from "next/link";

export default function TaskCard({ task }: { task: Task }) {
  return (
    <Link href={`/board/${task.id}`}>
      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 hover:shadow hover:border-gray-300 transition-all cursor-pointer">
        <h2 className="text-sm font-semibold text-gray-800">{task.title}</h2>
        {task.description && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
        )}
        <p className="text-xs text-gray-400 mt-2">{task.createdAt}</p>
      </div>
    </Link>
  );
}
