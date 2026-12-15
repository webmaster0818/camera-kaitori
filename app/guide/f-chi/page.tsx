import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "F値（絞り値）とは？明るさ・ボケ・被写界深度との関係と開放F値の見方（ニコン・キヤノン・ソニー）【2026年12月15日確認】";
const DESC = "F値（絞り値）とは、レンズの絞り羽根の中心にある穴の大きさを数値化したものです（ソニー）。F値を小さくすると取り込める光が多くなり、ピントが合って見える範囲（被写界深度）は狭くなります。ニコン・キヤノン・ソニーの公式の説明と、開放F値の見方を整理しました。";
const PATH = "/guide/f-chi/";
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
    "name": "ニコン デジタル一眼レフカメラの基礎知識「露出 - 絞り値（F値）」",
    "url": "https://nij.nikon.com/learn/phototech/manual/04/04.html"
  },
  {
    "name": "ニコン デジタル一眼レフカメラの基礎知識「レンズ - 被写界深度」",
    "url": "https://nij.nikon.com/learn/phototech/manual/19/05.html"
  },
  {
    "name": "キヤノン 写真用語集「F値」",
    "url": "https://personal.canon.jp/articles/beginner/glossary/f-chi"
  },
  {
    "name": "ソニー 3分でわかるαレンズのヒミツ TIPS：F値 編",
    "url": "https://www.sony.jp/feature/contents/a/3minutes_f-number_lp/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "F値（絞り値）のメーカーの説明",
    "lead": "各社の公式サイトに書かれている説明です。",
    "head": [
      "メーカー（出典）",
      "記載の内容"
    ],
    "rows": [
      [
        "ソニー（αレンズのヒミツ）",
        "F値とは、カメラに光を取り込む際の、レンズの絞り羽根の中心にある穴の大きさを数値化したものです。F値を小さくすると取り込める光の量が多くなり、大きくすると少なくなるとしています。"
      ],
      [
        "キヤノン（写真用語集）",
        "F値は「絞り値」ともいい、F値の数字が小さいほど穴は大きく開き（開放）、大きいほど穴は小さくなる（絞る）としています。F値は、レンズの有効口径と焦点距離によって求めます。有効口径100mm・焦点距離280mmの場合は口径比1：2.8でF2.8になるとしています。"
      ],
      [
        "ニコン（絞り値）",
        "絞り値はF1.4、F2、F2.8、F4、F5.6、F8、F11、F16、F22、F32のように表され、F値やFナンバーと呼ばれることもあるとしています。F4からF5.6に変えると、レンズを通る光の量は半分に減るとしています。"
      ]
    ]
  },
  {
    "h2": "F値を変えたときの写り方の変化",
    "lead": "F値と明るさ・ボケ・被写界深度の関係についての記載です。",
    "head": [
      "項目",
      "F値を小さくした場合",
      "F値を大きくした場合"
    ],
    "rows": [
      [
        "取り込む光の量（ソニー・ニコン）",
        "多くなる。暗いところでもシャッタースピードを上げたり手ブレを抑えたりできる",
        "少なくなり、画面全体が暗くなる"
      ],
      [
        "ピントが合って見える範囲（被写界深度）（ニコン・ソニー）",
        "狭くなる（浅くなる）",
        "広くなる（深くなる）"
      ],
      [
        "ボケ（キヤノン）",
        "ボケ量は大きくなる（F1.4やF2.8など）",
        "ボケが得られなくなり、シャープに写る（F16やF22など）"
      ]
    ],
    "note": "※ ニコンは、被写界深度は絞り値（F値）のほか、レンズの焦点距離と撮影距離でも変わるとしています。"
  },
  {
    "h2": "撮影シーンごとのF値の目安（ソニーの案内）",
    "lead": "ソニーの公式サイトで紹介されている目安です。",
    "head": [
      "撮りたい写真",
      "F値の目安"
    ],
    "rows": [
      [
        "背景をぼかして主役を際立たせる・暗い場所での撮影",
        "F1.4〜F2.8"
      ],
      [
        "日常のスナップを手持ちで撮る",
        "F4〜F5.6"
      ],
      [
        "風景など画面全体にピントを合わせる",
        "F8〜F11"
      ]
    ]
  }
];

