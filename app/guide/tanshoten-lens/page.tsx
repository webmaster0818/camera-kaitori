import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "単焦点レンズとは？ズームレンズとの違い・メリットと注意点、35mm・50mm・85mmの仕様比較（ニコン・ソニー）【2026年12月15日確認】";
const DESC = "単焦点レンズとは、焦点距離が1つに固定されたレンズです。開放F値が小さい明るいレンズが多く、大きなボケや暗い場所での撮影に向きます。画角を変えるには撮影者が動く必要があります。ニコン・ソニーの公式の説明と、35mm・50mm・85mmの仕様表の値を整理しました。";
const PATH = "/guide/tanshoten-lens/";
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
    "name": "ソニー サポート「ズームレンズと単焦点レンズ」",
    "url": "https://support.sony.jp/electronics/support/articles/00364766"
  },
  {
    "name": "ニコン レンズレッスン Lesson2「単焦点レンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson02.html"
  },
  {
    "name": "ニコン レンズレッスン Lesson3「個性豊かなレンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson03.html"
  },
  {
    "name": "ニコン NICO STOP「カメラ初心者のためのレンズ選び」",
    "url": "https://nij.nikon.com/nicostop/entry/camera_guide/item/2022/03/22/2"
  },
  {
    "name": "ニコン NIKKOR Z 35mm f/1.8 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_35mm_f18_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 50mm f/1.8 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_50mm_f18_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 85mm f/1.8 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_85mm_f18_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/4 S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-70mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/2.8 S II 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_24-70mm_f28_s_2/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "単焦点レンズとズームレンズの違い",
    "lead": "ニコンとソニーの公式サイトの説明を項目ごとに整理しました。",
    "head": [
      "項目",
      "単焦点レンズ",
      "ズームレンズ"
    ],
    "rows": [
      [
        "焦点距離",
        "1つに固定",
        "一定の範囲で変更できる"
      ],
      [
        "レンズ名の表記",
        "50mm のように数字が1つ",
        "18-135mm のように範囲で表記"
      ],
      [
        "開放F値",
        "小さい（明るい）レンズが多い",
        "ズーム位置によって変わるレンズと、固定のレンズがある"
      ],
      [
        "画角の変え方",
        "撮影者が前後に動く",
        "その場でズームする"
      ],
      [
        "ソニーが挙げる向いた場面",
        "ぼけを活かした表現（イルミネーション・花）、テーブルフォトなど室内の撮影",
        "旅行など持ち物を減らしたい場合、花火大会や運動会など移動が難しい撮影"
      ]
    ]
  },
  {
    "h2": "35mm・50mm・85mmの単焦点レンズと標準ズームの仕様",
    "lead": "ニコン Z マウントのレンズを、製品ページの仕様表の値で比べたものです。",
    "head": [
      "レンズ",
      "開放F値",
      "画角（FX）",
      "最短撮影距離",
      "質量"
    ],
    "rows": [
      [
        "NIKKOR Z 35mm f/1.8 S（単焦点）",
        "1.8",
        "63°",
        "0.25m",
        "約370g"
      ],
      [
        "NIKKOR Z 50mm f/1.8 S（単焦点）",
        "1.8",
        "47°",
        "0.4m",
        "約415g"
      ],
      [
        "NIKKOR Z 85mm f/1.8 S（単焦点）",
        "1.8",
        "28°30′",
        "0.8m",
        "約470g"
      ],
      [
        "NIKKOR Z 24-70mm f/4 S（ズーム）",
        "4",
        "84°-34°20′",
        "0.3m",
        "約500g"
      ],
      [
        "NIKKOR Z 24-70mm f/2.8 S II（ズーム）",
        "2.8",
        "84°-34°20′",
        "0.24m〜0.33m（焦点距離で異なる）",
        "約675g"
      ]
    ],
    "note": "※ 単焦点3本の質量を合計すると約1,255gです（当サイトの計算）。1本の重さは標準ズームより軽くても、本数をそろえると標準ズーム1本より重くなります。"
  },
  {
    "h2": "単焦点レンズのメリットと注意点",
    "lead": "メーカーの説明にある特徴です。",
    "head": [
      "区分",
      "内容",
      "出典"
    ],
    "rows": [
      [
        "メリット",
        "絞り値を小さくでき、大きくボケた写真が撮れる",
        "ニコン"
      ],
      [
        "メリット",
        "多くの光を取り込めるため、シャッタースピードを速くでき、ISO感度を必要以上に上げずに済む",
        "ニコン"
      ],
      [
        "メリット",
        "室内や暗いシーンでも、手ブレやノイズを抑えて撮影できる",
        "ソニー"
      ],
      [
        "注意点",
        "画角を変えるために自分が動く必要がある",
        "ソニー"
      ],
      [
        "注意点",
        "開放F値が小さいレンズほど、サイズが大きく価格も高い傾向にある",
        "ニコン"
      ]
    ]
  }
];

