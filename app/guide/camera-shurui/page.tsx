import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの種類一覧｜一眼レフ・ミラーレス・二眼レフなど8種の違いと、手元のカメラの見分け方【2026年12月16日確認】";
const DESC = "カメラの種類を、一眼レフ・ミラーレス・コンパクト・二眼レフ・レンジファインダー・ビューカメラ・スプリングカメラ・ボックスカメラの8種に分けて一覧にしました。ファインダーの方式と外観から、家にあるカメラの種類を調べる手順も掲載しています。";
const PATH = "/guide/camera-shurui/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.10「デジタル・スチルカメラの技術発展の系統化調査」p.77・82〜84（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011038.pdf&n=039.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.325〜330・363〜364・423（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "国立科学博物館 かはく技術史大系（映像・情報・コンピュータ関連の報告書一覧）",
    "url": "https://sts.kahaku.go.jp/research/taikei/I.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "カメラ8種の一覧",
    "lead": "上の4種にはデジタル式の製品があり、下の4種は主にフィルムや乾板で使われてきた種類です。",
    "head": [
      "種類",
      "写る範囲の確認方法",
      "外観の特徴",
      "レンズ交換"
    ],
    "rows": [
      [
        "一眼レフ",
        "撮影用レンズの像を鏡で反射して見る",
        "上部に三角屋根、中に鏡",
        "できる"
      ],
      [
        "ミラーレス",
        "センサーの映像を画面で見る",
        "鏡がなく薄い",
        "できる"
      ],
      [
        "コンパクトカメラ",
        "のぞき窓または液晶画面",
        "小型でレンズ一体",
        "できない"
      ],
      [
        "レンジファインダー",
        "距離計を組み込んだのぞき窓",
        "前面に2つ以上の窓",
        "できる機種が多い"
      ],
      [
        "二眼レフ",
        "上のレンズの像を鏡で反射して見る",
        "レンズが縦に2つ",
        "ほとんどできない"
      ],
      [
        "ビューカメラ",
        "撮像面のピントグラスを直接見る",
        "蛇腹があり大型",
        "できる"
      ],
      [
        "スプリングカメラ",
        "のぞき窓など",
        "ふたを開くと蛇腹とレンズが飛び出す",
        "できない"
      ],
      [
        "ボックスカメラ",
        "簡易なのぞき窓など",
        "四角い箱型",
        "できない"
      ]
    ],
    "note": "※ ファインダーの方式は報告書の分類、外観とレンズ交換の列は当サイトが代表的な機種をもとに整理したものです。例外の機種があります。"
  },
  {
    "h2": "種類ごとの節目の年",
    "lead": "古いカメラの年代を考えるときの手がかりになります。",
    "head": [
      "年",
      "出来事",
      "種類"
    ],
    "rows": [
      [
        "1839年",
        "ダゲレオタイプのカメラが市販される",
        "箱型の木製カメラ"
      ],
      [
        "1888年",
        "ザ・コダック発売。100コマ分の紙製ロールフィルムを内蔵",
        "ボックスカメラ"
      ],
      [
        "1925年",
        "ライカ発売。35mmフィルムを使う小型カメラ",
        "小型精密カメラ"
      ],
      [
        "1929年",
        "ローライフレックス、イコンタ発売",
        "二眼レフ・スプリングカメラ"
      ],
      [
        "1949年",
        "コンタックスS発売。目の高さでのぞける一眼レフ",
        "一眼レフ"
      ],
      [
        "1995年",
        "カシオ QV-10 発売。65,000円",
        "デジタルカメラ"
      ],
      [
        "1999年",
        "ニコン D1 発売。デジタル一眼レフ普及のきっかけ",
        "デジタル一眼レフ"
      ],
      [
        "2002年",
        "デジタルの生産台数がフィルムカメラを上回る",
        "デジタルカメラ"
      ]
    ],
    "note": "※ ローライフレックスの発売年は、Vol.25 では1929年、Vol.10 では1928年と記載されています。"
  }
];

