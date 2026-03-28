"use server";

import { getTasks, saveTasks } from "@/lib/tasks";
import { TaskStatus } from "@/types/task";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as TaskStatus;

  const task = {
    id: Date.now().toString(),
    title: title,
    description: description,
    status: status,
    createdAt: new Date().toISOString().split("T")[0],
  };

  const tasks = await getTasks();
  tasks.push(task);
  await saveTasks(tasks);

  revalidatePath("/board");
  redirect("/board");
}

export async function updateTask(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const status = formData.get("status") as TaskStatus;

  const tasks = await getTasks();

  const updatedTasks = tasks.map((val) =>
    val.id === id ? (val = { ...val, title, description, status }) : val,
  );

  await saveTasks(updatedTasks);

  revalidatePath("/board");
  redirect("/board");
}

export async function deleteTask(formData: FormData) {
  const id = formData.get("id") as string;
  const tasks = await getTasks();

  const deletedTasks = tasks.filter((val) => val.id !== id);
  await saveTasks(deletedTasks);

  revalidatePath("/board");
  redirect("/board");
}
