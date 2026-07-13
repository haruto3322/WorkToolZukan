import Link from "next/link";
import type { Creator, Product } from "@/lib/types";
import { amazonUrl, formatYen, setupTotal } from "@/lib/db";

export function AmazonButton({ product }: { product: Product }) {
  return (
    <a
      href={amazonUrl(product)}
      target="_blank"
      rel="nofollow sponsored noopener"
      className="inline-flex items-center gap-1 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 transition-colors"
    >
      Amazonで見る
    </a>
  );
}

export function PriceTag({ product }: { product: Product }) {
  return (
    <span className="text-sm text-zinc-500">
      {formatYen(product.price)}
      {product.subscription && (
        <span className="text-xs text-zinc-400">/月</span>
      )}
    </span>
  );
}

export function CreatorCard({ creator }: { creator: Creator }) {
  const total = setupTotal(creator.items);
  return (
    <Link
      href={`/u/${creator.username}`}
      className="block rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 hover:border-amber-500 dark:hover:border-amber-500 transition-colors"
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="font-bold">{creator.displayName}</p>
          <p className="text-xs text-zinc-500">@{creator.username}</p>
        </div>
        <span className="shrink-0 rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-medium">
          {creator.title} 歴{creator.experienceYears}年
        </span>
      </div>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
        {creator.bio}
      </p>
      <p className="mt-3 text-sm">
        <span className="text-zinc-500">道具 {creator.items.length}点 / 総額 </span>
        <span className="font-bold text-amber-600">{formatYen(total)}</span>
      </p>
    </Link>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold tracking-tight">{children}</h2>;
}
