import TaskForm from "@/components/TaskForm";
import { createTask } from "@/app/actions/task-actions";

export default function Page() {
  return <TaskForm action={createTask} />;
}
