import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "レンジファインダーカメラとは？一眼レフとの違い・二重像でのピント合わせとキヤノン5機種の仕様【2026年12月16日確認】";
const DESC = "レンジファインダーカメラは、内蔵の距離計で二重像を重ねてピントを合わせるカメラです。一眼レフとの違い、得意・不得意、キヤノンの距離計連動カメラ5機種の発売年・有効基線長・質量、ライカM型の現行機を公式ページで確認しました。";
const PATH = "/guide/rangefinder-camera/";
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
    "name": "キヤノンカメラミュージアム 標準型（ハンザ・キヤノン）",
    "url": "https://global.canon/ja/c-museum/product/film2.html"
  },
  {
    "name": "キヤノンカメラミュージアム VT型",
    "url": "https://global.canon/ja/c-museum/product/film28.html"
  },
  {
    "name": "キヤノンカメラミュージアム P型",
    "url": "https://global.canon/ja/c-museum/product/film37.html"
  },
  {
    "name": "キヤノンカメラミュージアム 7型",
    "url": "https://global.canon/ja/c-museum/product/film42.html"
  },
  {
    "name": "キヤノンカメラミュージアム 7S型",
    "url": "https://global.canon/ja/c-museum/product/film55.html"
  },
  {
    "name": "ライカ M6",
    "url": "https://leica-camera.com/ja-JP/photography/cameras/m/m6"
  },
  {
    "name": "ライカ M11",
    "url": "https://leica-camera.com/ja-JP/photography/cameras/m/m11-black"
  },
  {
    "name": "日本カメラ博物館 カメラQ&A「カメラがわかる展」",
    "url": "https://www.jcii-cameramuseum.jp/museum/special-exhibition/2013/06/25/8829/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "レンジファインダーと一眼レフの違い",
    "lead": "光の通り道が違うため、見え方と得意な撮影が分かれます。",
    "head": [
      "項目",
      "レンジファインダー",
      "一眼レフ"
    ],
    "rows": [
      [
        "ファインダーで見る像",
        "専用の窓から見た像",
        "撮影用レンズを通した像"
      ],
      [
        "ピントの合わせ方",
        "二重像を重ねる",
        "ピントグラスの像やAFで合わせる"
      ],
      [
        "写る範囲の示し方",
        "焦点距離ごとの枠線（ブライトフレーム）",
        "見えている範囲がほぼ写る"
      ],
      [
        "枠の外側",
        "見える",
        "見えない"
      ],
      [
        "対応する焦点距離",
        "キヤノン7型の枠は35〜135mm、ライカM6は28〜135mm",
        "望遠や接写のレンズも使える"
      ]
    ],
    "note": "※ キヤノンは、距離計連動式は広角レンズでの速写性に優れ、一眼レフは交換レンズの制約を受けないと説明しています。"
  },
  {
    "h2": "キヤノンの距離計連動カメラ5機種",
    "lead": "キヤノンカメラミュージアムに掲載されている機種から、年代の異なる5機種を選びました。",
    "head": [
      "機種",
      "発売",
      "ファインダー",
      "有効基線長",
      "質量"
    ],
    "rows": [
      [
        "標準型（ハンザ・キヤノン）",
        "1936年2月",
        "距離計と構図用の窓が別",
        "記載なし",
        "640g（50mm F3.5付き）"
      ],
      [
        "VT型",
        "1956年8月",
        "3段階に倍率が変わる",
        "17.2mm／31mm／60mm",
        "910g（50mm F1.8付き）"
      ],
      [
        "P型",
        "1959年3月",
        "35・50・100mmの枠",
        "記載なし",
        "790g（50mm F2.8付き）"
      ],
      [
        "7型",
        "1961年9月",
        "35・50・85/100・135mmの枠",
        "47.2mm",
        "865g（50mm F0.95付き）"
      ],
      [
        "7S型",
        "1965年4月",
        "35・50・85/100・135mmの枠",
        "47.2mm",
        "875g（50mm F0.95付き）"
      ]
    ],
    "note": "※ 有効基線長は、距離計の2つの窓の間隔にファインダー倍率を掛けた値です。長いほど距離の差を見分けやすくなります。VT型は倍率の切り替え位置ごとの値です。"
  }
];

