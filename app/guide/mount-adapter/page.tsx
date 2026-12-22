import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "マウントアダプターとは？純正5製品（キヤノンEF-EOS R・ニコンFTZ II・ソニーLA-EA5）の対応レンズとAFの可否【2026年12月16日確認】";
const DESC = "マウントアダプターとは、カメラと違う規格のレンズを取り付けるための部品です。キヤノン EF-EOS R、ニコン FTZ II・FTZ、ソニー LA-EA5 の対応レンズ・質量を公式の仕様で比較し、AFが使えないレンズ・取り付けできないレンズも整理しました。";
const PATH = "/guide/mount-adapter/";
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
    "name": "キヤノン マウントアダプター EF-EOS R 製品情報",
    "url": "https://personal.canon.jp/product/camera/rf/adp-ef-eosr"
  },
  {
    "name": "キヤノン マウントアダプター EF-EOS R 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/adp-ef-eosr/spec"
  },
  {
    "name": "キヤノン コントロールリングマウントアダプター EF-EOS R 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/adp-cr-ef-eosr/spec"
  },
  {
    "name": "ニコン マウントアダプター FTZ II 概要",
    "url": "https://nij.nikon.com/products/lineup/accessory/body/ftz_2/"
  },
  {
    "name": "ニコン マウントアダプター FTZ II 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/accessory/body/ftz_2/spec.html"
  },
  {
    "name": "ニコン「マウントアダプター FTZ II と FTZ の違いについて」",
    "url": "https://nij.nikon.com/support/faq/products/article?articleNo=000046073"
  },
  {
    "name": "ソニー LA-EA5 特長",
    "url": "https://www.sony.jp/ichigan/products/LA-EA5/feature_1.html"
  },
  {
    "name": "ソニー LA-EA5 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/LA-EA5/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "純正マウントアダプター5製品の比較",
    "lead": "各社の仕様表と、ニコンの「FTZ II と FTZ の違い」に関するQ&Aの記載です。",
    "head": [
      "製品",
      "取り付けるレンズ → カメラ",
      "大きさ",
      "質量"
    ],
    "rows": [
      [
        "キヤノン マウントアダプター EF-EOS R",
        "EFレンズ → RFマウント",
        "φ71.2×24mm",
        "約110g"
      ],
      [
        "キヤノン コントロールリングマウントアダプター EF-EOS R",
        "EFレンズ → RFマウント",
        "φ74.4×24mm",
        "約130g"
      ],
      [
        "ニコン FTZ II",
        "NIKKOR F レンズ → Zマウント",
        "約70×70×36mm",
        "約125g"
      ],
      [
        "ニコン FTZ（生産終了）",
        "NIKKOR F レンズ → Zマウント",
        "最大径約70mm×約80mm",
        "約135g"
      ],
      [
        "ソニー LA-EA5",
        "Aマウントレンズ → Eマウント",
        "66.0×31.7mm",
        "約88g"
      ]
    ],
    "note": "※ FTZ には三脚用のネジ穴があり、FTZ II にはありません。AFの速度や精度などの性能は、2製品で同様とされています（ニコン）。"
  },
  {
    "h2": "ニコン FTZ II で使えるレンズと機能",
    "lead": "FTZ II の仕様ページにある組み合わせ表から、主な区分を抜き出しました。",
    "head": [
      "レンズの種類",
      "オートフォーカス",
      "マニュアルフォーカス",
      "絞り優先・マニュアル露出"
    ],
    "rows": [
      [
        "AF-S（G/E/D）・AF-P（G/E）・AF-I（D）",
        "使用できる",
        "使用できる",
        "使用できる"
      ],
      [
        "AFレンズ（G/Dタイプ）",
        "使用できない（フォーカスエイドは可）",
        "使用できる",
        "使用できる"
      ],
      [
        "G/E/Dタイプ以外のAFレンズ",
        "使用できない",
        "使用できる",
        "使用できる"
      ],
      [
        "AI-Pレンズ",
        "使用できない",
        "使用できる",
        "使用できる"
      ],
      [
        "AI・AI-S・AI改造・シリーズE（非CPUレンズ）",
        "使用できない",
        "使用できる",
        "使用できる"
      ]
    ],
    "note": "※ AI NIKKOR 以降の約360種で自動露出の撮影ができ、そのうちAFも使えるのは90種以上です（ニコン）。"
  },
  {
    "h2": "取り付けや機能に制限があるレンズ",
    "lead": "3社の製品ページ・仕様ページに記載されている制限です。",
    "head": [
      "製品",
      "制限の内容"
    ],
    "rows": [
      [
        "キヤノン EF-EOS R",
        "EF-M レンズと CN-E レンズ（EFシネマレンズ）は使用できない"
      ],
      [
        "ニコン FTZ II",
        "AI改造をしていないAI方式以前のレンズ、IXニッコール、AFテレコンバーターTC-16AS、2.1cm f/4 などは使用できない"
      ],
      [
        "ニコン FTZ II",
        "質量が1300gを超えるレンズを付けたときは、カメラだけを持たず、レンズを持つ"
      ],
      [
        "ソニー LA-EA5",
        "テレコンバーターには非対応。STFレンズはマニュアルフォーカス専用"
      ],
      [
        "ソニー LA-EA5",
        "モーターを内蔵しないレンズで像面位相差AFに対応するのは、製品ページの記載では α7R IV と α6600"
      ]
    ],
    "note": "※ ソニーの対応機種は「2020年11月30日現在」と記載された内容です。新しい機種は、同社の互換情報のページで確認できます。"
  }
];

