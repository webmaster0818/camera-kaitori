import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "マクロレンズ（マイクロレンズ）とは？等倍・最大撮影倍率の意味とニコン・キヤノン・ソニー9本の最短撮影距離・質量の比較【2026年12月16日確認】";
const DESC = "マクロレンズとは、小さな被写体を大きく写せるレンズです。ニコン・キヤノン・ソニーの9本を公式の仕様で比べると、最大撮影倍率は0.5倍から1.4倍、質量は約138gから約685gでした。等倍の意味、焦点距離による違い、撮影時の注意点を整理しました。";
const PATH = "/guide/macro-lens/";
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
    "name": "ニコン レンズレッスン Lesson3「個性豊かなレンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson03.html"
  },
  {
    "name": "ニコン NIKKOR Z MC 105mm f/2.8 VR S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_mc_105mm_f28_vr_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z MC 50mm f/2.8 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_mc_50mm_f28/spec.html"
  },
  {
    "name": "キヤノン RF100mm F2.8 L MACRO IS USM 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf100-f28l/spec"
  },
  {
    "name": "キヤノン RF85mm F2 MACRO IS STM 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf85-f2/spec"
  },
  {
    "name": "キヤノン RF35mm F1.8 MACRO IS STM 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf35-f18/spec"
  },
  {
    "name": "ソニー FE 100mm F2.8 Macro GM OSS 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL100M28GM/spec.html"
  },
  {
    "name": "ソニー FE 90mm F2.8 Macro G OSS 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL90M28G/spec.html"
  },
  {
    "name": "ソニー FE 50mm F2.8 Macro 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL50M28/spec.html"
  },
  {
    "name": "ソニー E 30mm F3.5 Macro 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL30M35/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "マクロレンズ9本の最大撮影倍率と最短撮影距離",
    "lead": "ミラーレスカメラ用の単焦点マクロレンズを、最大撮影倍率の大きい順に並べました。",
    "head": [
      "レンズ",
      "最大撮影倍率",
      "最短撮影距離",
      "質量"
    ],
    "rows": [
      [
        "キヤノン RF100mm F2.8 L MACRO IS USM",
        "1.4倍",
        "0.26m",
        "約685g"
      ],
      [
        "ソニー FE 100mm F2.8 Macro GM OSS",
        "1.4倍",
        "0.26m",
        "約646g"
      ],
      [
        "ニコン NIKKOR Z MC 105mm f/2.8 VR S",
        "1倍",
        "0.29m",
        "約630g"
      ],
      [
        "ソニー FE 90mm F2.8 Macro G OSS",
        "1倍",
        "0.28m",
        "約602g"
      ],
      [
        "ニコン NIKKOR Z MC 50mm f/2.8",
        "1倍",
        "0.16m",
        "約260g"
      ],
      [
        "ソニー FE 50mm F2.8 Macro",
        "1倍",
        "0.16m",
        "約236g"
      ],
      [
        "ソニー E 30mm F3.5 Macro（APS-C用）",
        "1倍",
        "0.095m",
        "約138g"
      ],
      [
        "キヤノン RF85mm F2 MACRO IS STM",
        "0.5倍",
        "0.35m",
        "約500g"
      ],
      [
        "キヤノン RF35mm F1.8 MACRO IS STM",
        "0.5倍",
        "0.17m",
        "約305g"
      ]
    ],
    "note": "※ 最短撮影距離は、撮像面（センサー）から被写体までの距離です。レンズの先端からの距離は、これより短くなります。"
  },
  {
    "h2": "最大撮影倍率の読み方",
    "lead": "センサーに写る大きさを、長さ20mmの被写体で計算した例です（当サイトの計算）。フルサイズセンサーの幅は約36mmです。",
    "head": [
      "最大撮影倍率",
      "センサー上の大きさ",
      "写り方の目安"
    ],
    "rows": [
      [
        "0.3倍",
        "6mm",
        "ニコンが比較に使ったズームレンズの倍率。画面の幅の約6分の1"
      ],
      [
        "0.5倍",
        "10mm",
        "画面の幅の3割弱"
      ],
      [
        "1倍（等倍）",
        "20mm",
        "画面の幅の半分強"
      ],
      [
        "1.4倍",
        "28mm",
        "画面の幅の約8割"
      ]
    ]
  },
  {
    "h2": "焦点距離による使い分け",
    "lead": "同じ等倍でも、焦点距離が長いほど被写体から離れて撮影できます。",
    "head": [
      "焦点距離",
      "被写体との距離",
      "向いている被写体"
    ],
    "rows": [
      [
        "30〜50mm",
        "近い。レンズや手の影が入りやすい",
        "料理、小物、書類など動かない物"
      ],
      [
        "85〜105mm",
        "離れて撮れる",
        "昆虫など近づくと逃げる生き物、柵の向こうの花"
      ]
    ],
    "note": "※ ニコンは、離れた位置から大きく写したい場合に望遠のマイクロレンズが有効だと説明しています。"
  }
];

