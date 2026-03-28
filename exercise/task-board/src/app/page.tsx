import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TaskBoard</h1>
      <p className="text-gray-500 dark:text-gray-400 mt-3">简洁的任务看板，管理你的待办事项</p>
      <Link
        className="inline-block mt-6 bg-blue-500 text-white text-sm font-medium rounded-lg px-5 py-2.5 hover:bg-blue-600 transition-colors shadow-sm"
        href="/board"
      >
        进入看板
      </Link>
    </div>
  );
}
