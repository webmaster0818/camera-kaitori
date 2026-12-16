import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "二眼レフカメラとは？レンズが2つある理由・一眼レフとの違いとリコーフレックス5機種の仕様【2026年12月16日確認】";
const DESC = "二眼レフカメラは、ファインダー用と撮影用のレンズを上下に並べたカメラです。一眼レフとの違い、上からのぞくファインダーの特徴、使うフィルム、リコーフレックス5機種の発売年・レンズ・質量を、日本カメラ博物館とリコーイメージングの公式ページで確認しました。";
const PATH = "/guide/nigan-reflex/";
const PAGE_DATE = "2026-12-16";
const CHECKED = "2026年12月16日";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: PAGE_DATE,
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {
    "name": "日本カメラ博物館 特別展「いまも変わらぬ魅力 二眼レフカメラ展」",
    "url": "https://www.jcii-cameramuseum.jp/museum/2021/12/14/30965/"
  },
  {
    "name": "日本カメラ博物館 カメラQ&A「カメラがわかる展」",
    "url": "https://www.jcii-cameramuseum.jp/museum/special-exhibition/2013/06/25/8829/"
  },
  {
    "name": "日本カメラ博物館 キッズコーナー「カメラの種類」",
    "url": "https://www.jcii-cameramuseum.jp/kids/2005/01/01/7590/"
  },
  {
    "name": "日本カメラ博物館「カメラはじめて物語」",
    "url": "https://www.jcii-cameramuseum.jp/museum/special-exhibition/2011/07/12/8819/"
  },
  {
    "name": "リコーイメージング「リコーフレックスのシリーズ」",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera_lib/column/ricohflex.html"
  },
  {
    "name": "リコーイメージング リコーフレックス B",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexB.html"
  },
  {
    "name": "リコーイメージング リコーフレックス III",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexIII.html"
  },
  {
    "name": "リコーイメージング リコーフレックス VII",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexVII.html"
  },
  {
    "name": "リコーイメージング リコーフレックス ホリディ",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexholiday.html"
  },
  {
    "name": "リコーイメージング リコーフレックス ダイヤ L",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexdiaL.html"
  },
  {
    "name": "コダック プロフェッショナル カラーフィルム（英語）",
    "url": "https://kodakprofessional.com/photographers/film/color"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "二眼レフと一眼レフの違い",
    "lead": "日本カメラ博物館の解説をもとに、光の通り道と使い方の違いを並べました。",
    "head": [
      "項目",
      "二眼レフ",
      "一眼レフ"
    ],
    "rows": [
      [
        "レンズの数",
        "2つ（ファインダー用・撮影用）",
        "1つ（撮影用がファインダーを兼ねる）"
      ],
      [
        "鏡の役割",
        "ファインダー用レンズの光を上に反射する",
        "撮影用レンズの光をファインダーに反射する"
      ],
      [
        "ファインダーで見る像",
        "撮影用レンズとは別のレンズの像",
        "撮影用レンズを通した像"
      ],
      [
        "近い被写体の構図",
        "2つのレンズの高さの差だけ、写る範囲とずれる",
        "ずれない"
      ],
      [
        "代表的な構え方",
        "上からのぞく（ウエストレベル）",
        "目の高さでのぞく"
      ]
    ],
    "note": "※ 「近い被写体の構図」は、レンズの位置関係から当サイトが整理した項目です。補正機構を備えた機種もあります。"
  },
  {
    "h2": "リコーフレックス5機種の仕様",
    "lead": "リコーイメージングの「カメラ全機種リスト」に掲載されている二眼レフから、発売年の異なる5機種を選びました。",
    "head": [
      "機種",
      "発売",
      "撮影用レンズ",
      "質量",
      "見分け方・特徴"
    ],
    "rows": [
      [
        "リコーフレックス B",
        "1942年",
        "75mm F4.5（3群3枚）",
        "約800g",
        "戦前の板金ボディ。角張った形"
      ],
      [
        "リコーフレックス III",
        "1950年9月",
        "80mm F3.5（3群3枚）",
        "780g",
        "ファインダーフードが4枚の板で立ち上がる"
      ],
      [
        "リコーフレックス VII",
        "1954年2月",
        "80mm F3.5（3群3枚）",
        "780g",
        "目の高さで見るファインダーを内蔵。「リコーキン」で35mmフィルムに対応"
      ],
      [
        "リコーフレックス ホリディ",
        "1956年12月",
        "80mm F3.5（3群3枚）",
        "780g",
        "巻き上げノブが樹脂製。コードなしでフラッシュを使えるシュー"
      ],
      [
        "リコーフレックス ダイヤ L",
        "1957年9月",
        "80mm F3.5（3群4枚）",
        "1,010g",
        "露出計を内蔵。シャッターは最高1/500秒"
      ]
    ],
    "note": "※ 5機種とも120フィルムを使う6×6cm判で、実際の画面は55×55mmと記載されています。"
  }
];

const SUMMARY = [
  "二眼レフカメラは、上にファインダー用、下に撮影用のレンズを備えたカメラです。正面から見るとレンズが2つあることが名前の由来です。",
  "上のレンズから入った光は鏡で上向きに反射します。そのため、カメラを腰や胸の高さに構え、上からのぞいて構図とピントを確認します。",
  "画面は6×6cm判の正方形が代表的で、120フィルム（ブローニー）を使う機種が多くあります。127フィルムや35mmフィルム、16mmフィルムを使う機種も作られました。",
  "日本では1950年発売の「リコーフレックスIII」をきっかけに流行し、1950年代に最盛期を迎えました。1960年代以降は一眼レフの台頭で主力から退いています。"
];

