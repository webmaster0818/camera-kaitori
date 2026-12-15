import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "中判カメラとは？フルサイズとのセンサーサイズの違いと、デジタル・フィルム（645・67）の画面サイズ比較【2026年12月15日確認】";
const DESC = "中判カメラとは、35mmフィルム（24×36mm）やフルサイズより大きいセンサー・フィルムを使うカメラです。中判デジタルの44×33mmセンサーは、フルサイズの面積比で約1.7倍です。ハッセルブラッド・リコー・富士フイルムの公式の記載から、画面サイズと質量を比較しました。";
const PATH = "/guide/chuuban-camera/";
const PAGE_DATE = "2026-12-15";
const CHECKED = "2026年12月15日";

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
    "name": "ハッセルブラッド「ミディアムフォーマットの利点」",
    "url": "https://www.hasselblad.com/ja-jp/learn/medium-format/"
  },
  {
    "name": "Hasselblad「Medium Format Digital Cameras: The Jump Beyond Full-Frame」（英語）",
    "url": "https://store-eu.hasselblad.com/blogs/medium-format/medium-format"
  },
  {
    "name": "リコーイメージング PENTAX 645Z 製品情報",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/645z/"
  },
  {
    "name": "リコーイメージング PENTAX 645Z 仕様",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/645z/spec/"
  },
  {
    "name": "リコーイメージング 645D 特長",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/645d/feature_1.html"
  },
  {
    "name": "リコーイメージング 645D 性能諸元",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/645d/spec.html"
  },
  {
    "name": "リコーイメージング 645NII 仕様",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/filmcamera/medium/645n2/spec.html"
  },
  {
    "name": "リコーイメージング 67II 仕様",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/filmcamera/medium/672/spec.html"
  },
  {
    "name": "富士フイルム GFX100S II 主な仕様",
    "url": "https://www.fujifilm-x.com/ja-jp/products/cameras/gfx100s-ii/specifications/"
  },
  {
    "name": "富士フイルム GFX100S II 製品情報",
    "url": "https://www.fujifilm-x.com/ja-jp/products/cameras/gfx100s-ii/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "フルサイズと中判の画面サイズの比較",
    "lead": "寸法は各社の公式サイトの記載です。面積とフルサイズとの比は、寸法から当サイトが計算しました。",
    "head": [
      "区分",
      "画面サイズ",
      "面積",
      "フルサイズとの面積比"
    ],
    "rows": [
      [
        "フルサイズ（35mm判）",
        "36×24mm",
        "864mm²",
        "1倍"
      ],
      [
        "中判デジタル（GFX100S II）",
        "43.8×32.9mm",
        "約1,441mm²",
        "約1.7倍"
      ],
      [
        "中判フィルム 6×4.5判（PENTAX 645NII）",
        "56×41.5mm",
        "2,324mm²",
        "約2.7倍"
      ],
      [
        "中判フィルム 6×7判（PENTAX 67II）",
        "55×70mm",
        "3,850mm²",
        "約4.5倍"
      ]
    ],
    "note": "※ 中判デジタルのセンサーは、中判フィルムの画面より小さい寸法です。リコーイメージングは、645Dに装着した645レンズの画角を、645フィルム判換算で約1.3倍、35ミリ判換算で約0.8倍の焦点距離に相当すると説明しています。"
  },
  {
    "h2": "中判カメラの仕様（デジタル3機種・フィルム2機種）",
    "lead": "各製品の仕様表の値です。",
    "head": [
      "機種",
      "種類",
      "センサー・画面サイズ",
      "質量"
    ],
    "rows": [
      [
        "FUJIFILM GFX100S II",
        "ミラーレス・約1億200万画素",
        "43.8×32.9mm",
        "約883g（バッテリー・メモリーカード含む）"
      ],
      [
        "PENTAX 645Z",
        "デジタル一眼レフ・約5140万画素",
        "43.8×32.8mm",
        "約1,550g（バッテリー・SDカード1枚含む）"
      ],
      [
        "PENTAX 645D",
        "デジタル一眼レフ・約4000万画素",
        "44×33mm",
        "約1,480g（電池・SDカード2枚付き）"
      ],
      [
        "PENTAX 645NII",
        "フィルム一眼レフ（6×4.5判）",
        "56×41.5mm",
        "1,280g（フィルムバック付き・電池別）"
      ],
      [
        "PENTAX 67II",
        "フィルム一眼レフ（6×7判）",
        "55×70mm",
        "1,660g（AEペンタプリズムファインダー付き・電池別）"
      ]
    ],
    "note": "※ 質量はいずれもレンズを含まない値です。"
  },
  {
    "h2": "中判カメラの特徴（メーカーの説明）",
    "lead": "センサーが大きいことによる違いとして、各社が挙げている内容です。",
    "head": [
      "項目",
      "記載の内容",
      "出典"
    ],
    "rows": [
      [
        "背景のボケ",
        "同じ画角と絞り値でも35ミリ判より被写界深度が浅く、背景のボケを得やすい",
        "リコーイメージング（PENTAX 645D）"
      ],
      [
        "明暗の階調",
        "大きなセンサーは、影やハイライトで失われる可能性のある光の詳細を保持できる",
        "ハッセルブラッド"
      ],
      [
        "画角",
        "フルサイズと同じ範囲を写すには、より長い焦点距離のレンズが必要になる",
        "ハッセルブラッド"
      ],
      [
        "レンズ",
        "マウントが機種ごとに異なる（GFXは富士フイルムGマウント、645Z・645Dはペンタックス645AF2マウント）",
        "富士フイルム・リコーイメージング"
      ]
    ]
  }
];

