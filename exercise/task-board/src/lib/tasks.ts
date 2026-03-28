import { readFile, writeFile } from "fs/promises";
import path from "path";

import type { Task } from "@/types/task";

const DATA_PATH = path.join(process.cwd(), "src/data/tasks.json");

export const getTasks = async (): Promise<Task[]> => {
  const content = await readFile(DATA_PATH, "utf-8");
  const tasks = JSON.parse(content);

  return tasks;
};

export const saveTasks = async (tasks: Task[]) => {
  await writeFile(DATA_PATH, JSON.stringify(tasks, null, 2), "utf-8");
};