const SUMMARY = [
  "単焦点レンズとは、焦点距離が固定されているレンズです（ソニー）。ズームレンズは焦点距離を変更できるレンズです。",
  "レンズ名の焦点距離が「50mm」のように1つだけなら単焦点レンズ、「16-50mm」のように範囲で書かれていればズームレンズです（ニコン）。",
  "単焦点レンズは開放F値が小さい明るいレンズが多く、大きくボケた写真を撮りやすいほか、暗い場所でもシャッタースピードを速く設定しやすくなります（ニコン）。",
  "画角を変えるには撮影者が動く必要があります（ソニー）。撮影場所を移動しにくい場面では、ズームレンズのほうが適しています。"
];

const STEPS = [
  {
    "t": "カメラのセンサーサイズを確認する",
    "d": "同じ50mmでも、APS-Cサイズのカメラではフルサイズの75mmくらいのレンズと同じ範囲が写ります（ニコン）。"
  },
  {
    "t": "写したい範囲から焦点距離を選ぶ",
    "d": "ニコンは、フルサイズの場合、35mmくらいまでを広角、70mmくらいからを望遠、その間を標準とする目安を示しています。"
  },
  {
    "t": "手持ちのズームレンズで画角を試す",
    "d": "ズームを35mm・50mmなどの位置に合わせたまま撮影すると、その焦点距離の単焦点レンズで写る範囲を購入前に確認できます。"
  },
  {
    "t": "最短撮影距離を確認する",
    "d": "最短撮影距離はレンズ名ではわかりません。料理や小物を近くから撮る場合は、仕様表で確認します。"
  }
];

const LINKS = [
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {
    "href": "/guide/koubairitsu-zoom/",
    "t": "高倍率ズームレンズとは",
    "d": "5本の倍率・質量・開放F値の比較"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いと公式の画角"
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
    "href": "/guide/macro-lens/",
    "t": "マクロレンズとは",
    "d": "9本の最大撮影倍率と最短撮影距離"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "収差を補正する仕組みと製法"
  },
  {"href": "/guide/double-gauss/", "t": "ダブルガウスとは", "d": "絞りをはさんだ対称形の構成"}
];

const FAQS = [
  {
    "q": "単焦点レンズとは何ですか？",
    "a": "焦点距離が1つに固定されたレンズです。ズームはできませんが、開放F値が小さい明るいレンズが多く、ボケを活かした撮影に向いています（ニコン・ソニー）。"
  },
  {
    "q": "単焦点レンズとズームレンズはどう見分けますか？",
    "a": "レンズ名の焦点距離で見分けます。「28mm」のように数字が1つなら単焦点レンズ、「16-50mm」のように範囲で書かれていればズームレンズです（ニコン）。"
  },
  {
    "q": "単焦点レンズは初心者にも向いていますか？",
    "a": "ソニーは、被写体との距離感や構図を考える習慣がつくとして、撮影スキルを上達させたい初心者にもすすめています。ズームできないため、動きにくい場所での撮影には注意が必要です。"
  },
  {
    "q": "マクロレンズは単焦点レンズですか？",
    "a": "ソニーは、マクロレンズも単焦点レンズの一種としています。ニコンは同種のレンズをマイクロレンズと呼び、クローズアップ撮影ができる単焦点レンズと説明しています。"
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

export default function GuideTanshotenLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "単焦点レンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PRIME LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          単焦点レンズとは？ズームレンズとの違いと、35mm・50mm・85mmの仕様比較
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          単焦点レンズの意味とズームレンズとの違い、メリットと注意点を、ニコンとソニーの公式サイトの説明から整理しました。ニコン Z マウントの単焦点レンズ3本と標準ズーム2本の仕様も比較しています。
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
          <h2 className="section-title mb-2">単焦点レンズの焦点距離を選ぶ手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。写り方は撮影条件によって異なります。最新の仕様は各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