const SUMMARY = [
  "中判（ミディアムフォーマット）とは、35mmフィルム（24×36mm）またはフルサイズのカメラより大きいセンサーを備えたカメラを指します（ハッセルブラッド）。",
  "中判デジタルカメラで使われる43.8×32.8mmのセンサーの大きさは、面積比で35ミリ判フルサイズの約1.7倍です（リコーイメージング・PENTAX 645Z）。",
  "中判は1つの決まった寸法ではありません。ハッセルブラッドは、デジタルの中判として44×33mm・48×36mm・54×40mmを挙げています。",
  "フィルムの中判カメラは、120・220のロールフィルムを使います。PENTAX 645NII の画面サイズは56×41.5mm、67II は55×70mmです。"
];

const STEPS = [
  {
    "t": "機種名を確認する",
    "d": "PENTAX 645・67、FUJIFILM GFX、ハッセルブラッドの X システムなどが中判カメラです。機種名で仕様表を確認します。"
  },
  {
    "t": "使うフィルムを確認する",
    "d": "フィルムカメラの場合、120や220のロールフィルムを使うものが中判です。35mmフィルムを使うカメラは、中判ではありません。"
  },
  {
    "t": "画面サイズを確認する",
    "d": "仕様表の画面サイズまたは撮像素子の寸法が36×24mmより大きければ、中判以上のサイズです。"
  },
  {
    "t": "付属品をそろえる",
    "d": "フィルムバックやファインダーを取り外せる機種があります。売却する場合は、本体と分けずに一緒に申告します。"
  }
];

const LINKS = [
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさと画角の換算"
  },
  {
    "href": "/maker/mamiya/",
    "t": "マミヤのカメラ買取",
    "d": "RB67・RZ67・645の公開価格"
  },
  {
    "href": "/maker/hasselblad/",
    "t": "ハッセルブラッドの買取",
    "d": "Vシステム・Xシステムの公開価格"
  },
  {
    "href": "/maker/pentax/",
    "t": "ペンタックスのカメラ買取",
    "d": "645・67を含む公開価格"
  },
  {
    "href": "/maker/fujifilm/",
    "t": "富士フイルムのカメラ買取",
    "d": "GFXと中判フィルム機の区別"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い・6機種の仕様"
  },
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "レンズが2つある理由とリコーフレックス5機種の仕様"
  },
  {
    "href": "/guide/oogata-camera/",
    "t": "大判カメラとは",
    "d": "4×5・8×10のサイズとリンホフ3機種の仕様"
  }
];

const FAQS = [
  {
    "q": "中判カメラとは何ですか？",
    "a": "35mmフィルム（24×36mm）やフルサイズより大きいセンサーまたはフィルムを使うカメラです。英語ではミディアムフォーマットといいます（ハッセルブラッド）。"
  },
  {
    "q": "中判とフルサイズはどれくらい違いますか？",
    "a": "中判デジタルの43.8×32.8mmセンサーは、面積比でフルサイズの約1.7倍です（リコーイメージング）。フィルムの6×7判（55×70mm）では、計算上約4.5倍になります。"
  },
  {
    "q": "GFXは中判カメラですか？",
    "a": "GFX100S II のセンサーは43.8×32.9mmで、フルサイズより大きい中判のサイズです。富士フイルムの製品ページでは「ラージフォーマット」と表記しています。"
  },
  {
    "q": "中判カメラのレンズは35mm換算で何倍ですか？",
    "a": "リコーイメージングは、645Dに装着した645レンズの画角を、35ミリ判換算で約0.8倍の焦点距離に相当するとしています。55mmのレンズなら約44mm相当です。"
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

export default function GuideChuubanCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "中判カメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MEDIUM FORMAT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          中判カメラとは？フルサイズとの違いと、デジタル・フィルムの画面サイズ比較
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          中判カメラの意味とフルサイズとの違いを、ハッセルブラッド・リコーイメージング（ペンタックス）・富士フイルムの公式サイトの記載から整理しました。デジタルとフィルムの中判カメラの画面サイズと質量も比較しています。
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
          <h2 className="section-title mb-2">手元のカメラが中判かどうかを確認する手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。販売を終了した機種を含みます。最新の製品情報は各社の公式サイトでご確認ください。
        </p>
      </article>
    </>
  );
}
