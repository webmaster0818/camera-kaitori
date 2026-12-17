import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ダブルガウスとは？明るい標準レンズに多いガウス型の構成と長所・弱点【2026年12月17日確認】";
const DESC = "ダブルガウス（ガウス型）は、絞りをはさんで前後がほぼ対称に並ぶレンズ構成です。F値の小さい標準〜中望遠レンズに多く使われています。名前の由来、基本の並び、長所と弱点を、1889年から2013年までの特許公報6件で確認しました。";
const PATH = "/guide/double-gauss/";
const PAGE_DATE = "2026-12-17";
const CHECKED = "2026年12月17日";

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
    "name": "米国特許3,504,961号 Modified Double Gauss Objective（1970年）（Google Patents）",
    "url": "https://patents.google.com/patent/US3504961A/en"
  },
  {
    "name": "米国特許399,499号 Photographic Lens（1889年）（Google Patents）",
    "url": "https://patents.google.com/patent/US399499A/en"
  },
  {
    "name": "米国特許583,336号 Object-Glass（1897年）（Google Patents）",
    "url": "https://patents.google.com/patent/US583336A/en"
  },
  {
    "name": "特開2009-251398 撮影レンズほか ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2009251398A/ja"
  },
  {
    "name": "特開2013-19993 光学系ほか ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013019993A/ja"
  },
  {
    "name": "特開2013-88719 撮像レンズおよび撮像装置 ソニー（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013088719A/ja"
  },
  {
    "name": "特開2003-5030「テッサー型レンズ」ニコン（比較）（Google Patents）",
    "url": "https://patents.google.com/patent/JP2003005030A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "ダブルガウスの基本の並び",
    "lead": "米国特許3,504,961号が「標準」と説明する形を、被写体側から順に並べました。",
    "head": [
      "位置",
      "レンズの働き",
      "形"
    ],
    "rows": [
      [
        "1つ目",
        "凸（光を集める）",
        "凸のまとまり。2つに分ける変形もある"
      ],
      [
        "2つ目",
        "凹（光を広げる）",
        "絞り側に凹面を向けた三日月形。貼り合わせにして色のにじみを抑えることができる"
      ],
      [
        "中央",
        "絞り",
        "空気の間隔の中に置く"
      ],
      [
        "3つ目",
        "凹（光を広げる）",
        "絞り側に凹面を向けた三日月形。2つ目と向かい合う"
      ],
      [
        "4つ目",
        "凸（光を集める）",
        "凸のまとまり。2つに分ける変形もある"
      ]
    ],
    "note": "※ 同じ特許は、絞りの前後それぞれに少なくとも1つの貼り合わせを置くとしています。両端の凸レンズを2枚に分けるなどの変更を加えたものが「変形ダブルガウス」です。"
  },
  {
    "h2": "特許公報でたどるガウス型レンズ",
    "lead": "米国特許は登録年、日本の特許は公開年です。",
    "head": [
      "年",
      "出願者",
      "内容"
    ],
    "rows": [
      [
        "1889年",
        "アルバン・G・クラーク（米国）",
        "前後に似た形の2枚組を置く写真用レンズ。前側の2枚は貼り合わせず、間隔を空ける"
      ],
      [
        "1897年",
        "パウル・ルドルフ（ツァイス社）",
        "ガウスの望遠鏡用レンズの補正の考え方を写真用に応用。屈折率がほぼ同じで色の分かれ方が異なるガラスを貼り合わせ、色のにじみを補正"
      ],
      [
        "1970年",
        "パーキンエルマー社（米国）",
        "6群8枚の変形ダブルガウス。F0.9程度まで、画角約30度で補正"
      ],
      [
        "2009年",
        "ニコン",
        "F1.2程度の撮影レンズ。ガウス型は明るく高性能を得やすい形式として現在も多く用いられると説明"
      ],
      [
        "2013年1月",
        "ニコン",
        "変形ガウス型のコマ収差を抑える構成を提案"
      ],
      [
        "2013年5月",
        "ソニー",
        "標準から中望遠の大口径レンズの多くはガウスタイプかその変形と説明"
      ]
    ]
  }
];

