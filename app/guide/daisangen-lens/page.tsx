import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "大三元レンズとは？開放F2.8の広角・標準・望遠ズーム3本の焦点距離・質量（ソニー・ニコン）とF4ズームとの違い【2026年12月15日確認】";
const DESC = "大三元レンズとは、開放F値2.8の広角・標準・望遠ズームレンズ3本を指す呼び方です。ソニー公式は FE 16-35mm・24-70mm・70-200mm の F2.8 GM を「定番の大三元」として紹介しています。ソニーとニコンの仕様表から、焦点距離・質量・大きさとF4ズームとの差を整理しました。";
const PATH = "/guide/daisangen-lens/";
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
    "name": "ソニー「α7R V におすすめのレンズ 3選」",
    "url": "https://www.sony.jp/ichigan/store/special/a-recommended/ilce-7rm5.html"
  },
  {
    "name": "ソニー FE 16-35mm F2.8 GM 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL1635GM/spec.html"
  },
  {
    "name": "ソニー FE 16-35mm F2.8 GM II 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL1635GM2/spec.html"
  },
  {
    "name": "ソニー FE 24-70mm F2.8 GM II 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL2470GM2/spec.html"
  },
  {
    "name": "ソニー FE 70-200mm F2.8 GM OSS II 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL70200GM2/spec.html"
  },
  {
    "name": "ソニー サポート「ズームレンズと単焦点レンズ」",
    "url": "https://support.sony.jp/electronics/support/articles/00364766"
  },
  {
    "name": "ニコン NIKKOR Z 14-24mm f/2.8 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_14-24mm_f28_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/2.8 S II 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-70mm_f28_s_2/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 70-200mm f/2.8 VR S II 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_70-200mm_f28_vr_s_2/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 14-30mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_14-30mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-70mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-120mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-120mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NICO STOP「カメラ初心者のためのレンズ選び」",
    "url": "https://nij.nikon.com/nicostop/entry/camera_guide/item/2022/03/22/2"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "ソニーが「定番の大三元」と紹介している3本",
    "lead": "ソニーの「α7R V におすすめのレンズ 3選」で「定番の大三元」と表記されている3本です。数値は各製品の仕様表の記載です。",
    "head": [
      "レンズ",
      "役割",
      "開放F値",
      "最大径×長さ",
      "質量"
    ],
    "rows": [
      [
        "FE 16-35mm F2.8 GM（SEL1635GM）",
        "広角ズーム",
        "2.8",
        "88.5×121.6mm",
        "約680g"
      ],
      [
        "FE 24-70mm F2.8 GM II（SEL2470GM2）",
        "標準ズーム",
        "2.8",
        "87.8×119.9mm",
        "約695g"
      ],
      [
        "FE 70-200mm F2.8 GM OSS II（SEL70200GM2）",
        "望遠ズーム",
        "2.8",
        "88×200mm",
        "約1,045g（三脚座別）"
      ]
    ],
    "note": "※ 広角ズームには後継の FE 16-35mm F2.8 GM II（SEL1635GM2・87.8×111.5mm・約547g）もあります。"
  },
  {
    "h2": "ニコン Z マウントの f/2.8 ズーム3本",
    "lead": "ニコンの Z マウントで、開放F値2.8の広角・標準・望遠ズームにあたる3本です。ニコンの製品ページに「大三元」の表記は確認していないため、当サイトが焦点距離と開放F値で選んでいます。",
    "head": [
      "レンズ",
      "画角（FX）",
      "最大径×長さ",
      "質量"
    ],
    "rows": [
      [
        "NIKKOR Z 14-24mm f/2.8 S",
        "114°-84°",
        "約88.5×124.5mm",
        "約650g"
      ],
      [
        "NIKKOR Z 24-70mm f/2.8 S II",
        "84°-34°20′",
        "約84×142mm",
        "約675g"
      ],
      [
        "NIKKOR Z 70-200mm f/2.8 VR S II",
        "34°20′-12°20′",
        "約90×208mm",
        "約998g（三脚座リング・保護カバーなし）／約1,180g（三脚座リング装着時）"
      ]
    ],
    "note": "※ 3本の質量の合計は約2,323g（望遠は約998gで計算）です。長さはレンズマウント基準面からレンズ先端までの値です。"
  },
  {
    "h2": "開放F2.8とF4のズームレンズの違い",
    "lead": "ニコン Z マウントの標準ズームと広角ズームを、開放F値2.8と4で比べた仕様表の値です。",
    "head": [
      "レンズ",
      "開放F値",
      "最大径×長さ",
      "質量"
    ],
    "rows": [
      [
        "NIKKOR Z 24-70mm f/2.8 S II",
        "2.8",
        "約84×142mm",
        "約675g"
      ],
      [
        "NIKKOR Z 24-70mm f/4 S",
        "4",
        "約77.5×88.5mm（沈胴時）",
        "約500g"
      ],
      [
        "NIKKOR Z 24-120mm f/4 S",
        "4",
        "約84×118mm",
        "約630g"
      ],
      [
        "NIKKOR Z 14-24mm f/2.8 S",
        "2.8",
        "約88.5×124.5mm",
        "約650g"
      ],
      [
        "NIKKOR Z 14-30mm f/4 S",
        "4",
        "約89×85mm（沈胴時）",
        "約485g"
      ]
    ],
    "note": "※ ニコンは、開放F値の数字が小さいほど明るく写せて大きくボケる一方、開放F値が小さいレンズほどサイズが大きく価格も高い傾向にあると説明しています。"
  }
];

