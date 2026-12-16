import raw from "@/data/companies.json";

export interface Operator {
  name: string;
  address: string;
  kobutsu: string | null;
  source: string;
  /** 運営会社表に足す行（設立・代表者など。公式の会社概要で確認できたものだけ） */
  extra?: { label: string; value: string }[] | null;
}

/** 費用まわり（宅配・出張買取の実務項目） */
export interface Hiyou {
  satei?: string | null; // 査定料
  souryou?: string | null; // 送料（宅配・業者宛）
  kit?: string | null; // 梱包キット
  hensou?: string | null; // 返送料（キャンセル時）
  shucchou?: string | null; // 出張料
}

export interface Company {
  slug: string;
  name: string;
  official_url: string;
  affiliateUrl?: string | null;
  /** ASP 発行の計測画像（1×1）。発行コードのまま */
  affiliateImpression?: string | null;
  /** kaitori=買取業者 / platform=一括査定・価格比較サービス */
  kind: "kaitori" | "platform";
  operator: Operator;
  service_type?: string | null;
  target?: string | null;
  methods?: string | null; // 宅配・店頭・出張
  area?: string | null; // 出張対応エリア等
  hiyou: Hiyou;
  satei_days?: string | null;
  nyukin?: string | null;
  cancel?: string | null;
  honnin?: string | null;
  broken?: string | null; // 故障・カビ・ジャンク・付属品なしの扱い
  ihin?: string | null; // 遺品・大量・法人対応
  cooling_off?: string | null; // クーリングオフ（訪問購入）の記載
  features: string[];
  confirmed_date: string;
  /** 公式が告知している年末年始の休業・振込の締切（業者ページの冒頭だけに表示。公式の原文にもとづき確認日付き） */
  holiday?: {
    checked: string;
    heading: string;
    rows: string[][];
    note?: string;
    sources: { label: string; url: string }[];
  } | null;
  note?: string | null;
  /** 以下は業者ページ（/kaitori/<slug>/）の個別上書き。未指定の社は共通テンプレートのまま */
  page_title?: string | null;
  page_h1?: string | null;
  page_description?: string | null;
  /** ページの表示上の更新日（ISO）。指定時のみ h1 下に表示 */
  page_updated?: string | null;
  /** h1 直下に置く検索語への直接の答え（段落の配列） */
  lead_answer?: string[] | null;
  /** カメラ・レンズを出すときの使い方（見出し＋本文） */
  camera_points_title?: string | null;
  camera_points?: { t: string; d: string }[] | null;
  /** 業者ページに足す個別セクション（主要な取引条件の直後に表示）。steps=true なら番号付きの手順として表示。table があれば items の前に表を表示 */
  extra_sections?: { title: string; intro?: string; steps?: boolean; table?: { head: string[]; rows: string[][] }; items: { t: string; d: string }[]; source?: string }[] | null;
  /** 冒頭の要点の下に置く表（任意） */
  lead_table?: { caption?: string; head: string[]; rows: string[][] } | null;
  /** 共通FAQの前に足す個別FAQ */
  extra_faqs?: { q: string; a: string }[] | null;
}

export const companies = raw as unknown as Company[];
export const kaitoriCompanies = companies.filter((c) => c.kind === "kaitori");
export const platformCompanies = companies.filter((c) => c.kind === "platform");

export const NA = "公式では確認できず";

export function fmt(v: string | null | undefined): string {
  return v && v.trim() !== "" ? v : NA;
}

export function isNA(v: string | null | undefined): boolean {
  return !v || v.trim() === "";
}

export function getCompany(slug: string): Company {
  const c = companies.find((x) => x.slug === slug);
  if (!c) throw new Error(`company not found: ${slug}`);
  return c;
}

export function serviceTypeOf(c: Company): string {
  return fmt(c.service_type);
}

/** 査定料・出張料のまとめ表示 */
export function feeSummary(c: Company): string {
  return `査定: ${fmt(c.hiyou.satei)} ／ 出張: ${fmt(c.hiyou.shucchou)}`;
}

/** 送料・返送料のまとめ表示 */
export function kitSummary(c: Company): string {
  return `送料: ${fmt(c.hiyou.souryou)} ／ 返送料: ${fmt(c.hiyou.hensou)}`;
}