const SUMMARY = [
  "国立科学博物館の報告書は、カメラをファインダーの方式で「ビューファインダーカメラ」「一眼レフカメラ」「二眼レフカメラ」「ビューカメラ」の4つに分けています。",
  "これに、鏡のないミラーレスカメラ、距離計を内蔵したレンジファインダーカメラ、折り畳み式のスプリングカメラ、箱型のボックスカメラを加えると、家庭で見つかるカメラのほとんどを分類できます。",
  "記録の方法は、フィルム（銀塩）とデジタルの2つです。一眼レフやレンジファインダーには、フィルム式とデジタル式の両方があります。",
  "種類が分かると、調べる項目が決まります。レンズ交換式はマウントとレンズ名、一体型は本体の型番が中心です。"
];

const STEPS = [
  {
    "t": "液晶画面があるかを見る",
    "d": "背面に液晶画面があればデジタルカメラです。なければ、裏蓋を開ける前にフィルムが残っていないかを確認します。"
  },
  {
    "t": "レンズの数と窓の数を数える",
    "d": "正面のレンズが縦に2つなら二眼レフ、横に2つならステレオカメラです。レンズの上に小さな窓が並んでいれば、レンジファインダーの可能性があります。"
  },
  {
    "t": "レンズが外れるかを確かめる",
    "d": "レンズの付け根に着脱ボタンがあれば交換式です。外した奥に鏡があれば一眼レフ、鏡がなくセンサーが見えればミラーレスです。センサーや鏡には触れないでください。"
  },
  {
    "t": "型番とレンズの刻印を書き写す",
    "d": "本体の前面・上面・底面の型番と、レンズ前枠の文字を控えます。種類・型番・レンズ名の3つがそろうと、買取価格を調べやすくなります。"
  }
];

const LINKS = [
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ファインダー・重さ・現行機種数の比較"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせ"
  },
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "リコーフレックス5機種の仕様"
  },
  {
    "href": "/guide/oogata-camera/",
    "t": "大判カメラとは",
    "d": "4×5・8×10のフィルムサイズ"
  },
  {
    "href": "/digital/compact/",
    "t": "古いコンパクトデジカメの売却",
    "d": "型番・付属品・データの確認"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {"href": "/guide/jabara-camera/", "t": "蛇腹カメラとは", "d": "スプリングカメラとの違いと扱い方"}
];

const FAQS = [
  {
    "q": "デジタルカメラとデジタル一眼は何が違いますか？",
    "a": "デジタルカメラは、画像を電子的に記録するカメラ全体の呼び方です。デジタル一眼は、そのうちレンズを交換できる一眼レフやミラーレスを指す言葉として使われています。"
  },
  {
    "q": "ミラーレスカメラは一眼レフに含まれますか？",
    "a": "構造のうえでは別の種類です。一眼レフの「レフ」は鏡による反射を意味しますが、ミラーレスカメラには鏡がありません。どちらもレンズ交換式である点は同じです。"
  },
  {
    "q": "スプリングカメラという名前は海外でも通じますか？",
    "a": "報告書は、スプリングカメラを日本特有の名称とし、海外では通用しないと説明しています。蛇腹で畳めるカメラ全体は、フォールディングカメラと呼ばれます。"
  },
  {
    "q": "二眼レフで像のずれが起きるのはなぜですか？",
    "a": "見るためのレンズと撮るためのレンズの位置が異なるためです。この差を視差（パララックス）といい、近くのものを撮るときほど目立ちます。"
  },
  {
    "q": "種類が分からないカメラも査定してもらえますか？",
    "a": "写真での事前相談を受け付ける買取サービスがあります。正面・上面・底面の写真と、読み取れる文字を伝えると、種類と型番の確認が進みます。"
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

export default function GuideCameraShuruiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの種類", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CAMERA TYPES</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの種類一覧｜8種の違いと、家にあるカメラの見分け方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラは、写る範囲をどう確認するか（ファインダーの方式）で分けると整理しやすくなります。国立科学博物館の2つの報告書をもとに、現行のデジタルカメラから古いフィルムカメラまでを一覧にしました。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公的資料からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">家にあるカメラの種類を調べる手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2008年3月・2018年3月発行）の内容にもとづきます。分類の方法は資料によって異なります。
        </p>
      </article>
    </>
  );
}
