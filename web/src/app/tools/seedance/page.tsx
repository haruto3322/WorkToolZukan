"use client";

import { useMemo, useState } from "react";
import { SectionTitle } from "@/components/ui";

// Sigmaweave Seedance 2.0 の料金表 + 概算計算ツール。
// 生成コスト(クレジット)はユーザー提供の実測値。
//   720p : 4秒 = 102cr / 15秒 = 381cr
//   1080p: 4秒 = 229.5cr / 15秒 = 857.3cr
// 任意秒数は上記2点の線形補間で概算する(4秒・15秒では実測値と一致)。

type ResId = "720p" | "1080p";

const ANCHORS: Record<ResId, { label: string; s4: number; s15: number }> = {
  "720p": { label: "720p", s4: 102, s15: 381 },
  "1080p": { label: "1080p", s4: 229.5, s15: 857.3 },
};

// res・秒数からクレジットを概算(2点の線形補間)。
function creditsFor(res: ResId, sec: number): number {
  const a = ANCHORS[res];
  const slope = (a.s15 - a.s4) / (15 - 4);
  return Math.max(0, a.s4 + slope * (sec - 4));
}

interface Plan {
  id: string;
  name: string;
  tagline: string;
  price: number; // USD
  perUser: boolean;
  credits: number; // 月間クレジット(perUser の場合は1人あたり)
  topUpCredits: number; // 追加購入1ブロックあたりのクレジット
  topUpPrice: number; // 追加購入1ブロックあたりの価格(USD)
  extras: string[];
}

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "たまにコンテンツを作るクリエイター向け",
    price: 24,
    perUser: false,
    credits: 1500,
    topUpCredits: 1000,
    topUpPrice: 10,
    extras: [
      "全AIモデルにフルアクセス",
      "プロ仕様の編集ツール",
      "ワークフロー共同編集",
      "商用ライセンス",
      "ワークフロー無制限",
      "追加: $10 / 1,000クレジット",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "毎日メディアを生成するプロ向け",
    price: 45,
    perUser: false,
    credits: 4000,
    topUpCredits: 1200,
    topUpPrice: 10,
    extras: [
      "Starterの全機能 +",
      "クレジット3ヶ月繰り越し",
      "追加: $10 / 1,200クレジット(+20%お得)",
    ],
  },
  {
    id: "team",
    name: "Team",
    tagline: "社内・代理店のビジュアルチーム向け",
    price: 60,
    perUser: true,
    credits: 4500,
    // 画像に明記なし。Proの機能を含むため追加購入レートはProと同等と仮定。
    topUpCredits: 1200,
    topUpPrice: 10,
    extras: [
      "Proの全機能 +",
      "請求の一元管理",
      "共有クレジットプール",
      "ワークスペースのファイル共有",
      "メンバー管理・クレジット管理",
    ],
  },
];