const SUMMARY = [
  "F値（絞り値）とは、レンズの絞り羽根の中心にある穴の大きさを数値化したものです。F値を小さくすると取り込める光の量が多くなり、大きくすると少なくなります（ソニー）。",
  "F値を小さくするほどピントが合って見える範囲（被写界深度）は狭くなり、大きくするほど広くなります（ニコン・ソニー）。キヤノンは、F値が小さいほどボケ量が大きくなるとしています。",
  "レンズの絞りを最も開いた状態のF値を開放F値といい、各レンズに記載されています。この数値が小さいほど明るいレンズといえます（ソニー）。",
  "キヤノンは、同じ焦点距離のレンズを比べた場合、レンズそのものの直径が大きいものほどF値が小さくなり、明るいレンズになるとしています。"
];

const STEPS = [
  {
    "t": "レンズに記載された開放F値を確認する",
    "d": "各レンズの開放F値はレンズに記載されています。この数値が小さいほど明るいレンズといえます（ソニー）。"
  },
  {
    "t": "撮りたい写真に合わせてF値を選ぶ",
    "d": "キヤノンは、絞り優先（Av）モードを使うと任意のF値に設定でき、ボケを生かす、手前から奥まで広い範囲にピントを合わせるなど、写り方を変えられるとしています。"
  },
  {
    "t": "被写界深度はほかの条件でも変わることを確認する",
    "d": "ニコンは、被写界深度は絞り値（F値）、レンズの焦点距離、撮影距離で決まるとしています。"
  }
];

const LINKS = [
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いと公式の画角"
  },
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさと画角の換算"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "レンズの買取相場",
    "d": "レンズの公開価格の見方"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {
    "href": "/guide/tanshoten-lens/",
    "t": "単焦点レンズとは",
    "d": "ズームレンズとの違いと仕様の比較"
  },
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い・6機種の仕様"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  }
];

const FAQS = [
  {
    "q": "F値とは何ですか？",
    "a": "レンズの絞り羽根の中心にある穴の大きさを数値化したもので、「絞り値」ともいいます（ソニー・キヤノン）。F値を小さくすると取り込める光の量が多くなり、大きくすると少なくなります。"
  },
  {
    "q": "F値が小さいとどうなりますか？",
    "a": "取り込める光の量が多くなり、暗いところでもシャッタースピードを上げたり手ブレを抑えたりできます（ソニー）。ピントが合って見える範囲は狭くなり、ボケ量は大きくなります（ニコン・キヤノン）。"
  },
  {
    "q": "開放F値とは何ですか？",
    "a": "レンズの絞りを最も開いた状態のF値です。各レンズに記載されており、この数値が小さいほど明るいレンズといえます（ソニー）。"
  },
  {
    "q": "F値はどのように求めますか？",
    "a": "キヤノンは、レンズの有効口径と焦点距離によって求めるとしています。有効口径100mm・焦点距離280mmのレンズは口径比1：2.8で、F2.8になります。"
  },
  {
    "q": "F値を1段変えると光の量はどれくらい変わりますか？",
    "a": "ニコンは、絞り値をF4からF5.6に変えると、レンズを通る光の量は半分に減り、撮像素子上に写る像も半分の明るさになるとしています。"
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

export default function GuideFChiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "F値（絞り値）とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">F-NUMBER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          F値（絞り値）とは？明るさ・ボケ・被写界深度との関係と開放F値の見方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          F値（絞り値）の意味と、写真の明るさ・ボケ・被写界深度との関係、レンズに記載されている開放F値の見方を、ニコン・キヤノン・ソニーの公式サイトの説明から整理しました。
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
          <h2 className="section-title mb-2">レンズのF値を確認する手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。F値の効果は撮影条件によって異なります。お使いのレンズの開放F値は各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
