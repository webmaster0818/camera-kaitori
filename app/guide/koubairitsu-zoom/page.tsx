import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "高倍率ズームレンズとは？何倍から？ニコン・ソニー5本の倍率・質量・開放F値の比較と標準ズームとの違い【2026年12月15日確認】";
const DESC = "高倍率ズームレンズとは、広角から望遠までの範囲を1本で写せるズームレンズです（ニコン）。ニコンとソニーが高倍率ズームと紹介する5本の倍率は7.5〜約14.2倍です。仕様表の質量・開放F値・最短撮影距離と、標準ズームとの違いを整理しました。";
const PATH = "/guide/koubairitsu-zoom/";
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
    "name": "ニコン レンズレッスン Lesson1「ズームレンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson01.html"
  },
  {
    "name": "ソニー サポート「ズームレンズと単焦点レンズ」",
    "url": "https://support.sony.jp/electronics/support/articles/00364766"
  },
  {
    "name": "ニコン NIKKOR Z 24-200mm f/4-6.3 VR 製品概要",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-200mm_f4-63_vr/"
  },
  {
    "name": "ニコン NIKKOR Z 24-200mm f/4-6.3 VR 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-200mm_f4-63_vr/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 28-400mm f/4-8 VR 製品概要",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_28-400mm_f4-8_vr/"
  },
  {
    "name": "ニコン NIKKOR Z 28-400mm f/4-8 VR 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_28-400mm_f4-8_vr/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z DX 18-140mm f/3.5-6.3 VR 製品概要",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_dx_18-140mm_f35-63_vr/"
  },
  {
    "name": "ニコン NIKKOR Z DX 18-140mm f/3.5-6.3 VR 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_dx_18-140mm_f35-63_vr/spec.html"
  },
  {
    "name": "ソニー FE 24-240mm F3.5-6.3 OSS 製品情報",
    "url": "https://www.sony.jp/ichigan/products/SEL24240/"
  },
  {
    "name": "ソニー FE 24-240mm F3.5-6.3 OSS 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL24240/spec.html"
  },
  {
    "name": "ソニー E 18-135mm F3.5-5.6 OSS 製品情報",
    "url": "https://www.sony.jp/ichigan/products/SEL18135/"
  },
  {
    "name": "ソニー E 18-135mm F3.5-5.6 OSS 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL18135/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-70mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-120mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-120mm_f4_s/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "高倍率ズームレンズ5本の倍率と仕様",
    "lead": "倍率は製品ページ、そのほかは仕様表の記載です。フルサイズ用、APS-C用の順に掲載しています。",
    "head": [
      "レンズ",
      "倍率",
      "開放F値",
      "最短撮影距離",
      "質量"
    ],
    "rows": [
      [
        "NIKKOR Z 24-200mm f/4-6.3 VR（フルサイズ）",
        "8.3倍",
        "4-6.3",
        "0.5m（24mm）〜0.7m（200mm）",
        "約570g"
      ],
      [
        "NIKKOR Z 28-400mm f/4-8 VR（フルサイズ）",
        "約14.2倍",
        "4-8",
        "0.2m（28mm）〜1.2m（400mm）",
        "約725g"
      ],
      [
        "FE 24-240mm F3.5-6.3 OSS（フルサイズ）",
        "10倍",
        "3.5-6.3",
        "0.5m〜0.8m",
        "約780g"
      ],
      [
        "NIKKOR Z DX 18-140mm f/3.5-6.3 VR（APS-C）",
        "約7.8倍",
        "3.5-6.3",
        "0.2m（18mm）〜0.4m（140mm）",
        "約315g"
      ],
      [
        "E 18-135mm F3.5-5.6 OSS（APS-C）",
        "7.5倍",
        "3.5-5.6",
        "0.45m",
        "約325g"
      ]
    ],
    "note": "※ 5本とも手ブレ補正機構を搭載しています（ニコンはVR、ソニーはOSSの表記）。"
  },
  {
    "h2": "標準ズームレンズとの違い",
    "lead": "ニコン Z マウントのフルサイズ用レンズで比べた仕様表の値です。倍率のうち標準ズームの値は当サイトの計算です。",
    "head": [
      "レンズ",
      "倍率",
      "画角（FX）",
      "望遠側の開放F値",
      "質量"
    ],
    "rows": [
      [
        "NIKKOR Z 24-70mm f/4 S（標準ズーム）",
        "約2.9倍",
        "84°-34°20′",
        "4",
        "約500g"
      ],
      [
        "NIKKOR Z 24-120mm f/4 S（標準ズーム）",
        "5倍",
        "84°-20°20′",
        "4",
        "約630g"
      ],
      [
        "NIKKOR Z 24-200mm f/4-6.3 VR（高倍率ズーム）",
        "8.3倍",
        "84°-12°20′",
        "6.3",
        "約570g"
      ],
      [
        "NIKKOR Z 28-400mm f/4-8 VR（高倍率ズーム）",
        "約14.2倍",
        "75°-6°10′",
        "8",
        "約725g"
      ]
    ],
    "note": "※ 24-200mm は 24-120mm f/4 より望遠側が長く、約60g軽い一方、望遠側の開放F値は6.3です。"
  },
  {
    "h2": "高倍率ズームレンズの利点と注意点",
    "lead": "公式サイトの説明と仕様表からわかる内容です。",
    "head": [
      "区分",
      "内容"
    ],
    "rows": [
      [
        "利点",
        "1本で幅広い画角で撮影できる（ソニー）。ニコンは24-200mmを、機動力を確保しながらさまざまなシーンを撮影したい旅行などに適するとしている"
      ],
      [
        "利点",
        "レンズを交換せずに撮影を続けられるため、撮影場所を移動しにくい場面にも対応しやすい"
      ],
      [
        "注意点",
        "望遠側ほど開放F値が大きくなるため、暗い場所ではシャッタースピードが遅くなりやすい"
      ],
      [
        "注意点",
        "開放F値が大きいため、同じ焦点距離で比べると、F2.8のズームレンズや単焦点レンズより背景をぼかしにくい"
      ]
    ]
  }
];

