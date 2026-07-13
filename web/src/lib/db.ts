import { categories, creators, products, professions } from "@/data/seed";
import type { Category, Creator, Product, SetupItem } from "@/lib/types";

// シードデータに対するクエリ層。
// Supabase移行時はこのファイルの関数実装だけを差し替える。

const productMap = new Map(products.map((p) => [p.slug, p]));
const categoryMap = new Map(categories.map((c) => [c.slug, c]));

export function getProfession(slug: string) {
  return professions.find((p) => p.slug === slug);
}

export function getAllProfessions() {
  return professions;
}

export function getCreator(username: string): Creator | undefined {
  return creators.find((c) => c.username === username);
}

export function getAllCreators(): Creator[] {
  return creators;
}

export function getProduct(slug: string): Product | undefined {
  return productMap.get(slug);
}

export function getAllProducts(): Product[] {
  return products;
}

export function getCategory(slug: string): Category | undefined {
  return categoryMap.get(slug as Category["slug"]);
}

export function getCategoriesOrdered(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

/** セットアップ総額(サブスクは月額のため合計から除外) */
export function setupTotal(items: SetupItem[]): number {
  return items.reduce((sum, item) => {
    const p = productMap.get(item.productSlug);
    if (!p || p.subscription) return sum;
    return sum + p.price;
  }, 0);
}

export interface ProductUser {
  creator: Creator;
  item: SetupItem;
}

/** 逆引き: この商品を現在使っているクリエイター */
export function getProductUsers(productSlug: string): ProductUser[] {
  const result: ProductUser[] = [];
  for (const creator of creators) {
    const item = creator.items.find((i) => i.productSlug === productSlug);
    if (item) result.push({ creator, item });
  }
  return result;
}

/** 逆引きの肩書き別集計 */
export function getProductUserCountsByTitle(
  productSlug: string
): { title: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const { creator } of getProductUsers(productSlug)) {
    counts.set(creator.title, (counts.get(creator.title) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([title, count]) => ({ title, count }))
    .sort((a, b) => b.count - a.count);
}

/** この商品への乗り換え元の集計 */
export function getSwitchSources(
  productSlug: string
): { from: Product; count: number }[] {
  const counts = new Map<string, number>();
  for (const creator of creators) {
    for (const item of creator.items) {
      if (item.productSlug === productSlug && item.prevProductSlug) {
        counts.set(
          item.prevProductSlug,
          (counts.get(item.prevProductSlug) ?? 0) + 1
        );
      }
    }
  }
  return [...counts.entries()]
    .flatMap(([slug, count]) => {
      const from = productMap.get(slug);
      return from ? [{ from, count }] : [];
    })
    .sort((a, b) => b.count - a.count);
}

/** この商品から他へ乗り換えた人数(離脱先) */
export function getSwitchDestinations(
  productSlug: string
): { to: Product; count: number }[] {
  const counts = new Map<string, number>();
  for (const creator of creators) {
    for (const item of creator.items) {
      if (item.prevProductSlug === productSlug) {
        counts.set(item.productSlug, (counts.get(item.productSlug) ?? 0) + 1);
      }
    }
  }
  return [...counts.entries()]
    .flatMap(([slug, count]) => {
      const to = productMap.get(slug);
      return to ? [{ to, count }] : [];
    })
    .sort((a, b) => b.count - a.count);
}

/** 職業ページ用: カテゴリごとの使用者数ランキング */
export function getCategoryRanking(
  categorySlug: string
): { product: Product; count: number }[] {
  const counts = new Map<string, number>();
  for (const creator of creators) {
    for (const item of creator.items) {
      const p = productMap.get(item.productSlug);
      if (p?.category === categorySlug) {
        counts.set(p.slug, (counts.get(p.slug) ?? 0) + 1);
      }
    }
  }
  return [...counts.entries()]
    .map(([slug, count]) => ({ product: productMap.get(slug)!, count }))
    .sort((a, b) => b.count - a.count);
}

/** サイト全体の統計 */
export function getSiteStats() {
  const usedProductSlugs = new Set(
    creators.flatMap((c) => c.items.map((i) => i.productSlug))
  );
  return {
    creatorCount: creators.length,
    productCount: usedProductSlugs.size,
    reviewCount: creators.reduce((n, c) => n + c.items.length, 0),
  };
}

/**
 * Amazonリンク。現状はプレースホルダーのタグ付き検索リンク。
 * アソシエイト審査通過後、NEXT_PUBLIC_AMAZON_TAG を実タグに差し替え、
 * 商品ごとにASIN直リンクへ移行する。
 */
export function amazonUrl(product: Product): string {
  const tag = process.env.NEXT_PUBLIC_AMAZON_TAG ?? "REPLACE-22";
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(
    product.amazonKeyword
  )}&tag=${tag}`;
}

export function formatYen(n: number): string {
  return `¥${n.toLocaleString("ja-JP")}`;
}