const SUMMARY = [
  "レンジファインダーカメラ（距離計連動カメラ）は、撮影用レンズとは別の窓から被写体を見て、距離計でピントを合わせるカメラです。",
  "ファインダーの中央に二重に見える像を、ピントリングを回して1つに重ねます。キヤノンの仕様表では「二重像合致式連動距離計」と記載されています。",
  "レンズを通した像は見えません。ボケの確認や望遠撮影、接写では、一眼レフやミラーレスのほうが扱いやすくなります。",
  "ライカは、レンジファインダーを搭載したフィルムカメラとデジタルカメラを現在も製品として掲載しています。"
];

const STEPS = [
  {
    "t": "二重像が見えるかを確かめる",
    "d": "ファインダーの中央に、色や明るさの違う小さな部分があるかを見ます。像が薄い場合は、内部の鏡やプリズムが劣化していることがあります。"
  },
  {
    "t": "遠くの景色で像が重なるかを見る",
    "d": "ピントリングを無限遠に合わせ、遠くの建物や鉄塔を見ます。像が左右や上下にずれる場合は、距離計の調整が必要な状態です。"
  },
  {
    "t": "枠線の切り替えを試す",
    "d": "レンズ交換や切り替えレバーで枠が変わる機種では、すべての枠が表示されるかを確認します。"
  },
  {
    "t": "マウントの形を記録する",
    "d": "キヤノンの7型は、ねじ式と専用のバヨネットを組み合わせています。ねじ込み式か差し込み式かを控えると、合うレンズを特定しやすくなります。"
  }
];

const LINKS = [
  {
    "href": "/maker/leica/",
    "t": "ライカの買取",
    "d": "M型・Q・SLの公開価格の比較"
  },
  {
    "href": "/mount/leica-m/",
    "t": "ライカMマウントのレンズ買取",
    "d": "距離計連動バヨネットの見分け方"
  },
  {
    "href": "/maker/canon/",
    "t": "キヤノンのカメラ買取",
    "d": "マウントの見分け方と売却前の準備"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "レンズが2つある理由"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "メーカーの修理受付の状況"
  },
  {"href": "/guide/focusing-screen/", "t": "フォーカシングスクリーンとは", "d": "マット面・スプリットの見え方の違い"}
];

const FAQS = [
  {
    "q": "いま新品で買えるレンジファインダーカメラはありますか？",
    "a": "ライカの日本向けサイトには、フィルムのM6・MP・M-A、デジタルのM11シリーズなどが掲載されています。M型でも「M EV1」は電子ビューファインダーを搭載した機種で、光学式の距離計を使う機種とは別に分類されています。"
  },
  {
    "q": "フィルム版のライカM6はいつの製品ですか？",
    "a": "ライカは、M6が1984年から2002年までに約175,000台製造されたと説明しています。現在は新しいM6も製品として掲載されているため、売却時には製造番号と年代の確認が必要です。"
  },
  {
    "q": "コンパクトカメラもレンジファインダーですか？",
    "a": "すべてではありません。日本カメラ博物館は、撮影用レンズとは別の光学ファインダーを持つカメラを「透視ファインダーカメラ」に分類し、その中に距離計を装備したものがあると説明しています。"
  },
  {
    "q": "キヤノンのレンジファインダーカメラはいつまで作られましたか？",
    "a": "カメラミュージアムは、1965年発売の7S型の解説で、標準型から32年続いた距離計連動式の高級35mmカメラの歴史が終わったと記しています。"
  },
  {
    "q": "距離計がずれたカメラは売れますか？",
    "a": "故障や要調整の状態を受け付けるかは、買取サービスによって異なります。「無限遠で像が重ならない」のように、症状を具体的に申告してください。"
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

export default function GuideRangefinderCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "レンジファインダーカメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">RANGEFINDER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          レンジファインダーカメラとは？一眼レフとの違いと、キヤノン5機種・ライカM型の仕様
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンジファインダーは「距離計」のことです。ファインダーの中で像を重ねてピントを合わせる仕組みと、一眼レフに主役が移った経緯を、キヤノンカメラミュージアムとライカの公式ページで確認しました。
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
          <h2 className="section-title mb-2">手元のレンジファインダー機を確認する手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。ライカの製品構成は変更されることがあります。購入や売却の前に、公式サイトで最新の掲載内容をご確認ください。
        </p>
      </article>
    </>
  );
}
