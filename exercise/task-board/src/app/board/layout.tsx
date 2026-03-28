import Link from "next/link";

export default function BoardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-full">
      <aside className="w-56 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-5 flex flex-col gap-1">
        <h2 className="text-gray-400 dark:text-gray-500 font-bold text-xs mb-3 uppercase tracking-wide">导航</h2>
        <Link className="text-gray-600 dark:text-gray-300 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors" href={"/board"}>全部任务</Link>
        <Link className="text-gray-600 dark:text-gray-300 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors" href={"/board/new"}>新建任务</Link>
      </aside>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
