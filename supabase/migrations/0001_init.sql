-- 仕事道具図鑑 初期スキーマ
-- 現在のMVPはシードデータ(web/src/data/seed.ts)で動作しており、
-- Supabaseプロジェクト作成後にこのマイグレーションを適用して
-- web/src/lib/db.ts の実装を差し替える。

create table professions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  catchcopy text,
  created_at timestamptz not null default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  sort_order int not null default 0
);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  brand text,
  category_id uuid not null references categories(id),
  -- 参考価格(円)。サブスクリプションは月額
  price int,
  is_subscription boolean not null default false,
  asin text,               -- Amazon ASIN(確定後に設定)
  amazon_keyword text,     -- ASIN未確定時の検索リンク用
  created_at timestamptz not null default now()
);

create table creators (
  id uuid primary key default gen_random_uuid(),
  -- Supabase Authユーザー。Claim承認前のドラフトはnull
  auth_user_id uuid unique references auth.users(id),
  username text unique not null,
  display_name text not null,
  profession_id uuid not null references professions(id),
  title text not null,               -- 肩書き(動画編集者・カラリスト等)
  experience_years int,
  bio text,
  youtube_channel_url text,
  -- draft: 運営がオンデマンド生成した未承認の下書き(非公開)
  -- published: 本人が承認して公開済み
  status text not null default 'draft' check (status in ('draft', 'published')),
  claimed_at timestamptz,
  created_at timestamptz not null default now()
);

create table setup_items (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references creators(id) on delete cascade,
  product_id uuid not null references products(id),
  reason text,                        -- 本人の言葉での選定理由
  since_year int,                     -- 使い始めた年
  prev_product_id uuid references products(id),  -- 乗り換え元(キラーデータ)
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (creator_id, product_id)
);

-- Claim承認フロー: DM営業用の限定URLトークン
create table claim_tokens (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references creators(id) on delete cascade,
  token text unique not null,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_setup_items_product on setup_items(product_id);
create index idx_setup_items_prev_product on setup_items(prev_product_id);
create index idx_creators_profession on creators(profession_id);
create index idx_creators_status on creators(status);

-- RLS: 公開データは誰でも読める。書き込みは本人のみ。
alter table professions enable row level security;
alter table categories enable row level security;
alter table products enable row level security;
alter table creators enable row level security;
alter table setup_items enable row level security;
alter table claim_tokens enable row level security;

create policy "public read professions" on professions for select using (true);
create policy "public read categories" on categories for select using (true);
create policy "public read products" on products for select using (true);

-- 未承認ドラフトは本人(と管理API=service role)以外に見せない
create policy "read published creators" on creators
  for select using (status = 'published' or auth_user_id = auth.uid());

create policy "read published setup items" on setup_items
  for select using (
    exists (
      select 1 from creators c
      where c.id = setup_items.creator_id
        and (c.status = 'published' or c.auth_user_id = auth.uid())
    )
  );

create policy "creators update own row" on creators
  for update using (auth_user_id = auth.uid());

create policy "creators manage own items" on setup_items
  for all using (
    exists (
      select 1 from creators c
      where c.id = setup_items.creator_id and c.auth_user_id = auth.uid()
    )
  );

-- claim_tokensはservice roleのみ(ポリシーなし=クライアントからは不可視)
