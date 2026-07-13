import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getCategory,
  getProduct,
  getProductUserCountsByTitle,
  getProductUsers,
  getSwitchDestinations,
  getSwitchSources,
} from "@/lib/db";
import { AmazonButton, PriceTag, SectionTitle } from "@/components/ui";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const users = getProductUsers(slug);
  return {
    title: `${product.name}を使っているプロ${users.length}人と選定理由`,
    description: `${product.brand} ${product.name}を実際に仕事で使っている映像クリエイターの一覧、選定理由、乗り換え元データ。`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const users = getProductUsers(slug);
  const titleCounts = getProductUserCountsByTitle(slug);
  const sources = getSwitchSources(slug);
  const destinations = getSwitchDestinations(slug);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-10">
      <header className="pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <p className="text-xs text-zinc-500">
          {category?.name} / {product.brand}
        </p>
        <div className="mt-1 flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <PriceTag product={product} />
        </div>
        <div className="mt-4 flex items-center gap-4">
          <AmazonButton product={product} />
          <span className="text-xs text-zinc-500">
            ※参考価格。最新価格は販売ページで確認してください
          </span>
        </div>
      </header>

      <section>
        <SectionTitle>この道具を使っているプロ</SectionTitle>
        {titleCounts.length > 0 ? (
          <>
            <div className="mt-4 flex flex-wrap gap-2">
              {titleCounts.map(({ title, count }) => (
                <span
                  key={title}
                  className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-sm"
                >
                  {title} <span className="font-bold">{count}人</span>
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-4">
              {users.map(({ creator, item }) => (
                <article
                  key={creator.username}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      href={`/u/${creator.username}`}
                      className="font-bold hover:text-amber-600"
                    >
                      {creator.displayName}
                    </Link>
                    <span className="text-xs text-zinc-500">
                      {creator.title} 歴{creator.experienceYears}年 ・{" "}
                      {item.since}年から使用
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {item.reason}
                  </p>
                </article>
              ))}
            </div>
          </>
        ) : (
          <p className="mt-4 text-sm text-zinc-500">
            現在この道具を使っているクリエイターのデータはまだありません。
          </p>
        )}
      </section>

      {(sources.length > 0 || destinations.length > 0) && (
        <section>
          <SectionTitle>乗り換えデータ</SectionTitle>
          <p className="mt-1 text-sm text-zinc-500">
            「何からこれに替えたか」「これから何に替えたか」——
            レビューサイトには載っていない、現場の買い替えの流れです。
          </p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            {sources.length > 0 && (
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
                <h3 className="text-sm font-bold text-zinc-500 mb-3">
                  この道具への乗り換え元
                </h3>
                <ul className="space-y-2">
                  {sources.map(({ from, count }) => (
                    <li
                      key={from.slug}
                      className="flex items-center justify-between text-sm"
                    >
                      <Link
                        href={`/products/${from.slug}`}
                        className="hover:text-amber-600 truncate"
                      >
                        {from.name}
                      </Link>
                      <span className="text-zinc-500 shrink-0">
                        から {count}人
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {destinations.length > 0 && (
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
                <h3 className="text-sm font-bold text-zinc-500 mb-3">
                  この道具からの乗り換え先
                </h3>
                <ul className="space-y-2">
                  {destinations.map(({ to, count }) => (
                    <li
                      key={to.slug}
                      className="flex items-center justify-between text-sm"
                    >
                      <Link
                        href={`/products/${to.slug}`}
                        className="hover:text-amber-600 truncate"
                      >
                        {to.name}
                      </Link>
                      <span className="text-zinc-500 shrink-0">
                        へ {count}人
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
