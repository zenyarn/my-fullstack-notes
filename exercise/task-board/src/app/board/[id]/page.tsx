import DeleteButton from "@/components/DeleteButton";
import { getTasks } from "@/lib/tasks";
import type { Task } from "@/types/task";
import Link from "next/link";

const statusMap = {
  todo: { label: "待办", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
  "in-progress": { label: "进行中", color: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" },
  done: { label: "已完成", color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const tasks: Task[] = await getTasks();
  const task: Task | undefined = tasks.find((task) => task.id === id);

  if (task === undefined)
    return <p className="text-gray-500 text-center py-10">任务不存在</p>;

  const { label, color } = statusMap[task.status];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 max-w-lg">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">{task.title}</h1>
      <p className="text-gray-600 dark:text-gray-300 mt-3">{task.description || "暂无描述"}</p>
      <div className="flex items-center gap-3 mt-4">
        <span className={`${color} text-xs font-medium px-2 py-1 rounded-full`}>
          {label}
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-500">{task.createdAt}</span>
      </div>
      <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
        <Link
          className="text-sm px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          href={"/board"}
        >
          返回看板
        </Link>
        <Link
          className="text-sm px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors"
          href={`/board/${id}/edit`}
        >
          编辑
        </Link>
        <DeleteButton id={task.id} />
      </div>
    </div>
  );
}
