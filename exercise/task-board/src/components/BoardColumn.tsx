import type { Task, TaskStatus } from "@/types/task";
import TaskCard from "./TaskCard";

const headerColors: Record<TaskStatus, string> = {
  todo: "bg-blue-500",
  "in-progress": "bg-amber-500",
  done: "bg-green-500",
};

export default function BoardColumn({
  title,
  status,
  tasks,
}: {
  title: string;
  status: TaskStatus;
  tasks: Task[];
}) {
  return (
    <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div
        className={`${headerColors[status]} text-white text-sm font-bold px-4 py-2 rounded-t-xl`}
      >
        {title}
        <span className="ml-2 text-white/70">{tasks.length}</span>
      </div>
      <div className="p-3 flex flex-col">
        {tasks.length !== 0 ? (
          <ul className="space-y-2 list-none">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 dark:text-gray-500 text-center text-sm py-6">
            暂无任务，去创建一个吧
          </p>
        )}
      </div>
    </div>
  );
}