const SUMMARY = [
  "マクロレンズは、花・昆虫・小物などの小さな被写体を大きく写せるレンズです。ニコンはマイクロレンズと呼んでいます。",
  "大きく写せるかどうかは、仕様表の「最大撮影倍率」でわかります。1倍（等倍）は、被写体を実物とほぼ同じ大きさでセンサーに写せることを示します。",
  "3社の9本では、7本が1倍以上、2本が0.5倍でした。名前に「MACRO」とあっても、等倍まで写せるとは限りません。",
  "接写専用のレンズではなく、ポートレートや風景の撮影にも使えます（ニコン）。"
];

const STEPS = [
  {
    "t": "三脚を使うか、速いシャッター速度にする",
    "d": "大きく写すほど、わずかな振動もブレとして写ります。"
  },
  {
    "t": "絞りを絞る",
    "d": "被写体に近づくとピントの合う範囲が狭くなります。ぼけすぎるときは、F値を大きくします。"
  },
  {
    "t": "ピントの位置を決めてから微調整する",
    "d": "近距離では、カメラを前後に少し動かすだけでピントが外れます。花ならしべ、昆虫なら目など、合わせる場所を先に決めます。"
  },
  {
    "t": "開放F値の変化を確認する",
    "d": "近距離では開放F値が大きくなる製品があります。NIKKOR Z MC 105mm は、0.29m のとき f/4.5 です。"
  }
];

const LINKS = [
  {
    "href": "/guide/extension-tube/",
    "t": "エクステンションチューブとは",
    "d": "接写リングの厚さ別の倍率"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/tanshoten-lens/",
    "t": "単焦点レンズとは",
    "d": "ズームレンズとの違いと仕様の比較"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "交換レンズの買取相場",
    "d": "3社の公開価格を同じレンズで比較"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  }
];

const FAQS = [
  {
    "q": "マクロレンズとマイクロレンズは違うものですか？",
    "a": "同じ種類のレンズです。ニコンは製品名に「Micro」「MC」を使い、マイクロレンズと呼んでいます。"
  },
  {
    "q": "マクロレンズで人物や風景も撮れますか？",
    "a": "撮れます。ニコンは、マイクロレンズは接写専用ではなく、ポートレートやスナップ、風景にも使える単焦点レンズだと説明しています。"
  },
  {
    "q": "テレコンバーターは使えますか？",
    "a": "製品によります。ソニーの FE 100mm F2.8 Macro GM OSS は SEL14TC と SEL20TC に対応し、FE 50mm F2.8 Macro は非対応です。"
  },
  {
    "q": "中古のマクロレンズでは何を確認しますか？",
    "a": "近距離から無限遠までピントリングが滑らかに動くか、カビやくもりがないか、フードと前後のキャップがそろっているかを確認します。売却するときも同じ項目を伝えます。"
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

export default function GuideMacroLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "マクロレンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MACRO LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          マクロレンズ（マイクロレンズ）とは？最大撮影倍率の意味と3社9本の最短撮影距離・質量
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          「マクロ」「MACRO」「MC」と名前に入るレンズは何ができるのか、ほかの単焦点レンズと何が違うのかを、最大撮影倍率という数値を軸に説明します。仕様は3社の公式サイトで確認しました。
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
          <h2 className="section-title mb-2">大きく写すときの撮影手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。掲載した9本は、3社のマクロレンズのすべてではありません。仕様の変更や新製品の情報は、各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