const SUMMARY = [
  "ダブルガウスは、中央の絞りに向かって凹面を向けた2つの凹のレンズと、その外側の2つの凸レンズ、合わせて4つのまとまりを基本とする構成です（米国特許3,504,961号）。",
  "長所は、F値が小さい明るいレンズでも高い性能を得やすい点と、前後がほぼ対称のため歪曲収差を補正しやすい点です（特開2009-251398）。",
  "弱点は、画面の周辺で点が尾を引くように写る「コマ収差」、特にサジタルコマ収差の改善が難しい点です（特開2013-19993）。",
  "名前は、数学者ガウスが示した望遠鏡用の2枚組レンズに由来します。1897年のツァイス社の特許は、その考え方を写真用レンズに応用したと記しています。"
];

const STEPS = [
  {
    "t": "F値と焦点距離を控える",
    "d": "同じ50mmでも、F1.2・F1.4・F1.8 は別の製品です。銘板の「1:1.4」のような比の表記と、世代を示す記号を写します。"
  },
  {
    "t": "絞り羽根の油を見る",
    "d": "絞りはレンズの中央にあります。絞り込んだ状態で羽根に光る油の跡がないか、開閉が遅れないかを確認します。"
  },
  {
    "t": "絞りの前後のくもりを見る",
    "d": "凹面が向かい合う中央の空間は、外から拭けません。裏側からライトを当て、薄いくもりが見えたら位置を書き添えます。"
  },
  {
    "t": "ピントリングの重さを伝える",
    "d": "ガウスタイプは、ピント合わせでレンズ全体を繰り出す製品が多い形式です。回転が重い、途中で引っかかるといった感触も申告します。"
  }
];

const LINKS = [
  {
    "href": "/guide/tanshoten-lens/",
    "t": "単焦点レンズとは",
    "d": "ズームレンズとの違いと仕様の比較"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/tessar/",
    "t": "テッサーとは",
    "d": "3群4枚の構成とトリプレットとの違い"
  },
  {
    "href": "/guide/triplet-lens/",
    "t": "トリプレットレンズとは",
    "d": "3枚構成の仕組みと長所・短所"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "球面収差と歪みを補正する仕組み"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  },
  {"href": "/guide/waikyoku-shuusa/", "t": "歪曲収差とは", "d": "糸巻き型・たる型の違いと補正"}
];

const FAQS = [
  {
    "q": "ガウスタイプとダブルガウスは違いますか？",
    "a": "写真用レンズでは、ほぼ同じ構成を指して使われています。元のガウスのレンズは凸と凹の2枚組で、それを絞りの前後に向かい合わせた形がダブルガウスです。"
  },
  {
    "q": "ダブルガウスは何枚構成ですか？",
    "a": "4つのまとまりが基本で、内側の2つをそれぞれ2枚の貼り合わせにすると4群6枚になります。枚数を増やした変形もあり、1970年の特許の例は6群8枚です。"
  },
  {
    "q": "なぜ標準レンズに多く使われるのですか？",
    "a": "明るくしても高い光学性能を得やすいためです。特許公報では、標準から中望遠の大口径レンズの多くがこの構成か変形であると説明されています。"
  },
  {
    "q": "テッサーとの違いは何ですか？",
    "a": "テッサー型は3群4枚で、絞りの前後が対称ではありません。枚数が少なく小型にしやすい一方、明るくすることは難しいとされています。"
  },
  {
    "q": "最近のレンズもダブルガウスですか？",
    "a": "製品によって異なります。2013年のソニーの特許公報は、動画用にピント合わせを速くするには、レンズ全体を動かす方式は重くて不利と指摘し、別の構成を提案しています。"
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

export default function GuideDoubleGaussPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ダブルガウスとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DOUBLE GAUSS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ダブルガウスとは？明るい標準レンズに多いガウス型の構成と、長所・弱点
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          50mm F1.4 などの明るい単焦点レンズの説明に出てくる「ガウスタイプ」「変形ダブルガウス」の意味を、設計者が書いた特許の文書をたどって説明します。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">特許公報などの資料からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">明るい標準レンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。米国特許の内容は、当サイトが英語の原文を要約したものです。市販された個別の製品の構成は、メーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