const usd = (n: number) =>
  `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const cr = (n: number) =>
  n.toLocaleString("ja-JP", { maximumFractionDigits: 1 });

const REF_DURATIONS = [4, 5, 8, 10, 15];

export default function SeedancePricingPage() {
  const [res, setRes] = useState<ResId>("720p");
  const [seconds, setSeconds] = useState(5);
  const [count, setCount] = useState(30);
  const [planId, setPlanId] = useState("pro");
  const [seats, setSeats] = useState(1);
  const [fx, setFx] = useState(155); // 参考レート ¥/$

  const plan = PLANS.find((p) => p.id === planId)!;

  const result = useMemo(() => {
    const perVideo = creditsFor(res, seconds);
    const totalNeeded = perVideo * count;

    const monthlyCredits = plan.credits * (plan.perUser ? seats : 1);
    const monthlyPrice = plan.price * (plan.perUser ? seats : 1);

    const overage = Math.max(0, totalNeeded - monthlyCredits);
    // 追加クレジットはブロック単位で購入する想定(端数は切り上げ)。
    const topUpBlocks =
      overage > 0 ? Math.ceil(overage / plan.topUpCredits) : 0;
    const topUpCost = topUpBlocks * plan.topUpPrice;
    const topUpCredits = topUpBlocks * plan.topUpCredits;

    const totalCost = monthlyPrice + topUpCost;
    const videosFromPlan =
      perVideo > 0 ? Math.floor(monthlyCredits / perVideo) : 0;
    const costPerVideo = count > 0 ? totalCost / count : 0;

    return {
      perVideo,
      totalNeeded,
      monthlyCredits,
      monthlyPrice,
      overage,
      topUpBlocks,
      topUpCost,
      topUpCredits,
      totalCost,
      videosFromPlan,
      costPerVideo,
      fits: overage === 0,
    };
  }, [res, seconds, count, plan, seats]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-semibold text-amber-600 mb-2">
        Sigmaweave — Seedance 2.0
      </p>
      <h1 className="text-3xl font-bold tracking-tight">
        Seedance 2.0 料金表 &amp; 概算計算
      </h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
        動画生成のクレジット消費量と、月額プラン・追加クレジットを合わせた
        利用料の概算を計算できます。生成コストは実測値(720p・1080pの4秒/15秒)、
        それ以外の秒数は線形補間による概算です。
      </p>

      {/* 1. 生成コスト表 */}
      <section className="mt-10">
        <SectionTitle>1. 生成コスト(1本あたりのクレジット)</SectionTitle>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-zinc-300 dark:border-zinc-700 text-left">
                <th className="py-2 pr-4 font-semibold">長さ</th>
                <th className="py-2 px-4 font-semibold text-right">720p</th>
                <th className="py-2 px-4 font-semibold text-right">1080p</th>
                <th className="py-2 pl-4 font-semibold text-zinc-400">備考</th>
              </tr>
            </thead>
            <tbody>
              {REF_DURATIONS.map((s) => {
                const exact = s === 4 || s === 15;
                return (
                  <tr
                    key={s}
                    className="border-b border-zinc-100 dark:border-zinc-800"
                  >
                    <td className="py-2 pr-4">{s}秒</td>
                    <td className="py-2 px-4 text-right tabular-nums">
                      {cr(creditsFor("720p", s))} cr
                    </td>
                    <td className="py-2 px-4 text-right tabular-nums">
                      {cr(creditsFor("1080p", s))} cr
                    </td>
                    <td className="py-2 pl-4 text-xs text-zinc-400">
                      {exact ? "実測値" : "概算(線形補間)"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-zinc-500">
          1秒あたり概算: 720p ≈ 25.4 cr / 1080p ≈ 57.1 cr。
        </p>
      </section>

      {/* 2. 月額プラン表 */}
      <section className="mt-12">
        <SectionTitle>2. 月額プラン</SectionTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {PLANS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlanId(p.id)}
              className={`text-left rounded-xl border p-5 transition-colors ${
                planId === p.id
                  ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20"
                  : "border-zinc-200 dark:border-zinc-800 hover:border-amber-500"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-bold">{p.name}</span>
                {planId === p.id && (
                  <span className="text-xs font-semibold text-amber-600">
                    選択中
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-zinc-500 min-h-[2.5rem]">
                {p.tagline}
              </p>
              <p className="mt-2">
                <span className="text-2xl font-bold">{usd(p.price)}</span>
                <span className="text-xs text-zinc-500">
                  {" "}
                  / {p.perUser ? "ユーザー・月" : "月"}
                </span>
              </p>
              <p className="mt-1 text-sm font-medium text-amber-600">
                {cr(p.credits)} クレジット
                {p.perUser ? " / ユーザー" : ""}
              </p>
              <ul className="mt-3 space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                {p.extras.map((e) => (
                  <li key={e}>・{e}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-zinc-500">
          ※ Teamの追加クレジットレートは画像に明記がないため、Pro同等($10 /
          1,200cr)と仮定しています。
        </p>
      </section>

      {/* 3. 概算計算 */}
      <section className="mt-12">
        <SectionTitle>3. 利用料の概算</SectionTitle>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {/* 入力 */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                解像度
              </label>
              <div className="flex gap-2">
                {(Object.keys(ANCHORS) as ResId[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRes(r)}
                    className={`flex-1 rounded-lg border py-2 text-sm font-medium transition-colors ${
                      res === r
                        ? "border-amber-500 bg-amber-50/50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300"
                        : "border-zinc-200 dark:border-zinc-800"
                    }`}
                  >
                    {ANCHORS[r].label}
                  </button>
                ))}
              </div>
            </div>

            <NumberField
              label="1本の長さ(秒)"
              value={seconds}
              min={1}
              onChange={setSeconds}
            />
            <NumberField
              label="生成する本数(月)"
              value={count}
              min={0}
              onChange={setCount}
            />

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                プラン
              </label>
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm"
              >
                {PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {usd(p.price)}
                    {p.perUser ? " /ユーザー" : ""} / {cr(p.credits)}cr
                  </option>
                ))}
              </select>
            </div>

            {plan.perUser && (
              <NumberField
                label="ユーザー数(Team)"
                value={seats}
                min={1}
                onChange={setSeats}
              />
            )}

            <NumberField
              label="参考レート(¥ / $)"
              value={fx}
              min={1}
              onChange={setFx}
            />
          </div>

          {/* 結果 */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5">
            <ResultRow
              label="1本あたり"
              value={`${cr(result.perVideo)} cr`}
            />
            <ResultRow
              label={`必要クレジット(${count}本)`}
              value={`${cr(result.totalNeeded)} cr`}
            />
            <ResultRow
              label="プラン月間クレジット"
              value={`${cr(result.monthlyCredits)} cr`}
            />
            <div className="my-3 border-t border-zinc-100 dark:border-zinc-800" />

            {result.fits ? (
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                プラン内クレジットで収まります(残り{" "}
                {cr(result.monthlyCredits - result.totalNeeded)} cr)。
              </div>
            ) : (
              <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
                {cr(result.overage)} cr 不足 → 追加購入{" "}
                {result.topUpBlocks} ブロック({cr(result.topUpCredits)} cr /{" "}
                {usd(result.topUpCost)})
              </div>
            )}

            <div className="my-3 border-t border-zinc-100 dark:border-zinc-800" />
            <ResultRow
              label="月額プラン料金"
              value={usd(result.monthlyPrice)}
            />
            <ResultRow
              label="追加クレジット料金"
              value={usd(result.topUpCost)}
            />
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-sm text-zinc-500">月額合計(概算)</span>
              <span className="text-right">
                <span className="block text-2xl font-bold text-amber-600">
                  {usd(result.totalCost)}
                </span>
                <span className="block text-xs text-zinc-500">
                  ≈ ¥{Math.round(result.totalCost * fx).toLocaleString("ja-JP")}
                </span>
              </span>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-zinc-500">
              <div className="flex justify-between">
                <span>1本あたりの実質コスト</span>
                <span>
                  {usd(result.costPerVideo)} ≈ ¥
                  {Math.round(result.costPerVideo * fx).toLocaleString("ja-JP")}
                </span>
              </div>
              <div className="flex justify-between">
                <span>プラン内クレジットだけで作れる本数</span>
                <span>{result.videosFromPlan} 本</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
          ※ 追加クレジットはブロック単位(端数切り上げ)で計算しています。
          円換算は参考レートによる目安です。実際の価格・レートは公式をご確認ください。
        </p>
      </section>
    </div>
  );
}

function NumberField({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-zinc-500 mb-1.5">
        {label}
      </label>
      <input
        type="number"
        min={min}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value);
          onChange(Number.isFinite(n) ? Math.max(min, n) : min);
        }}
        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm tabular-nums"
      />
    </div>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between py-1">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="text-sm font-medium tabular-nums">{value}</span>
    </div>
  );
}