const STEPS = [
  {
    "t": "前面の銘板と2つのレンズの刻印を写す",
    "d": "機種名は前面上部、レンズ名・焦点距離・F値はレンズの前枠にあることが多い部分です。上下でレンズの名前が異なる機種もあるため、両方を記録します。"
  },
  {
    "t": "ピントを動かして上下の連動を見る",
    "d": "リコーフレックスは、上下のレンズをギアでかみ合わせて同時に回す構造です。片方だけが動く場合や途中で重くなる場合は、状態として申告します。"
  },
  {
    "t": "ファインダーフードを開く",
    "d": "フードの開き方は型を見分ける手がかりです。ルーペの有無、ピントグラスのくもり、鏡の汚れも同時に確認できます。"
  },
  {
    "t": "裏蓋の前にフィルムの有無を確かめる",
    "d": "フィルムが残ったまま裏蓋を開けると感光します。巻き上げノブに抵抗がある場合は、開けずに「フィルムが入っている可能性がある」と伝えてください。"
  }
];

const LINKS = [
  {
    "href": "/guide/chuuban-camera/",
    "t": "中判カメラとは",
    "d": "6×6判などフィルムの判とセンサーサイズ"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/maker/yashica/",
    "t": "ヤシカのカメラ買取",
    "d": "Mat-124Gなど二眼レフの公開価格"
  },
  {
    "href": "/maker/mamiya/",
    "t": "マミヤのカメラ買取",
    "d": "RB67・645などの公開価格"
  },
  {
    "href": "/guide/stereo-camera/",
    "t": "ステレオカメラとは",
    "d": "2つのレンズで立体写真を撮る仕組み"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラの価値の見分け方",
    "d": "売る前に確認するポイント"
  },
  {"href": "/guide/pentaprism/", "t": "ペンタプリズムとは", "d": "ペンタミラー・ウエストレベルとの違い"},
  {"href": "/guide/camera-shurui/", "t": "カメラの種類一覧", "d": "8種の違いと見分け方"},
  {"href": "/guide/lens-shutter/", "t": "レンズシャッターとは", "d": "置く位置・長所・搭載カメラ"}
];

const FAQS = [
  {
    "q": "二眼レフカメラで使うフィルムは今も手に入りますか？",
    "a": "多くの二眼レフが使う120フィルムは、コダック プロフェッショナルの製品一覧に掲載されています。127フィルムや117フィルムを使う機種もあるため、先に機種の対応フィルムを確認してください。"
  },
  {
    "q": "二眼レフのファインダーはなぜ左右が逆に見えるのですか？",
    "a": "ファインダー用レンズの像を、鏡で1回だけ反射させてピントグラスに映しているためです。左右は入れ替わりますが、上下は正しい向きで見えます。"
  },
  {
    "q": "世界で最初の二眼レフは何ですか？",
    "a": "日本カメラ博物館は、1882年にイギリスのマリオンが手がけた「アカデミー1号」を二眼レフの原型としています。金属製の二眼レフの基本の形は、1929年の「ローライフレックス」で確立しました。"
  },
  {
    "q": "レンズを交換できる二眼レフはありますか？",
    "a": "あります。日本カメラ博物館は、レンズ交換式の二眼レフとして「マミヤ C330 プロフェッショナルf」（1975年）を紹介しています。このシリーズは1983年の「C330 プロフェッショナルS」まで改良が続きました。"
  },
  {
    "q": "動かない二眼レフも売却できますか？",
    "a": "受付の可否は買取サービスによって異なります。シャッターが切れない、レンズがくもっているなどの症状を先に伝え、故障品を受け付けるかを確認してください。"
  }
];

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>
              <th className="text-[13px]">{r[0]}</th>
              {r.slice(1).map((v, i) => (
                <td key={i} className="text-[13px]">{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GuideNiganReflexPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "二眼レフカメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TWIN LENS REFLEX</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          二眼レフカメラとは？レンズが2つある理由と一眼レフとの違い、リコーフレックス5機種の仕様
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          二眼レフカメラの仕組みと歴史、フィルムの種類を、日本カメラ博物館とリコーイメージングの公開資料をもとに整理しました。家にある二眼レフの機種を調べるときの見る場所も掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公式情報からわかること（{CHECKED}確認）</h2>
          <ul className="mt-4 space-y-3">
            {SUMMARY.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {SECTIONS.map((s) => (
          <section key={s.h2} className="mt-14">
            <h2 className="section-title mb-2">{s.h2}</h2>
            <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{s.lead}</p>
            <SimpleTable head={s.head} rows={s.rows} />
            {s.note ? <p className="mt-2 text-xs leading-loose text-steel-500">{s.note}</p> : null}
          </section>
        ))}

        <section className="mt-14">
          <h2 className="section-title mb-2">手元の二眼レフを調べる手順</h2>
          <div className="mt-3 space-y-5">
            {STEPS.map((s, i) => (
              <div key={s.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  {s.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">よくある質問</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{f.q}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-4">出典（{CHECKED}確認）</h2>
          <ul className="space-y-2 text-[13px] leading-loose text-steel-700">
            {SRC.map((s) => (
              <li key={s.url}>
                {s.name}：
                <a href={s.url} rel="nofollow noopener" target="_blank" className="break-all underline underline-offset-4">
                  {s.url}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">関連ページ</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{l.t}</span>
                  <span className="mt-1 block text-xs text-steel-500">{l.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-xs leading-loose text-steel-500">
          ※ {CHECKED}に確認した公式ページの内容です。発売年・質量などはリコーイメージングの記載にもとづきます。同じ機種でも製造時期によって仕様や外観が異なる場合があります。
        </p>
      </article>
    </>
  );
}
