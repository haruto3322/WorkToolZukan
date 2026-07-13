import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatYen,
  getAllCreators,
  getCategoriesOrdered,
  getCreator,
  getProduct,
  setupTotal,
} from "@/lib/db";
import { AmazonButton, PriceTag } from "@/components/ui";

export function generateStaticParams() {
  return getAllCreators().map((c) => ({ username: c.username }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const creator = getCreator(username);
  if (!creator) return {};
  const total = setupTotal(creator.items);
  return {
    title: `${creator.displayName}(${creator.title} 歴${creator.experienceYears}年)の仕事環境`,
    description: `${creator.displayName}のデスク環境: 道具${creator.items.length}点、総額${formatYen(total)}。すべての道具に本人の選定理由付き。`,
  };
}

export default async function CreatorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const creator = getCreator(username);
  if (!creator) notFound();

  const total = setupTotal(creator.items);
  const categories = getCategoriesOrdered();

  const itemsByCategory = categories
    .map((cat) => ({
      category: cat,
      items: creator.items.filter(
        (item) => getProduct(item.productSlug)?.category === cat.slug
      ),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{creator.displayName}</h1>
            <p className="text-sm text-zinc-500">@{creator.username}</p>
          </div>
          <span className="shrink-0 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-sm font-medium">
            {creator.title} 歴{creator.experienceYears}年
          </span>
        </div>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">{creator.bio}</p>
        <div className="mt-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-5 py-4 flex items-baseline justify-between">
          <span className="text-sm text-zinc-500">
            この環境の総額({creator.items.length}点)
          </span>
          <span className="text-2xl font-bold text-amber-600">
            {formatYen(total)}
          </span>
        </div>
      </header>

      <div className="mt-8 space-y-10">
        {itemsByCategory.map(({ category, items }) => (
          <section key={category.slug}>
            <h2 className="text-sm font-bold text-zinc-500 mb-4">
              {category.name}
            </h2>
            <div className="space-y-4">
              {items.map((item) => {
                const product = getProduct(item.productSlug)!;
                const prev = item.prevProductSlug
                  ? getProduct(item.prevProductSlug)
                  : undefined;
                return (
                  <article
                    key={item.productSlug}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/products/${product.slug}`}
                          className="font-bold hover:text-amber-600"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-zinc-500">
                          {product.brand} ・ {item.since}年から使用
                        </p>
                      </div>
                      <PriceTag product={product} />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {item.reason}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      {prev ? (
                        <p className="text-xs text-zinc-500">
                          乗り換え元:{" "}
                          <Link
                            href={`/products/${prev.slug}`}
                            className="underline hover:text-amber-600"
                          >
                            {prev.name}
                          </Link>
                        </p>
                      ) : (
                        <span />
                      )}
                      <AmazonButton product={product} />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
