"use client";

import useDebounce from "@/hooks/useDebounce";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    } else {
      params.delete("search");
    }

    router.push(`/board?${params.toString()}`);
  }, [debouncedSearch]);

  return (
    <input
      className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 w-full text-sm bg-white dark:bg-gray-800 dark:text-gray-100 focus:border-blue-500 focus:outline-none shadow-sm"
      placeholder="搜索任务..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
