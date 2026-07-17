# 仕事道具図鑑(WorkToolZukan)

**日本の映像クリエイターのデスク環境、全部見られる。**

現役プロが実際に使っている道具・選定理由・乗り換え履歴を構造化した
「プロの仕事環境データベース」。

## ドキュメント

| ファイル | 内容 |
|---|---|
| [PROJECT_STATUS.md](./PROJECT_STATUS.md) | **進捗の唯一の情報源**(タスクボード・KPI実績) |
| [docs/GOALS.md](./docs/GOALS.md) | 目標設計・フェーズ別マイルストーン・撤退基準 |
| [docs/STRATEGY.md](./docs/STRATEGY.md) | 戦略の確定事項と意思決定ログ |
| [docs/OWNER_TASKS.md](./docs/OWNER_TASKS.md) | 創業者がやること(毎朝の通知の元ネタ) |
| [docs/VIDEO_AD_CAREER_ROADMAP.md](./docs/VIDEO_AD_CAREER_ROADMAP.md) | 地元企業向け映像広告クリエイター(一気通貫)のキャリアロードマップ |

## 開発

```bash
cd web
npm install
npm run dev   # http://localhost:3000
```

現在はプレビュー版としてシードデータ(`web/src/data/seed.ts`、架空のクリエイター6人)で動作します。
Supabase移行時は `supabase/migrations/0001_init.sql` を適用し、`web/src/lib/db.ts` の実装を差し替えます。

## 主要ページ

- `/` — トップ(統計+最新セットアップ)
- `/p/video-creator` — 職業ページ(カテゴリ別使用率ランキング)
- `/u/[username]` — セットアップページ(総額・選定理由・乗り換え元)
- `/products/[slug]` — 商品ページ(逆引き: 使っているプロ・乗り換えデータ)
- `/claim/demo` — Claim承認フローのプロトタイプ

## 環境変数

| 変数 | 用途 |
|---|---|
| `NEXT_PUBLIC_AMAZON_TAG` | Amazonアソシエイトタグ(未設定時はプレースホルダー) |