const SUMMARY = [
  "大三元レンズとは、どのズーム位置でも開放F値が2.8の、広角ズーム・標準ズーム・望遠ズームの3本を指す呼び方です。ソニーは公式のレンズ紹介ページで、3本を「定番の大三元」と表記しています。",
  "ソニーが「定番の大三元」として挙げているのは、FE 16-35mm F2.8 GM、FE 24-70mm F2.8 GM II、FE 70-200mm F2.8 GM OSS II の3本です。",
  "ニコンの Z マウントで同じ組み合わせにあたるのは 14-24mm・24-70mm・70-200mm の f/2.8 です。仕様表の質量を合計すると約2.3kgになります（望遠は三脚座リングなしの値・当サイトの計算）。",
  "開放F2.8はF4に比べて多くの光を取り込めます。その一方で、ニコンの標準ズームで比べると、f/2.8 は約675g、f/4 は約500gで、f/2.8 のほうが約175g重くなります。"
];

const STEPS = [
  {
    "t": "レンズ名の開放F値を確認する",
    "d": "「F2.8」のように数字が1つだけのズームレンズは、どの焦点距離でも開放F値が同じです。「F4.5-5.6」のような表記は、ズーム位置によって開放F値が変わります（ソニー）。"
  },
  {
    "t": "焦点距離の範囲を確認する",
    "d": "16-35mm や 14-24mm は広角ズーム、24-70mm は標準ズーム、70-200mm は望遠ズームにあたります。"
  },
  {
    "t": "世代を表す表記を確認する",
    "d": "同じ焦点距離と開放F値でも、末尾に「II」が付く後継モデルがあります。売却や購入の際は、型名（SEL2470GM2 など）まで確認すると取り違えを防げます。"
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
    "href": "/guide/koubairitsu-zoom/",
    "t": "高倍率ズームレンズとは",
    "d": "5本の倍率・質量・開放F値の比較"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "3社の公開価格を同じレンズで比較"
  },
  {
    "href": "/guide/bouen-lens/",
    "t": "望遠レンズの買取",
    "d": "焦点距離別の実績と公開価格"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "収差を補正する仕組みと製法"
  }
];

const FAQS = [
  {
    "q": "大三元レンズとは何ですか？",
    "a": "開放F値2.8の広角・標準・望遠ズームレンズ3本を指す呼び方です。ソニーは公式のレンズ紹介ページで、FE 16-35mm F2.8 GM、FE 24-70mm F2.8 GM II、FE 70-200mm F2.8 GM OSS II を「定番の大三元」と表記しています。"
  },
  {
    "q": "大三元レンズの重さはどれくらいですか？",
    "a": "ソニーの3本は約680g・約695g・約1,045g（三脚座別）で、合計は約2,420gです。ニコン Z マウントの f/2.8 ズーム3本は、望遠の三脚座リングを外した値で合計約2,323gです（仕様表の値を当サイトで合計）。"
  },
  {
    "q": "F2.8通しとはどういう意味ですか？",
    "a": "ズームしても開放F値が2.8のまま変わらないことです。ソニーは、E 16-55mm F2.8 G を例に、どの焦点距離で使用してもF値は2.8と説明しています。"
  },
  {
    "q": "大三元レンズはAPS-Cのカメラでも使えますか？",
    "a": "マウントが合えば装着できますが、写る範囲は狭くなります。ソニーの仕様表では、FE 24-70mm F2.8 GM II をAPS-Cサイズのカメラに付けたときの焦点距離イメージを36-105mm相当としています。"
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

export default function GuideDaisangenLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "大三元レンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">F2.8 ZOOM TRIO</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          大三元レンズとは？開放F2.8の広角・標準・望遠ズーム3本の仕様とF4ズームとの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          「大三元レンズ」と呼ばれる3本の組み合わせと、各レンズの焦点距離・質量・大きさを、ソニーとニコンの公式サイトの記載から整理しました。同じ焦点距離のF4ズームとの差も仕様表の値で比較しています。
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
          <h2 className="section-title mb-2">大三元にあたるレンズかどうかを確認する手順</h2>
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
