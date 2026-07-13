import type { Category, Creator, Product, Profession } from "@/lib/types";

// ─────────────────────────────────────────────
// プレビュー用シードデータ。
// 掲載クリエイターはすべて架空の人物です。
// 本番はSupabase(supabase/migrations参照)に移行する。
// ─────────────────────────────────────────────

export const professions: Profession[] = [
  {
    slug: "video-creator",
    name: "映像クリエイター",
    catchcopy: "日本の映像クリエイターのデスク環境、全部見られる。",
  },
];

export const categories: Category[] = [
  { slug: "pc", name: "PC", order: 1 },
  { slug: "monitor", name: "モニター", order: 2 },
  { slug: "mouse", name: "マウス", order: 3 },
  { slug: "keyboard", name: "キーボード", order: 4 },
  { slug: "controller", name: "左手デバイス", order: 5 },
  { slug: "storage", name: "ストレージ", order: 6 },
  { slug: "audio", name: "オーディオ", order: 7 },
  { slug: "camera", name: "カメラ", order: 8 },
  { slug: "light", name: "照明", order: 9 },
  { slug: "chair", name: "チェア", order: 10 },
  { slug: "desk", name: "デスク", order: 11 },
  { slug: "software", name: "ソフトウェア", order: 12 },
];

export const products: Product[] = [
  // PC
  {
    slug: "macbook-pro-16-m3-max",
    name: "MacBook Pro 16インチ M3 Max",
    brand: "Apple",
    category: "pc",
    price: 498800,
    amazonKeyword: "MacBook Pro 16 M3 Max",
  },
  {
    slug: "mac-mini-m2-pro",
    name: "Mac mini M2 Pro",
    brand: "Apple",
    category: "pc",
    price: 188800,
    amazonKeyword: "Mac mini M2 Pro",
  },
  // モニター
  {
    slug: "dell-u2723qe",
    name: "Dell U2723QE 27インチ 4K",
    brand: "Dell",
    category: "monitor",
    price: 68000,
    amazonKeyword: "Dell U2723QE",
  },
  {
    slug: "lg-32un650",
    name: "LG 32UN650-W 31.5インチ 4K",
    brand: "LG",
    category: "monitor",
    price: 49800,
    amazonKeyword: "LG 32UN650",
  },
  {
    slug: "benq-pd2705u",
    name: "BenQ PD2705U 27インチ 4K",
    brand: "BenQ",
    category: "monitor",
    price: 59800,
    amazonKeyword: "BenQ PD2705U",
  },
  {
    slug: "dell-p2419h",
    name: "Dell P2419H 23.8インチ FHD",
    brand: "Dell",
    category: "monitor",
    price: 21800,
    amazonKeyword: "Dell P2419H",
  },
  // マウス
  {
    slug: "mx-master-3s",
    name: "MX Master 3S",
    brand: "ロジクール",
    category: "mouse",
    price: 16940,
    amazonKeyword: "ロジクール MX Master 3S",
  },
  {
    slug: "magic-mouse",
    name: "Magic Mouse",
    brand: "Apple",
    category: "mouse",
    price: 13800,
    amazonKeyword: "Apple Magic Mouse",
  },
  {
    slug: "logicool-g304",
    name: "G304 LIGHTSPEED",
    brand: "ロジクール",
    category: "mouse",
    price: 5480,
    amazonKeyword: "ロジクール G304",
  },
  // キーボード
  {
    slug: "hhkb-hybrid-type-s",
    name: "HHKB Professional HYBRID Type-S",
    brand: "PFU",
    category: "keyboard",
    price: 36850,
    amazonKeyword: "HHKB Professional HYBRID Type-S",
  },
  {
    slug: "mx-keys-s",
    name: "MX Keys S",
    brand: "ロジクール",
    category: "keyboard",
    price: 17820,
    amazonKeyword: "ロジクール MX Keys S",
  },
  {
    slug: "keychron-k2",
    name: "Keychron K2",
    brand: "Keychron",
    category: "keyboard",
    price: 12800,
    amazonKeyword: "Keychron K2",
  },
  // 左手デバイス
  {
    slug: "tourbox-elite",
    name: "TourBox Elite",
    brand: "TourBox",
    category: "controller",
    price: 39980,
    amazonKeyword: "TourBox Elite",
  },
  {
    slug: "loupedeck-ct",
    name: "Loupedeck CT",
    brand: "Loupedeck",
    category: "controller",
    price: 79800,
    amazonKeyword: "Loupedeck CT",
  },
  // ストレージ
  {
    slug: "samsung-t7-shield-2tb",
    name: "Samsung T7 Shield 2TB",
    brand: "Samsung",
    category: "storage",
    price: 24980,
    amazonKeyword: "Samsung T7 Shield 2TB",
  },
  {
    slug: "sandisk-extreme-pro-2tb",
    name: "SanDisk Extreme PRO 2TB",
    brand: "SanDisk",
    category: "storage",
    price: 29800,
    amazonKeyword: "SanDisk Extreme PRO ポータブルSSD 2TB",
  },
  // オーディオ
  {
    slug: "mdr-cd900st",
    name: "MDR-CD900ST",
    brand: "SONY",
    category: "audio",
    price: 18700,
    amazonKeyword: "SONY MDR-CD900ST",
  },
  {
    slug: "airpods-pro-2",
    name: "AirPods Pro(第2世代)",
    brand: "Apple",
    category: "audio",
    price: 39800,
    amazonKeyword: "AirPods Pro 第2世代",
  },
  // カメラ
  {
    slug: "sony-fx3",
    name: "FX3",
    brand: "SONY",
    category: "camera",
    price: 546700,
    amazonKeyword: "SONY FX3",
  },
  {
    slug: "sony-a7-iv",
    name: "α7 IV",
    brand: "SONY",
    category: "camera",
    price: 328000,
    amazonKeyword: "SONY α7IV",
  },
  // 照明
  {
    slug: "elgato-key-light",
    name: "Elgato Key Light",
    brand: "Elgato",
    category: "light",
    price: 24980,
    amazonKeyword: "Elgato Key Light",
  },
  // チェア
  {
    slug: "aeron-chair",
    name: "アーロンチェア リマスタード",
    brand: "ハーマンミラー",
    category: "chair",
    price: 241780,
    amazonKeyword: "ハーマンミラー アーロンチェア",
  },
  {
    slug: "cofo-chair-premium",
    name: "COFO Chair Premium",
    brand: "COFO",
    category: "chair",
    price: 87999,
    amazonKeyword: "COFO Chair Premium",
  },
  // デスク
  {
    slug: "flexispot-e7",
    name: "E7 電動昇降デスク",
    brand: "FlexiSpot",
    category: "desk",
    price: 57200,
    amazonKeyword: "FlexiSpot E7",
  },
  // ソフトウェア
  {
    slug: "davinci-resolve-studio",
    name: "DaVinci Resolve Studio",
    brand: "Blackmagic Design",
    category: "software",
    price: 47980,
    amazonKeyword: "DaVinci Resolve Studio",
  },
  {
    slug: "premiere-pro",
    name: "Premiere Pro",
    brand: "Adobe",
    category: "software",
    price: 3280,
    subscription: true,
    amazonKeyword: "Adobe Premiere Pro",
  },
];

