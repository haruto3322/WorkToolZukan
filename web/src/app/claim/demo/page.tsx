"use client";

import { useState } from "react";
import Link from "next/link";

// 「Claim your profile」承認フローのプロトタイプ。
// 本番では: DM営業直前に運営がYouTube概要欄からオンデマンドで下書きを生成し、
// クリエイター本人に限定URLを送る。本人はこの画面で確認・修正・承認するだけ。

interface DraftItem {
  name: string;
  brand: string;
  category: string;
  price: number;
  included: boolean;
  reason: string;
}

const initialDraft: DraftItem[] = [
  { name: "MacBook Pro 16インチ M3 Max", brand: "Apple", category: "PC", price: 498800, included: true, reason: "" },
  { name: "Dell U2723QE 27インチ 4K", brand: "Dell", category: "モニター", price: 68000, included: true, reason: "" },
  { name: "MX Master 3S", brand: "ロジクール", category: "マウス", price: 16940, included: true, reason: "" },
  { name: "HHKB Professional HYBRID Type-S", brand: "PFU", category: "キーボード", price: 36850, included: true, reason: "" },
  { name: "Samsung T7 Shield 2TB", brand: "Samsung", category: "ストレージ", price: 24980, included: true, reason: "" },
  { name: "FlexiSpot E7 電動昇降デスク", brand: "FlexiSpot", category: "デスク", price: 57200, included: true, reason: "" },
];

export default function ClaimDemoPage() {
  const [step, setStep] = useState<"review" | "survey" | "done">("review");
  const [items, setItems] = useState(initialDraft);
  const [prevMouse, setPrevMouse] = useState("");

  const included = items.filter((i) => i.included);
  const total = included.reduce((s, i) => s + i.price, 0);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 px-4 py-3 text-sm text-amber-800 dark:text-amber-200 mb-8">
        これは承認フローのプロトタイプ(デモ)です。実際の下書きはあなたのYouTube動画の概要欄から自動生成されます。
      </div>

      {step === "review" && (
        <>
          <h1 className="text-2xl font-bold">
            あなたのセットアップページ、もう出来ています
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
            デスクツアー動画の概要欄から機材リストの下書きを作成しました。
            内容を確認して、間違っているものはチェックを外してください。
            承認すると <span className="font-mono">/@あなたのID</span>{" "}
            で公開され、SNSプロフィールに貼れるページになります。
          </p>

          <div className="mt-6 space-y-3">
            {items.map((item, idx) => (
              <label
                key={item.name}
                className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                  item.included
                    ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20"
                    : "border-zinc-200 dark:border-zinc-800 opacity-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.included}
                  onChange={() =>
                    setItems((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, included: !p.included } : p
                      )
                    )
                  }
                  className="mt-1 accent-amber-500"
                />
                <span className="flex-1">
                  <span className="block font-semibold text-sm">
                    {item.name}
                  </span>
                  <span className="block text-xs text-zinc-500">
                    {item.brand} ・ {item.category} ・ ¥
                    {item.price.toLocaleString()}
                  </span>
                </span>
              </label>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-5 py-4 flex items-baseline justify-between">
            <span className="text-sm text-zinc-500">
              あなたの環境の総額({included.length}点)
            </span>
            <span className="text-xl font-bold text-amber-600">
              ¥{total.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => setStep("survey")}
            className="mt-6 w-full rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-3 font-semibold hover:opacity-85 transition-opacity"
          >
            この内容で進める
          </button>
        </>
      )}

      {step === "survey" && (
        <>
          <h1 className="text-2xl font-bold">最後に1問だけ</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400 text-sm">
            MX Master 3S の<strong>前</strong>は、何のマウスを使っていましたか?
          </p>
          <div className="mt-6 space-y-2">
            {["Magic Mouse", "G304 LIGHTSPEED", "その他", "覚えていない"].map(
              (opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-3 rounded-xl border p-4 cursor-pointer text-sm ${
                    prevMouse === opt
                      ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20"
                      : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <input
                    type="radio"
                    name="prev-mouse"
                    checked={prevMouse === opt}
                    onChange={() => setPrevMouse(opt)}
                    className="accent-amber-500"
                  />
                  {opt}
                </label>
              )
            )}
          </div>
          <button
            onClick={() => setStep("done")}
            disabled={!prevMouse}
            className="mt-6 w-full rounded-lg bg-amber-500 text-white py-3 font-semibold hover:bg-amber-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            承認して公開する
          </button>
        </>
      )}

      {step === "done" && (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🎉</p>
          <h1 className="text-2xl font-bold">公開されました(デモ)</h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm">
            本番では、ここであなたの{" "}
            <span className="font-mono">/@username</span>{" "}
            ページが生成され、Xでシェアできる画像も自動で作られます。
          </p>
          <Link
            href="/u/haru_edits"
            className="mt-8 inline-block rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-6 py-3 text-sm font-semibold hover:opacity-85"
          >
            完成イメージを見る(サンプル)
          </Link>
        </div>
      )}
    </div>
  );
}
