import BoardColumn from "@/components/BoardColumn";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { getTasks } from "@/lib/tasks";
import type { Task, TaskStatus } from "@/types/task";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: TaskStatus | "" }>;
}) {
  const { search, status } = await searchParams;
  const tasks: Task[] = await getTasks();

  const filteredTasks = search
    ? tasks.filter(
        (task) =>
          task.title.includes(search) || task.description.includes(search),
      )
    : tasks;

  const finalTasks = status
    ? filteredTasks.filter((task) => task.status === status)
    : filteredTasks;

  return (
    <div>
      <div className="mb-6 flex gap-3 items-center">
        <SearchBar />
        <FilterBar />
      </div>
      <div className="flex gap-5">
        <BoardColumn
          title="待办"
          status="todo"
          tasks={finalTasks.filter((task) => task.status === "todo")}
        />
        <BoardColumn
          title="进行中"
          status="in-progress"
          tasks={finalTasks.filter((task) => task.status === "in-progress")}
        />
        <BoardColumn
          title="已完成"
          status="done"
          tasks={finalTasks.filter((task) => task.status === "done")}
        />
      </div>
    </div>
  );
}
