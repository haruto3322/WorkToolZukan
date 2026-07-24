import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "仕事道具図鑑 | プロの仕事環境データベース",
    template: "%s | 仕事道具図鑑",
  },
  description:
    "日本の映像クリエイターのデスク環境、全部見られる。現役プロが実際に使っている道具・選んだ理由・乗り換え履歴を構造化したデータベース。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-4">
            <Link href="/" className="font-bold text-lg tracking-tight">
              仕事道具<span className="text-amber-600">図鑑</span>
            </Link>
            <nav className="flex items-center gap-5 text-sm text-zinc-600 dark:text-zinc-400">
              <Link
                href="/p/video-creator"
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                映像クリエイター
              </Link>
              <Link
                href="/tools/seedance"
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Seedance料金計算
              </Link>
              <Link
                href="/claim/demo"
                className="hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                自分のページを作る
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-16">
          <div className="mx-auto max-w-5xl px-4 py-6 text-xs text-zinc-500 space-y-1">
            <p>
              当サイトはAmazonアソシエイト・プログラムの参加者です(準備中)。
              価格は参考価格であり、最新の価格は各販売ページをご確認ください。
            </p>
            <p>
              現在はプレビュー版です。掲載中のクリエイターはすべて架空のサンプルデータです。
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
