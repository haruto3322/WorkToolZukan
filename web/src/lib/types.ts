export type CategorySlug =
  | "pc"
  | "monitor"
  | "mouse"
  | "keyboard"
  | "storage"
  | "audio"
  | "chair"
  | "desk"
  | "camera"
  | "light"
  | "controller"
  | "software";

export interface Category {
  slug: CategorySlug;
  name: string;
  order: number;
}

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  /** 参考価格(税込・円)。サブスクは月額 */
  price: number;
  subscription?: boolean;
  /** Amazon検索リンク生成用キーワード。ASIN確定後は置き換える */
  amazonKeyword: string;
}

export interface SetupItem {
  productSlug: string;
  /** 本人の言葉での選定理由 */
  reason: string;
  /** 使い始めた年 */
  since: number;
  /** 乗り換え元の商品slug(あれば) */
  prevProductSlug?: string;
}

export interface Creator {
  username: string;
  displayName: string;
  /** 職業(初期は映像クリエイターのみ) */
  professionSlug: string;
  /** 肩書き(動画編集者・カラリスト等) */
  title: string;
  experienceYears: number;
  bio: string;
  items: SetupItem[];
}

export interface Profession {
  slug: string;
  name: string;
  catchcopy: string;
}
