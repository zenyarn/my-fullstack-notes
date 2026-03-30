// @ts-nocheck
// 练习：按需重新验证与 unstable_cache
// 场景：一个博客系统的 Server Actions，需要在数据变更后正确地刷新缓存
// 你的任务：实现缓存失效逻辑

"use server";

import { revalidateTag, revalidatePath } from "next/cache";
import { unstable_cache } from "next/cache";
import { db } from "./db"; // 假设的数据库客户端

// ============================================================
// 任务 1：用 unstable_cache 包装数据库查询
// 场景：直接用 Prisma 查数据库，不走 HTTP fetch
// 要求：缓存 1 小时，添加合适的 tags 方便后续失效
// ============================================================

// TODO(human): 用 unstable_cache 包装这个数据库查询

function getPostBySlug(slug: string) {
  return unstable_cache(
    async () => {
      return await db.post.findUnique({
        where: { slug },
        include: { author: true, comments: true },
      });
    },
    ["post", slug],
    { revalidate: 3600, tags: ["posts", `post-${slug}`] },
  )(); // 注意末尾立即调用
}

// const getPostBySlug = unstable_cache(
//   async (slug: string) => {
//     return await db.post.findUnique({
//       where: { slug },
//       include: { author: true, comments: true },
//     });
//   },
//   ["post"],
//   {
//     revalidate: 3600,
//     tags: ["posts", `post-${slug}`],
//   },
// );

// async function getPostBySlug(slug: string) {
//   return await db.post.findUnique({
//     where: { slug },
//     include: { author: true, comments: true },
//   });
// }

// ============================================================
// 任务 2：实现文章更新后的缓存失效
// 场景：编辑器保存文章后调用此 Action
// 要求：确保文章详情页、文章列表页、首页都能看到最新内容
// ============================================================
export async function updatePost(slug: string, formData: FormData) {
  const res = await fetch(`https://api.example.com/posts/${slug}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: formData.get("title"),
      content: formData.get("content"),
    }),
  });

  const post = await res.json();

  // TODO(human): 实现缓存失效逻辑
  // 提示：需要刷新哪些缓存？文章详情、文章列表、首页...
  // 可以使用 revalidateTag 和 revalidatePath

  revalidateTag(`post-${slug}`);
  revalidateTag("posts");
  revalidatePath("/");

  return post;
}

// ============================================================
// 任务 3：实现文章删除后的级联缓存失效
// 场景：删除文章后，需要清理所有相关缓存
// 要求：比更新更彻底——删除的文章不应出现在任何页面
// ============================================================
export async function deletePost(slug: string, categoryId: string) {
  await fetch(`https://api.example.com/posts/${slug}`, {
    method: "DELETE",
  });

  // TODO(human): 实现级联缓存失效
  // 提示：删除比更新涉及更多缓存，想想有哪些页面会展示这篇文章
  // 除了文章本身，还有分类页、首页、作者页...

  revalidateTag(`post-${slug}`);
  revalidateTag("posts");

  revalidateTag(`category-${categoryId}`);

  revalidatePath("/");

  revalidatePath("/blog");

  return { success: true };
}
