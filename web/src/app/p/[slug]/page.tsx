import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCreators,
  getAllProfessions,
  getCategoriesOrdered,
  getCategoryRanking,
  getProfession,
} from "@/lib/db";
import { CreatorCard, SectionTitle } from "@/components/ui";

export function generateStaticParams() {
  return getAllProfessions().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profession = getProfession(slug);
  if (!profession) return {};
  return {
    title: `${profession.name}の仕事道具`,
    description: `${profession.name}が実際に使っている道具のランキングとデスク環境の一覧。`,
  };
}

export default async function ProfessionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profession = getProfession(slug);
  if (!profession) notFound();

  const creators = getAllCreators().filter(
    (c) => c.professionSlug === profession.slug
  );
  const categories = getCategoriesOrdered();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-12">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">
          {profession.name}の仕事環境
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {profession.catchcopy}
        </p>
      </header>

      <section>
        <SectionTitle>セットアップ一覧</SectionTitle>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {creators.map((c) => (
            <CreatorCard key={c.username} creator={c} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>カテゴリ別 使用率ランキング</SectionTitle>
        <p className="mt-1 text-sm text-zinc-500">
          {profession.name}
          {creators.length}人のセットアップから自動集計しています。
        </p>
        <div className="mt-6 grid sm:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const ranking = getCategoryRanking(cat.slug);
            if (ranking.length === 0) return null;
            return (
              <div
                key={cat.slug}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5"
              >
                <h3 className="font-bold text-sm text-zinc-500 mb-3">
                  {cat.name}
                </h3>
                <ol className="space-y-2">
                  {ranking.slice(0, 3).map(({ product, count }, i) => (
                    <li key={product.slug} className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 shrink-0 rounded-full text-xs font-bold flex items-center justify-center ${
                          i === 0
                            ? "bg-amber-500 text-white"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="flex-1 text-sm hover:text-amber-600 truncate"
                      >
                        {product.name}
                      </Link>
                      <span className="text-xs text-zinc-500 shrink-0">
                        {count}人
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
