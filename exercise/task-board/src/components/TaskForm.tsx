"use client";

import type { Task } from "@/types/task";

export default function TaskForm({
  action,
  defaultValue,
}: {
  action: (formData: FormData) => Promise<void>;
  defaultValue?: Task;
}) {
  return (
    <form action={action} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 max-w-lg">
      {defaultValue && (
        <input type="hidden" name="id" value={defaultValue.id} />
      )}
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
        {defaultValue ? "编辑任务" : "新建任务"}
      </h2>
      <div className="mb-4 flex flex-col">
        <label className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-1">
          标题
          <span className="text-red-500 ml-0.5">*</span>
        </label>
        <input
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100 focus:border-blue-500 focus:outline-none shadow-sm"
          name="title"
          defaultValue={defaultValue?.title}
          required
        />
      </div>
      <div className="mb-4 flex flex-col">
        <label className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-1">描述</label>
        <textarea
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100 focus:border-blue-500 focus:outline-none shadow-sm"
          name="description"
          rows={3}
          defaultValue={defaultValue?.description}
        />
      </div>
      <div className="mb-5 flex flex-col">
        <label className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-1">状态</label>
        <select
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100 focus:border-blue-500 focus:outline-none shadow-sm"
          name="status"
          defaultValue={defaultValue?.status ?? "todo"}
        >
          <option value="todo">待办</option>
          <option value="in-progress">进行中</option>
          <option value="done">已完成</option>
        </select>
      </div>
      <button
        className="bg-blue-500 text-white text-sm font-medium rounded-lg px-4 py-2 hover:bg-blue-600 transition-colors shadow-sm"
        type="submit"
      >
        {defaultValue ? "保存修改" : "创建任务"}
      </button>
    </form>
  );
}