const SUMMARY = [
  "マウントアダプターを使うと、一眼レフ用のレンズをミラーレスカメラに取り付けられます。キヤノンはEFレンズをRFマウントへ、ニコンはFマウントのレンズをZマウントへ、ソニーはAマウントのレンズをEマウントへ取り付ける製品を用意しています。",
  "取り付けできることと、オートフォーカス（AF）が動くことは別です。ニコン FTZ II でAFが使えるのは、モーターを内蔵した AF-P・AF-S・AF-I のレンズです。",
  "質量は約88gから約135gです。純正5製品のうち、ニコン FTZ は生産を終了しています。",
  "ニコンは、無理に取り付けるとアダプターやレンズが破損するおそれがあるレンズを、品名と製品番号で公開しています。"
];

const STEPS = [
  {
    "t": "カメラ側のマウントを確認する",
    "d": "キヤノン EOS R シリーズはRF、ニコン Z シリーズはZ、ソニーの現行ミラーレスはEマウントです。"
  },
  {
    "t": "レンズ側のマウントと型式を確認する",
    "d": "ニコンのFマウントは形が似ていても、AF-S か AF か、AI改造の有無で使える機能が変わります。レンズ名の表記を書き写しておくと照合できます。"
  },
  {
    "t": "メーカーの対応表で機能を確認する",
    "d": "取り付けの可否、AFの可否、使えない撮影モードの順に見ます。装着がきつく感じるときは、無理に取り付けないよう案内されています（ニコン）。"
  },
  {
    "t": "カメラの本体ソフトウェアを更新する",
    "d": "ソニーは、LA-EA5 を使う前にカメラ本体のソフトウェアを最新にするよう案内しています。"
  }
];

const LINKS = [
  {
    "href": "/guide/extension-tube/",
    "t": "エクステンションチューブとは",
    "d": "近接撮影に使う付属品と倍率の計算"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ファインダー・重さ・レンズの互換"
  },
  {
    "href": "/mount/f-mount/",
    "t": "ニコンFマウントのレンズ買取",
    "d": "バヨネットの見分け方"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・状態申告・梱包"
  }
];

const FAQS = [
  {
    "q": "マウントアダプターを使うと画質は落ちますか？",
    "a": "ニコンは、FTZ II に NIKKOR F レンズを付けた場合、同社のデジタル一眼レフカメラと同等のAF・AE性能と画質が得られるとしています。他社製のアダプターについては、この説明の対象ではありません。"
  },
  {
    "q": "EFレンズはRFマウントのカメラで使えますか？",
    "a": "使えます。キヤノンは、超望遠・望遠・広角・マクロ・TS-EなどのEFレンズを装着でき、AFや手ブレ補正などの機能をほぼそのまま使えるとしています。EF-M レンズは対象外です。"
  },
  {
    "q": "FTZ と FTZ II はどちらを選ぶとよいですか？",
    "a": "AFの速度や精度は同様です。FTZ は三脚用のネジ穴がある製品で、すでに生産を終了しています。FTZ II は三脚座がなく、約10g軽い製品です。"
  },
  {
    "q": "アダプターはカメラやレンズと一緒に売れますか？",
    "a": "受付の可否は買取業者によって異なります。レンズを付けたまま保管している場合は取り外し、製品名（EF-EOS R、FTZ II など）を伝えたうえで、対象品目に含まれるか確認してください。"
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

export default function GuideMountAdapterPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "マウントアダプターとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MOUNT ADAPTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          マウントアダプターとは？純正5製品の対応レンズ・質量とオートフォーカスの可否
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          マウントアダプターは、カメラ側とレンズ側のマウント（取り付け規格）が違うときに、間に入れて使う部品です。キヤノン・ニコン・ソニーの純正品を例に、使えるレンズとオートフォーカスの条件を公式サイトの記載からまとめました。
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
          <h2 className="section-title mb-2">マウントアダプターを選ぶときの確認手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。対応するレンズとカメラの組み合わせは、新製品や本体ソフトウェアの更新で変わることがあります。購入前に各社の対応表をご確認ください。
        </p>
      </article>
    </>
  );
}
