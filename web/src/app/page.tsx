import Link from "next/link";
import { getAllCreators, getSiteStats } from "@/lib/db";
import { CreatorCard, SectionTitle } from "@/components/ui";

export default function Home() {
  const creators = getAllCreators();
  const stats = getSiteStats();

  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="py-16 sm:py-24 text-center">
        <p className="text-sm font-semibold text-amber-600 mb-3">
          プロの仕事環境データベース
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
          日本の映像クリエイターの
          <br />
          デスク環境、全部見られる。
        </h1>
        <p className="mt-6 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          現役プロが実際に使っている道具、選んだ理由、乗り換えの履歴。
          YouTubeのデスクツアーでは検索できなかった「プロの環境」を、
          検索・比較できる構造化データにしました。
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/p/video-creator"
            className="rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-5 py-2.5 text-sm font-semibold hover:opacity-85 transition-opacity"
          >
            環境を見る
          </Link>
          <Link
            href="/claim/demo"
            className="rounded-lg border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 text-sm font-semibold hover:border-amber-500 transition-colors"
          >
            自分のページを作る
          </Link>
        </div>
        <dl className="mt-12 grid grid-cols-3 max-w-md mx-auto text-center">
          <div>
            <dt className="text-xs text-zinc-500">クリエイター</dt>
            <dd className="text-2xl font-bold">{stats.creatorCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">道具</dt>
            <dd className="text-2xl font-bold">{stats.productCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-zinc-500">選定理由</dt>
            <dd className="text-2xl font-bold">{stats.reviewCount}</dd>
          </div>
        </dl>
      </section>

      <section className="pb-16">
        <div className="flex items-baseline justify-between mb-6">
          <SectionTitle>最新のセットアップ</SectionTitle>
          <Link
            href="/p/video-creator"
            className="text-sm text-amber-600 hover:underline"
          >
            すべて見る →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {creators.map((c) => (
            <CreatorCard key={c.username} creator={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