export function ctaFor(c: Company): { href: string; rel: string; pixel: string | null; sponsored: boolean } {
  if (c.affiliateUrl) {
    return { href: c.affiliateUrl, rel: "sponsored nofollow noopener", pixel: c.affiliateImpression ?? null, sponsored: true };
  }
  return { href: c.official_url, rel: "nofollow noopener", pixel: null, sponsored: false };
}

export interface Category {
  slug: string;
  path: string;
  name: string;
  short: string;
  lead: string;
  companySlugs: string[];
}

export const categories: Category[] = [
  {
    slug: "film",
    path: "/film/",
    name: "フィルムカメラの買取",
    short: "フィルムカメラ",
    lead: "一眼レフ・レンジファインダー・二眼レフ・中判などのフィルムカメラは、動作未確認でも価値判断の対象になります。見分け方と対応業者の条件を、公式サイトでの一次確認にもとづき整理しています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara"],
  },
  {
    slug: "old-lens",
    path: "/old-lens/",
    name: "オールドレンズの買取",
    short: "オールドレンズ",
    lead: "オールドレンズは、マウント・焦点距離・明るさによって評価が分かれます。カビ・くもりの申告方法と、レンズ単体を受け付ける業者の条件をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya"],
  },
  {
    slug: "digital",
    path: "/digital/",
    name: "デジタル一眼・ミラーレスの買取",
    short: "デジタル",
    lead: "現行機・型落ち機は相場の動きが速いカテゴリです。シャッター回数・付属品・データ削除など売る前の準備と、宅配買取の条件を整理しています。",
    companySlugs: ["camera-kaitoriyasan", "arrows", "uriel", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "broken",
    path: "/broken/",
    name: "壊れた・ジャンク・カビありを売る",
    short: "壊れた・ジャンク",
    lead: "動かないカメラ、カビやくもりのあるレンズも、部品取りや修理前提で査定対象になる場合があります。査定額が0円となることを避けるための申告方法と、故障品の受付を公式に明記している業者を整理しています。",
    companySlugs: ["camera-kaitoriyasan", "uriel", "daikokuya", "camera-takakuureru"],
  },
];

export function getCategory(slug: string): Category {
  const c = categories.find((x) => x.slug === slug);
  if (!c) throw new Error(`category not found: ${slug}`);
  return c;
}

export function categoriesOf(company: Company): Category[] {
  return categories.filter((cat) => cat.companySlugs.includes(company.slug));
}

/** 業者詳細ページ用FAQ（データからのみ生成・創作なし） */
export function companyFaq(c: Company): { q: string; a: string }[] {
  const naAnswer = (item: string) =>
    `${item}については、公式サイトでは確認できませんでした（${c.confirmed_date}時点の当サイト調査）。申込前に${c.name}へ直接ご確認ください。`;
  return [
    {
      q: `${c.name}の査定料・出張料はかかりますか？`,
      a: isNA(c.hiyou.satei)
        ? naAnswer("査定料")
        : `公式サイトの記載では、査定料は「${c.hiyou.satei}」、出張料は「${fmt(c.hiyou.shucchou)}」です（${c.confirmed_date}確認）。`,
    },
    {
      q: `${c.name}の入金はいつですか？`,
      a: isNA(c.nyukin)
        ? naAnswer("入金タイミング")
        : `公式サイトの記載では「${c.nyukin}」とされています（${c.confirmed_date}確認）。`,
    },
    {
      q: `${c.name}は査定額に納得できなかったらキャンセルできますか？返送料は？`,
      a: isNA(c.cancel)
        ? naAnswer("キャンセル規定・返送料")
        : `公式サイトの記載では「${c.cancel}」、返送料は「${fmt(c.hiyou.hensou)}」とされています（${c.confirmed_date}確認）。実際の条件は、必ず申込時の規約にてご確認ください。`,
    },
    {
      q: `${c.name}は壊れたカメラやカビのあるレンズも買い取りますか？`,
      a: isNA(c.broken)
        ? naAnswer("故障品・ジャンク品の取り扱い")
        : `公式サイトの記載では「${c.broken}」とされています（${c.confirmed_date}確認）。状態は、申込時に正確にご申告ください。`,
    },
  ];
}

