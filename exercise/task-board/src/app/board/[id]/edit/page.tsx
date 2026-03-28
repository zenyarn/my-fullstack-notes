import { updateTask } from "@/app/actions/task-actions";
import { getTasks } from "@/lib/tasks";
import TaskForm from "@/components/TaskForm";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tasks = await getTasks();

  const task = tasks.find((val) => val.id === id);

  if (!task) return <p>任务不存在</p>;

  return <TaskForm action={updateTask} defaultValue={task} />;
}
