import DeleteButton from "@/components/DeleteButton";
import { getTasks } from "@/lib/tasks";
import type { Task } from "@/types/task";
import Link from "next/link";

const statusMap = {
  todo: { label: "待办", color: "bg-blue-100 text-blue-700" },
  "in-progress": { label: "进行中", color: "bg-amber-100 text-amber-700" },
  done: { label: "已完成", color: "bg-green-100 text-green-700" },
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-lg">
      <h1 className="text-xl font-bold text-gray-900">{task.title}</h1>
      <p className="text-gray-600 mt-3">{task.description || "暂无描述"}</p>
      <div className="flex items-center gap-3 mt-4">
        <span className={`${color} text-xs font-medium px-2 py-1 rounded-full`}>
          {label}
        </span>
        <span className="text-xs text-gray-400">{task.createdAt}</span>
      </div>
      <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
        <Link
          className="text-sm px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
          href={"/board"}
        >
          返回看板
        </Link>
        <Link
          className="text-sm px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
          href={`/board/${id}/edit`}
        >
          编辑
        </Link>
        <DeleteButton id={task.id} />
      </div>
    </div>
  );
}
