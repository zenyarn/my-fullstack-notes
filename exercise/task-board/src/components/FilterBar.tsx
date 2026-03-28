"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { TaskStatus } from "@/types/task";

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [status, setStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (status !== "") {
      params.set("status", status);
    } else {
      params.delete("status");
    }

    router.push(`/board?${params.toString()}`);
  }, [status]);

  return (
    <select
      className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 dark:text-gray-100 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
      name="status"
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value={""}>全部</option>
      <option value={"todo"}>待办</option>
      <option value={"in-progress"}>进行中</option>
      <option value={"done"}>已完成</option>
    </select>
  );
}