const SUMMARY = [
  "高倍率ズームレンズとは、広角から望遠までの撮影範囲を1本で写すことができるズームレンズです（ニコン）。",
  "ズーム倍率は、望遠側の焦点距離を広角側の焦点距離で割った値です。24-200mm なら約8.3倍です。",
  "ニコンとソニーの製品ページで「高倍率ズームレンズ」と紹介されている5本の倍率は、7.5倍から約14.2倍です。何倍以上を高倍率とするかの共通の基準は、両社のページでは確認できませんでした。",
  "望遠側の開放F値は5.6〜8で、F2.8やF4で固定のズームレンズより暗くなります。レンズ交換の回数と荷物を減らせることが主な利点です。"
];

const STEPS = [
  {
    "t": "カメラのマウントとセンサーサイズを確認する",
    "d": "同じメーカーでもフルサイズ用とAPS-C用があります。NIKKOR Z の「DX」、ソニーの「E」（「FE」ではないもの）はAPS-C用です。"
  },
  {
    "t": "広角側と望遠側の焦点距離を確認する",
    "d": "24mmと28mmでは写る範囲が変わります。ニコンの仕様表の画角は、24mmで84°、28mmで75°です。"
  },
  {
    "t": "望遠側の開放F値を確認する",
    "d": "「f/4-6.3」の後ろの数字が望遠側の開放F値です。室内や夕方の撮影が多い場合は、明るいレンズとの使い分けを検討します。"
  },
  {
    "t": "質量と大きさを確認する",
    "d": "掲載した5本の質量は約315gから約780gまで幅があります。"
  }
];

const LINKS = [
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
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いと公式の画角"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/bouen-lens/",
    "t": "望遠レンズの買取",
    "d": "焦点距離別の実績と公開価格"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  }
];

const FAQS = [
  {
    "q": "高倍率ズームレンズは何倍からですか？",
    "a": "共通の基準は、ニコンとソニーのページでは確認できませんでした。両社が高倍率ズームレンズと紹介している製品の倍率は、7.5倍から約14.2倍です。"
  },
  {
    "q": "高倍率ズームレンズの倍率はどう計算しますか？",
    "a": "望遠側の焦点距離を広角側の焦点距離で割ります。18-135mm なら 135÷18 で7.5倍です。倍率が同じでも、写る範囲は焦点距離そのもので決まります。"
  },
  {
    "q": "高倍率ズームと標準ズームの違いは何ですか？",
    "a": "写せる範囲の広さです。ソニーは、標準域が中心のレンズを標準ズームレンズ、広角から望遠まで広い範囲をカバーするズームを高倍率ズームと呼んでいます。"
  },
  {
    "q": "高倍率ズームレンズは重いですか？",
    "a": "製品によって異なります。ニコンの24-200mmは約570gで、24-120mm f/4 の約630gより軽い製品です。28-400mmは約725g、ソニーの24-240mmは約780gです。"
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

export default function GuideKoubairitsuZoomPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "高倍率ズームレンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ALL-IN-ONE ZOOM</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          高倍率ズームレンズとは？5本の倍率・質量・開放F値の比較と標準ズームとの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          高倍率ズームレンズの意味と、ニコン・ソニーが「高倍率ズームレンズ」と紹介している5本の倍率・質量・開放F値を、公式サイトの記載から整理しました。標準ズームレンズとの違いも仕様表の値で比較しています。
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
          <h2 className="section-title mb-2">高倍率ズームレンズを選ぶときの確認手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。レンズの仕様は変更される場合があります。最新の仕様は各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