/**
 * メーカー別ハブ（/maker/<slug>/）。
 * 既存のカテゴリ（film / old-lens / digital / broken）とは別配列で管理し、
 * categories 配列には混ぜない（既存ページの導線を変えないため）。
 * companySlugs は全メーカー共通。data/companies.json にメーカー別の
 * 買取対応データは存在しないため、メーカーによって掲載社を出し分けない。
 * 収録対象は kind: "kaitori"（買取直販）かつ target にカメラ本体または
 * レンズの買取記載がある社（確認日時点で10社すべてが該当）。
 * kind: "platform" は既存カテゴリと同様に companySlugs には含めず、
 * CategoryHub 側の一括査定セクションで別枠表示する。
 */
export const makers: Category[] = [
  {
    slug: "canon",
    path: "/maker/canon/",
    name: "キヤノンのカメラ買取",
    short: "キヤノン",
    lead: "FDマウントのフィルム機から、EF・RFマウントのデジタル機までを対象に、世代とマウントの見分け方と、売る前に確認する項目を整理しています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "nikon",
    path: "/maker/nikon/",
    name: "ニコンのカメラ買取",
    short: "ニコン",
    lead: "長く続いたFマウントと、ミラーレスのZマウントを対象に、レンズの世代表記（Ai・AF-S・G・E）の読み方と、売る前の確認項目をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "sony",
    path: "/maker/sony/",
    name: "ソニーのカメラ買取",
    short: "ソニー",
    lead: "Eマウントのミラーレスと、ミノルタ由来のAマウントを対象に、世代交代が速いデジタル機を売る前に確認する項目を整理しています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "fujifilm",
    path: "/maker/fujifilm/",
    name: "富士フイルムのカメラ買取",
    short: "富士フイルム",
    lead: "XマウントのミラーレスとGFXシリーズ、中判フィルム機を対象に、レンズ一体型機の扱いを含めた確認項目をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "olympus",
    path: "/maker/olympus/",
    name: "オリンパス（OM SYSTEM）のカメラ買取",
    short: "オリンパス",
    lead: "OM-D・PENのミラーレス、フォーサーズのEシリーズ、Tough、フィルムのOMシリーズを対象に、OM SYSTEMへの移行と同じ名前の機種の見分け方、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "leica",
    path: "/maker/leica/",
    name: "ライカのカメラ買取",
    short: "ライカ",
    lead: "M型（デジタル・フィルム）、Q、SL、CLなどのボディを中心に、型番（Typ・品番）の控え方と、各社が公開している買取実績・上限価格の読み方をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "pentax",
    path: "/maker/pentax/",
    name: "ペンタックスのカメラ買取",
    short: "ペンタックス",
    lead: "KマウントのデジタルとQ、中判の645・67、スポットマチックなどのフィルム機までを対象に、系統の見分け方と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "ricoh",
    path: "/maker/ricoh/",
    name: "リコーのカメラ買取",
    short: "リコー",
    lead: "GRシリーズ、THETA、WG、Caplio・GXなどの旧型デジタル機、GR1・GR21などのフィルム機を対象に、世代・限定版の見分け方と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "sigma",
    path: "/maker/sigma/",
    name: "シグマの買取",
    short: "シグマ",
    lead: "各社のマウントに合わせた交換レンズと、fp・dp Quattro・sd Quattro・Merrill などのカメラ本体を対象に、表記の見分け方と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "konica",
    path: "/maker/konica/",
    name: "コニカのカメラ買取",
    short: "コニカ",
    lead: "HEXAR RF・HEXAR・BIG mini・C35・現場監督・ARマウント一眼レフを対象に、機種の区分と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "mamiya",
    path: "/maker/mamiya/",
    name: "マミヤのカメラ買取",
    short: "マミヤ",
    lead: "RB67・RZ67・645・Mamiya 6／7・二眼レフCシリーズなどの中判カメラを対象に、系統の見分け方と付属品の書き出し方、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "hasselblad",
    path: "/maker/hasselblad/",
    name: "ハッセルブラッドのカメラ買取",
    short: "ハッセルブラッド",
    lead: "Vシステム（500C/M・503CW）、Xシステム（X2D・X1D・907X）、Hシステム、SWCを対象に、4点の組み合わせと製造番号の控え方、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "contax",
    path: "/maker/contax/",
    name: "コンタックスのカメラ買取",
    short: "コンタックス",
    lead: "T2・T3・TVS、G1・G2、C/Yマウントの一眼レフ、645、N を対象に、系統の区分と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "yashica",
    path: "/maker/yashica/",
    name: "ヤシカのカメラ買取",
    short: "ヤシカ",
    lead: "二眼レフ、エレクトロ35、T3・T4・T5、FX・FR を対象に、機種の区分と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "minolta",
    path: "/maker/minolta/",
    name: "ミノルタのカメラ買取",
    short: "ミノルタ",
    lead: "TC-1、CLE、αシリーズ、X-700、Aマウントのレンズを対象に、機種の区分と、各社が公開している金額をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "camera-takakuureru"],
  },
  {
    slug: "schneider",
    path: "/maker/schneider/",
    name: "シュナイダーのレンズ買取",
    short: "シュナイダー",
    lead: "アポジンマー・スーパーアンギュロン・テレクセナーなどの大判レンズと、Phase One 用の LS レンズを対象に、レンズの区分と、公式に載っている買取実績・参考買取価格をまとめています。",
    companySlugs: ["camera-takakuureru"],
  },
];

