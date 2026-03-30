// @ts-nocheck
// 练习：Next.js 16 Cookie 操作
// 场景：一个网站需要处理用户认证、主题偏好和购物车
// 你的任务：为每个场景配置正确的 Cookie 选项

"use server";

import { cookies } from "next/headers";

// ============================================================
// 任务 1：用户登录 — 设置 auth-token Cookie
// 场景：用户登录成功后，需要安全地存储 JWT token
// 要求：配置完整的安全选项，有效期 7 天
// ============================================================

export async function login(token: string) {
  const cookieStore = await cookies();

  // TODO(human): 配置 auth-token 的 Cookie 选项
  // 提示：这是敏感数据，需要完整的安全三件套 + 合理的过期时间和路径
  cookieStore.set("auth-token", token, {
    // 在这里填写选项
    httpOnly: true,
    // secure: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
}

// ============================================================
// 任务 2：主题偏好 — 客户端可读的 Cookie
// 场景：用户切换深色/浅色主题，客户端组件需要读取这个值
// 要求：想想哪些安全选项该开，哪些不该开
// ============================================================

export async function setTheme(theme: "light" | "dark") {
  const cookieStore = await cookies();

  cookieStore.set("theme", theme, {
    maxAge: 60 * 60 * 24 * 365, // 1 年
    path: "/",
    // 问题：httpOnly 应该设为 true 还是 false？为什么？
    // 你的回答（写在注释里）：
    httpOnly: false,
    // theme主题需要客户端组件实时提取，设置为true久读不到了
  });
}

// ============================================================
// 任务 3：购物车数据超过 4KB — 该怎么办？
// 场景：用户购物车商品越来越多，JSON 序列化后超过 4KB
// 要求：改造为 session 模式，Cookie 只存 ID
// ============================================================

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export async function saveCart(items: CartItem[]) {
  const cookieStore = await cookies();

  // ❌ 当前方案：直接把购物车数据存 Cookie（数据量大时会失败）
  // cookieStore.set("cart", JSON.stringify(items), { maxAge: 60 * 60 * 24 * 30 });

  // TODO(human): 改造为 session 模式
  // 1. 生成一个 session ID（用 crypto.randomUUID()）
  // 2. 假设用 saveToDatabase(sessionId, items) 存储真实数据
  // 3. Cookie 中只存 session ID，并配置合理的安全选项
  const sessionId = crypto.randomUUID();
  await saveToDatabase(sessionId, items);
  cookieStore.set("session-id", sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
}

// 假设的数据库存储函数
async function saveToDatabase(sessionId: string, data: any) {
  // 实际项目中会用 Redis 或数据库
  console.log(`Saved session ${sessionId}:`, data);
}
