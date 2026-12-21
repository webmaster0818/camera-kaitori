import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "クイックリターンミラーとは？一眼レフの鏡が瞬時に戻る仕組みと歴史・動作の確認【2026年12月17日確認】";
const DESC = "クイックリターンミラーは、一眼レフの鏡を撮影の直後に自動で元の位置へ戻す機構です。なかった時代の一眼レフとの違い、国産で初めて採用したアサヒフレックスIIB、ニコンFの動作の順番を国立科学博物館の報告書で確認しました。";
const PATH = "/guide/quick-return-mirror/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.365・367〜368・374〜376・378・381〜382（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "ミラーの動き方の違い",
    "lead": "報告書に登場する機種を、撮影後の見え方で分けました。",
    "head": [
      "方式",
      "撮影後のファインダー",
      "機種の例"
    ],
    "rows": [
      [
        "巻き上げで戻る",
        "次のコマへ巻くまで暗い",
        "キネエキザクタ"
      ],
      [
        "セミクイックリターン",
        "シャッターボタンから指を離すと戻る",
        "アサヒフレックスI型"
      ],
      [
        "クイックリターン",
        "シャッターが閉じると自動で戻る",
        "アサヒフレックスIIB、ニコン F、キヤノンフレックス"
      ],
      [
        "固定式（ペリクルミラー）",
        "撮影中も見える",
        "高速撮影用などの特殊なカメラ"
      ]
    ],
    "note": "※ 固定式は光の一部だけを通す鏡を使うため、撮影に使える光が減ります。報告書では「ペリクルミラー」と表記されています。"
  },
  {
    "h2": "ニコン F のミラーと幕の動く順番",
    "lead": "1回の撮影で起きる動きを、報告書の解説から順に整理しました。",
    "head": [
      "順番",
      "動き"
    ],
    "rows": [
      [
        "1",
        "シャッターボタンを押すと、ばねの力で鏡が上がる"
      ],
      [
        "2",
        "鏡が上がると、シャッターの先幕が動いて光が当たり始める"
      ],
      [
        "3",
        "後幕が走り、光をさえぎる"
      ],
      [
        "4",
        "後幕の動きが伝わって留め具が外れ、同じばねの力で鏡が下がる"
      ],
      [
        "5",
        "巻き上げレバーを回すと、次の撮影の準備が整う"
      ]
    ]
  },
  {
    "h2": "採用をめぐる出来事",
    "lead": "鏡を戻す仕組みは、メーカーの間の争いにもなりました。",
    "head": [
      "項目",
      "内容"
    ],
    "rows": [
      [
        "旭光学",
        "アサヒフレックスIIBの仕組みを、実用新案として権利化"
      ],
      [
        "日本光学",
        "ニコン F の発売後に旭光学と対立し、鏡の仕組みの設計を変更"
      ],
      [
        "決着",
        "旭光学が実用新案の使用を認め、日本光学が一定の金額を支払ったとされる（条件は公表されていない）"
      ]
    ]
  }
];

const SUMMARY = [
  "一眼レフは、レンズから入った光を鏡で上へ反射し、ファインダーに像を映しています。撮影のときは鏡がじゃまになるため、上へ退かせます。",
  "クイックリターンミラーは、フィルムに光を当て終わった直後に、この鏡を自動で戻す仕組みです。ファインダーが暗くなる時間を短くできます。",
  "この仕組みがない一眼レフでは、フィルムを巻き上げるまで暗いままの機種もあります。故障とは限りません。",
  "日本で初めて採用した一眼レフは、旭光学のアサヒフレックスIIBです。世界では、1947年に少数が作られたハンガリーのデュフレックスが先に搭載していました。"
];

const STEPS = [
  {
    "t": "巻き上げてから、のぞく",
    "d": "ファインダーが真っ暗なら、巻き上げレバーを止まる位置まで静かに回します。像が見えれば、巻き上げで鏡が戻る機種の可能性があります。"
  },
  {
    "t": "ミラーアップの操作部を探す",
    "d": "鏡を上げたままにするレバーが付いた機種があります。レバーが上げた状態になっていないかを確かめます。"
  },
  {
    "t": "レンズを外して正面から見る",
    "d": "シャッターを切り、鏡が上がってすぐ下りるかを見ます。途中で止まる、下りきらない場合は、その様子を記録します。"
  },
  {
    "t": "鏡には触れない",
    "d": "一眼レフの鏡は、表面に反射の膜がある部品です。指や布でふかず、汚れや曇りは写真で伝えます。"
  },
  {
    "t": "電池を確かめる",
    "d": "電池でシャッターを動かす機種は、電池が切れると鏡が上がったまま止まることがあります。新しい電池で動きを確かめてください。"
  }
];

const LINKS = [
  {
    "href": "/guide/jidou-shibori/",
    "t": "自動絞りとは",
    "d": "撮影後に絞りが開放へ戻る仕組み"
  },
  {
    "href": "/guide/focusing-screen/",
    "t": "フォーカシングスクリーンとは",
    "d": "マット面・スプリットの見え方の違い"
  },
  {
    "href": "/guide/pentaprism/",
    "t": "ペンタプリズムとは",
    "d": "ペンタミラー・ウエストレベルとの違い"
  },
  {
    "href": "/guide/focal-plane-shutter/",
    "t": "フォーカルプレーンシャッターとは",
    "d": "布幕と金属羽根の違い"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/guide/film-camera-denchi/",
    "t": "フィルムカメラの電池の種類",
    "d": "LR44・SR44・CRの違い"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラの売却",
    "d": "状態の申告方法と受付条件"
  },
  {"href": "/guide/retrofocus/", "t": "レトロフォーカスとは", "d": "一眼レフの広角レンズの構成"}
];

const FAQS = [
  {
    "q": "撮影した瞬間に暗くなるのは故障ですか？",
    "a": "正常な動きです。鏡が上がっている間は、ファインダーに光が届きません。すぐに見えるようになれば問題ありません。"
  },
  {
    "q": "ミラーアップとは何ですか？",
    "a": "撮影の前に鏡を上げておく機能です。ニコン F では、後ろの端がフィルムに近い魚眼レンズや超広角レンズを取り付けるために設けられました。"
  },
  {
    "q": "ミラーレスカメラにもありますか？",
    "a": "ありません。ミラーレスカメラは、鏡を使わずにセンサーの映像を画面に表示します。"
  },
  {
    "q": "ミラーが上がったままの一眼レフは売れますか？",
    "a": "故障品の受け付けは買取店によって異なります。電池を替えたか、巻き上げができるかを添えて、申し込み前に確認してください。"
  },
  {
    "q": "アサヒフレックスIIBは世界初ではないのですか？",
    "a": "古い本には世界初と書いたものがあります。報告書は、のちに知られたデュフレックスが先だったと説明しています。"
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

export default function GuideQuickReturnMirrorPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "クイックリターンミラーとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">QUICK RETURN MIRROR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          クイックリターンミラーとは？一眼レフの鏡が瞬時に戻る仕組みと歴史
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          一眼レフで撮影するとファインダーが一瞬だけ暗くなる理由と、すぐに元へ戻る仕組みを説明します。古い一眼レフで「撮ったあと真っ暗なまま」になるときの見分け方も掲載しています。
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
          <h2 className="section-title mb-2">古い一眼レフのミラーを確認する手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。報告書のアサヒフレックスIIBの発売年は、記載箇所によって異なるため、掲載していません。
        </p>
      </article>
    </>
  );
}
