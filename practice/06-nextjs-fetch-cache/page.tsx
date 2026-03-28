// @ts-nocheck
// 练习：Next.js 16 fetch 缓存策略
// 场景：一个电商产品页面，需要从 API 获取不同类型的数据
// 你的任务：为每个 fetch 请求选择正确的缓存策略

import { revalidateTag } from "next/cache";

// ============================================================
// 场景 1：产品基本信息（名称、描述、图片）
// 特点：内容由运营人员更新，大约每天更新一次
// ============================================================
async function getProduct(id: string) {
  const res = await fetch(`https://api.example.com/products/${id}`, {
    // TODO(human): 选择合适的缓存策略
    // 提示：考虑 cache 和 next.revalidate 的组合
    cache: "force-cache",
    next: { revalidate: 86400 },
  });
  return res.json();
}

// ============================================================
// 场景 2：产品实时库存
// 特点：库存随时变化，用户需要看到准确的库存数量
// ============================================================
async function getStock(productId: string) {
  const res = await fetch(
    `https://api.example.com/products/${productId}/stock`,
    {
      // TODO(human): 选择合适的缓存策略
      cache: "no-store",
    },
  );
  return res.json();
}

// ============================================================
// 场景 3：产品评论列表
// 特点：用户提交新评论后，需要能及时看到更新
// ============================================================
async function getReviews(productId: string) {
  const res = await fetch(
    `https://api.example.com/products/${productId}/reviews`,
    {
      // TODO(human): 选择合适的缓存策略
      // 提示：考虑使用 tags，因为用户提交评论后需要刷新
      cache: "force-cache",
      next: {
        tags: ["comments"],
        revalidate: 300,
      },
    },
  );
  return res.json();
}

// ============================================================
// 场景 4：网站全局配置（导航栏、Footer 内容）
// 特点：几乎不变，只有网站改版时才更新
// ============================================================
async function getSiteConfig() {
  const res = await fetch("https://api.example.com/site-config", {
    // TODO(human): 选择合适的缓存策略
    cache: "force-cache",
  });
  return res.json();
}

// ============================================================
// 页面组件 —— 不需要修改
// ============================================================
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, stock, reviews, siteConfig] = await Promise.all([
    getProduct(id),
    getStock(id),
    getReviews(id),
    getSiteConfig(),
  ]);

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>库存: {stock.quantity}</p>
      <section>
        <h2>用户评价 ({reviews.length})</h2>
        {reviews.map((r: any) => (
          <div key={r.id}>{r.content}</div>
        ))}
      </section>
    </div>
  );
}