export function getMaker(slug: string): Category {
  const m = makers.find((x) => x.slug === slug);
  if (!m) throw new Error(`maker not found: ${slug}`);
  return m;
}

/**
 * マウント別ハブ（/mount/<slug>/）。
 * makers と同じ扱いで、categories 配列には混ぜない。
 * data/companies.json にマウント別の買取対応データは存在しないため、
 * マウントによって掲載社を出し分けない（companySlugs は全マウント共通）。
 * 収録対象は makers と同じ基準（kind: "kaitori" かつ target にカメラ本体
 * またはレンズの買取記載がある社）。platform は含めない。
 */
export const mounts: Category[] = [
  {
    slug: "m42",
    path: "/mount/m42/",
    name: "M42マウントのレンズ買取",
    short: "M42マウント",
    lead: "M42は、ねじ込み式のスクリューマウントです。バヨネットとの見分け方、絞りピンの確認、マウントアダプターの利用状況、売却時に伝える項目を整理しています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "leica-m",
    path: "/mount/leica-m/",
    name: "ライカMマウントのレンズ買取",
    short: "ライカMマウント",
    lead: "ライカMマウントは、距離計連動のバヨネット規格です。Lマウント（スクリュー）との関係、連動カムの確認、付属品の探し方をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "micro-four-thirds",
    path: "/mount/micro-four-thirds/",
    name: "マイクロフォーサーズのレンズ買取",
    short: "マイクロフォーサーズ",
    lead: "マイクロフォーサーズは、複数社が共有するミラーレス用の規格です。フォーサーズとの違い、電子接点まわりの確認、マウントアダプターで他社レンズを使うボディとしての特性を整理しています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
  {
    slug: "f-mount",
    path: "/mount/f-mount/",
    name: "ニコンFマウントのレンズ買取",
    short: "ニコンFマウント",
    lead: "ニコンFマウントは、長期間使われた一眼レフ用のバヨネット規格です。連動方式が機械式から電子式へ変わった規格の特徴と、売却時に伝える項目をまとめています。",
    companySlugs: ["uriel", "camera-kaitoriyasan", "arrows", "kitamura", "fujiya", "naniwa", "daikokuya", "janpara", "rakuuru", "camera-takakuureru"],
  },
];

export function getMount(slug: string): Category {
  const m = mounts.find((x) => x.slug === slug);
  if (!m) throw new Error(`mount not found: ${slug}`);
  return m;
}

/** "2026-09-05" -> "2026年9月5日" */
export function formatChecked(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日`;
}

/**
 * 掲載社の confirmed_date は社ごとに異なるため、集約ページでは
 * 実在する確認日をすべて列挙する（単一日付を掲げると不正確になるため）。
 */
export function checkedLabelAll(): string {
  const dates = [...new Set(companies.map((c) => c.confirmed_date))].sort();
  return dates.map(formatChecked).join("および");
}