export const creators: Creator[] = [
  {
    username: "haru_edits",
    displayName: "佐藤ハル",
    professionSlug: "video-creator",
    title: "動画編集者",
    experienceYears: 6,
    bio: "企業VP・YouTube運用代行の動画編集者。月20本納品。腱鞘炎対策からデスク環境に投資し始めて沼に落ちた。",
    items: [
      {
        productSlug: "macbook-pro-16-m3-max",
        reason: "4K素材のマルチカム編集でプロキシを作らなくて済む。書き出し時間が前のIntel機の1/4になった。",
        since: 2024,
      },
      {
        productSlug: "dell-u2723qe",
        reason: "USB-C一本でMacと接続できてケーブルが減る。色も工場出荷時キャリブレーションで十分正確。",
        since: 2023,
      },
      {
        productSlug: "mx-master-3s",
        reason: "横スクロールホイールがタイムライン移動に最強。静音クリックで深夜作業でも家族に怒られない。",
        since: 2023,
        prevProductSlug: "magic-mouse",
      },
      {
        productSlug: "hhkb-hybrid-type-s",
        reason: "ショートカット多用するのでキーの打鍵感が疲労に直結する。3年使って一切ヘタらない。",
        since: 2022,
        prevProductSlug: "keychron-k2",
      },
      {
        productSlug: "tourbox-elite",
        reason: "カット編集の速度が体感1.5倍。ダイヤルでのジョグ操作は一度覚えると戻れない。",
        since: 2024,
      },
      {
        productSlug: "samsung-t7-shield-2tb",
        reason: "案件ごとに1台運用。落としても壊れない安心感で現場にもそのまま持っていける。",
        since: 2023,
      },
      {
        productSlug: "mdr-cd900st",
        reason: "納品前の音チェック用。味付けがない音なのでクライアント環境での聞こえ方が想像できる。",
        since: 2020,
      },
      {
        productSlug: "flexispot-e7",
        reason: "レンダリング待ちの間に立って作業する。腰痛が明確に減った。",
        since: 2023,
      },
      {
        productSlug: "aeron-chair",
        reason: "1日10時間座る仕事なので椅子だけはケチらないと決めた。12年保証で実は割安。",
        since: 2022,
      },
      {
        productSlug: "davinci-resolve-studio",
        reason: "買い切りでAdobe税から解放された。カラーページの完成度は正直Premiereより上。",
        since: 2023,
        prevProductSlug: "premiere-pro",
      },
    ],
  },
  {
    username: "minato_film",
    displayName: "港ミナト",
    professionSlug: "video-creator",
    title: "映像ディレクター",
    experienceYears: 9,
    bio: "CM・ブランドムービーのディレクター/エディター。撮影から納品まで一人で完結する装備を追求している。",
    items: [
      {
        productSlug: "mac-mini-m2-pro",
        reason: "自宅の編集専用機。この価格でこの編集性能は正直おかしい。浮いた予算をモニターに回せた。",
        since: 2023,
      },
      {
        productSlug: "benq-pd2705u",
        reason: "映像制作向けの色精度でこの価格帯は他にない。HDRプレビューの確認用に十分。",
        since: 2023,
        prevProductSlug: "dell-p2419h",
      },
      {
        productSlug: "mx-master-3s",
        reason: "ディレクションの資料作成と編集の両方で使う。アプリごとのボタン割当が地味に効く。",
        since: 2022,
        prevProductSlug: "logicool-g304",
      },
      {
        productSlug: "mx-keys-s",
        reason: "MacとWindowsの2台切替が1ボタン。打鍵音が静かで収録部屋でも使える。",
        since: 2023,
      },
      {
        productSlug: "sandisk-extreme-pro-2tb",
        reason: "現場でのバックアップ用。書き込みが速いのでバックアップ待ちの時間が短い。",
        since: 2022,
      },
      {
        productSlug: "sony-fx3",
        reason: "ワンマン撮影の主力。ジンバルに載せられる重さでフルサイズ、これ一択だった。",
        since: 2022,
      },
      {
        productSlug: "airpods-pro-2",
        reason: "移動中の仮ミックス確認用。クライアントの大半はイヤホンで見るので、あえてイヤホンでも確認する。",
        since: 2023,
      },
      {
        productSlug: "cofo-chair-premium",
        reason: "アーロンと最後まで迷ったが、前傾チルトとフットレスト付きでこの価格に納得して選んだ。",
        since: 2024,
      },
      {
        productSlug: "premiere-pro",
        reason: "共同編集の案件が多く、業界標準から動けない。チームで使うならこれ以外の選択肢がない。",
        since: 2016,
      },
    ],
  },
  {
    username: "yuki_color",
    displayName: "結城ユキ",
    professionSlug: "video-creator",
    title: "カラリスト",
    experienceYears: 7,
    bio: "MV・ショートフィルム中心のカラリスト。色を触る仕事なので、モニターと部屋の照明には一番こだわっている。",
    items: [
      {
        productSlug: "macbook-pro-16-m3-max",
        reason: "ノードを重ねてもリアルタイム再生が落ちない。出先のグレーディング作業が現実的になった。",
        since: 2024,
      },
      {
        productSlug: "lg-32un650",
        reason: "クライアント確認用のセカンドモニター。一般視聴者が見る「普通の画面」での見え方を常に確認する。",
        since: 2022,
        prevProductSlug: "dell-p2419h",
      },
      {
        productSlug: "loupedeck-ct",
        reason: "カラーホイールを物理ダイヤルで回せる。マウスでのグレーディングにはもう戻れない。",
        since: 2022,
      },
      {
        productSlug: "mx-master-3s",
        reason: "Loupedeckと併用。サムホイールにノードの切り替えを割り当てている。",
        since: 2023,
      },
      {
        productSlug: "mdr-cd900st",
        reason: "グレーディング中も音は流しっぱなしにするので、疲れない定番モニターヘッドホンに落ち着いた。",
        since: 2019,
      },
      {
        productSlug: "davinci-resolve-studio",
        reason: "カラリストなので当然Resolve。Studio版のノイズリダクションだけで元が取れる。",
        since: 2018,
      },
    ],
  },
  {
    username: "ren_motion",
    displayName: "蓮見レン",
    professionSlug: "video-creator",
    title: "モーションデザイナー",
    experienceYears: 4,
    bio: "After Effects中心のモーショングラフィックス制作。ショートカットとデバイス割当を極めて手数を減らすのが趣味。",
    items: [
      {
        productSlug: "mac-mini-m2-pro",
        reason: "AEはシングルコア性能が効くのでM2 Proで十分戦える。静音なのも配信収録で助かる。",
        since: 2023,
      },
      {
        productSlug: "dell-u2723qe",
        reason: "4Kでプレビューとタイムラインを両方置ける作業領域が正義。",
        since: 2023,
      },
      {
        productSlug: "mx-keys-s",
        reason: "薄型でパームレストなしでも手首が痛くならない。バックライトが夜作業で地味に効く。",
        since: 2023,
        prevProductSlug: "keychron-k2",
      },
      {
        productSlug: "tourbox-elite",
        reason: "Loupedeckから乗り換え。AEのタイムライン操作はダイヤル2つで完結する。",
        since: 2023,
        prevProductSlug: "loupedeck-ct",
      },
      {
        productSlug: "airpods-pro-2",
        reason: "カフェ作業が多いのでノイキャン必須。音の正確さより集中力を買っている。",
        since: 2022,
      },
      {
        productSlug: "flexispot-e7",
        reason: "レンダリング中に立つ・座るを切り替える。天板は自分で選んで載せた。",
        since: 2024,
      },
      {
        productSlug: "premiere-pro",
        reason: "AEとのDynamic Link前提なのでAdobe一択。単体プランで契約している。",
        since: 2021,
      },
    ],
  },
  {
    username: "aoi_wedding",
    displayName: "青井アオイ",
    professionSlug: "video-creator",
    title: "ウェディング映像",
    experienceYears: 5,
    bio: "ウェディングの撮って出しエンドロールが主戦場。式場での即日編集に耐える機動力重視の装備。",
    items: [
      {
        productSlug: "sony-a7-iv",
        reason: "写真も動画も1台でこなせる万能機。ウェディングは荷物を減らせることが正義。",
        since: 2022,
      },
      {
        productSlug: "macbook-pro-16-m3-max",
        reason: "式場の控え室で即日編集するので、バッテリーだけで4K編集が完結するのが生命線。",
        since: 2024,
      },
      {
        productSlug: "samsung-t7-shield-2tb",
        reason: "挙式データの一次バックアップ。絶対に失えないデータなので耐衝撃を最優先した。",
        since: 2022,
      },
      {
        productSlug: "mx-master-3s",
        reason: "会場に持ち込んでも荷物にならず、電池が数ヶ月持つ。出先編集の相棒。",
        since: 2024,
        prevProductSlug: "magic-mouse",
      },
      {
        productSlug: "elgato-key-light",
        reason: "前撮りのインタビュー撮影用。アプリから光量を変えられるので一人現場で助かる。",
        since: 2023,
      },
      {
        productSlug: "premiere-pro",
        reason: "テンプレートを大量に資産化しているので移行コストが高すぎる。",
        since: 2020,
      },
    ],
  },
  {
    username: "daichi_vlog",
    displayName: "大地ダイチ",
    professionSlug: "video-creator",
    title: "YouTube編集者",
    experienceYears: 3,
    bio: "登録者数十万規模のチャンネルを複数担当するYouTube専門編集者。テロップ作業を速くする道具に投資している。",
    items: [
      {
        productSlug: "mac-mini-m2-pro",
        reason: "編集者はカメラを持たないのでPCに全予算を集中。コスパで選んだ。",
        since: 2024,
      },
      {
        productSlug: "lg-32un650",
        reason: "31.5インチだとテロップの誤字が物理的に見つけやすい。編集者は大画面が正義。",
        since: 2024,
      },
      {
        productSlug: "mx-master-3s",
        reason: "担当編集者の間で流行っていて乗った。ボタン割当をチームで共有している。",
        since: 2023,
        prevProductSlug: "logicool-g304",
      },
      {
        productSlug: "mx-keys-s",
        reason: "テロップ打ちが仕事の半分なので、打ちやすさ=納期。",
        since: 2023,
      },
      {
        productSlug: "samsung-t7-shield-2tb",
        reason: "チャンネルごとに素材を分けて管理。安くなったら買い足す運用。",
        since: 2023,
      },
      {
        productSlug: "airpods-pro-2",
        reason: "視聴者の8割はスマホ+イヤホンなので、最終チェックは必ずこれでやる。",
        since: 2023,
      },
      {
        productSlug: "premiere-pro",
        reason: "クライアントのプロジェクトファイルがPremiereなので選択権がない。",
        since: 2022,
      },
    ],
  },
];
