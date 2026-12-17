import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "レンズシャッターとは？仕組み・3つの位置と長所、搭載カメラの見分け方【2026年12月17日確認】";
const DESC = "レンズシャッターは、レンズのすぐ近くで複数の羽根を開閉し、光を当てる時間を決める部品です。置く位置による3つの呼び方、フラッシュに強い理由、国産第1号の「マグナ」や搭載カメラの例を国立科学博物館の報告書で確認しました。";
const PATH = "/guide/lens-shutter/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.329〜330・336〜337・370〜372（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "シャッターを置く位置と呼び方",
    "lead": "報告書は、撮影レンズに対する位置で3つに分けています。",
    "head": [
      "呼び方",
      "位置",
      "補足"
    ],
    "rows": [
      [
        "ビフォア・ザ・レンズシャッター",
        "レンズの前",
        "羽根が外側から見える"
      ],
      [
        "ビトゥイン・ザ・レンズシャッター",
        "レンズ群の間",
        "通常、レンズシャッターといえばこの形を指す"
      ],
      [
        "ビハインド・ザ・レンズシャッター",
        "レンズの後ろ",
        "レンズ越しに奥の羽根が見える"
      ]
    ],
    "note": "※ 補足の列のうち、羽根の見え方は当サイトが位置関係から整理したものです。"
  },
  {
    "h2": "日本のレンズシャッターの歩み",
    "lead": "時計の会社が精密加工の技術を生かし、シャッターの生産に加わりました。",
    "head": [
      "時期",
      "出来事"
    ],
    "rows": [
      [
        "1881年",
        "ドイツのチョッケが、2枚の羽根が両側へ同時に開く形式を発明"
      ],
      [
        "1930年",
        "精工舎がドイツ製を手本に、国産初の「マグナ」を開発"
      ],
      [
        "1946年",
        "小林精機製作所の一部門が試作品を完成。のちのコパルにつながる"
      ],
      [
        "1950年ごろ",
        "シチズンもレンズシャッターを開発"
      ],
      [
        "1958年",
        "精工舎が独自技術の「#00 SEIKOSHA-SLV」を開発"
      ]
    ]
  },
  {
    "h2": "一眼レフに組み込むと複雑になる理由",
    "lead": "一眼レフは、撮影の前に像を見るため、シャッターを開けておく必要があります。1953年発売のコンタフレックスなどで必要になった動作を順に示します。",
    "head": [
      "順番",
      "レンズシャッター式の一眼レフの動作"
    ],
    "rows": [
      [
        "1",
        "シャッターボタンを押すと、開いていた羽根がいったん閉じる"
      ],
      [
        "2",
        "絞りが決めた値まで絞られ、ミラーと遮光板が退く"
      ],
      [
        "3",
        "羽根が開き、決めた時間が過ぎると閉じる（この間に撮影される）"
      ],
      [
        "4",
        "絞りと遮光板が元に戻り、ミラーが下がる"
      ]
    ],
    "note": "※ 国産では東京光学がトプコン PR（1959年）、ウィンクミラーS（1963年）を発売しました。ウィンクミラーSは、レンズを丸ごと交換できます。"
  }
];

const SUMMARY = [
  "レンズシャッターは、複数の羽根が同時に開いて閉じるシャッターです。現在のものは、レンズの間に置く形が一般的です。",
  "羽根が画面全体に一度に光を通すため、速いシャッターでもフラッシュを使えます。",
  "シャッター専門の会社が完成品を供給したため、カメラメーカーは開発の手間と費用を抑えられました。スプリングカメラ、二眼レフ、コンパクト機に広く使われています。",
  "国産で最初のレンズシャッターは、精工舎が1930年に開発した「マグナ」です。"
];

const STEPS = [
  {
    "t": "フィルムの有無を調べる",
    "d": "巻き上げたときに巻き戻しノブが回れば、フィルムが入っている可能性があります。裏蓋は開けず、そのまま買取店へ伝えます。"
  },
  {
    "t": "レンズの正面から羽根を見る",
    "d": "明るい場所で正面からのぞき、羽根に油のにじみ、さび、ずれがないかを見ます。絞りの羽根は、シャッターの羽根とは別の部品です。"
  },
  {
    "t": "遅い速度から順に切る",
    "d": "1秒や1/2秒で切り、途中で止まらずに閉じるかを見ます。閉じない、開かない場合は、何度も繰り返さないでください。"
  },
  {
    "t": "セルフタイマーは無理に動かさない",
    "d": "古い機種では、セルフタイマーのレバーが途中で止まることがあります。動きが重いときは操作をやめ、未確認と伝えます。"
  },
  {
    "t": "シャッターの銘板を控える",
    "d": "レンズの周囲に、COPAL や SEIKOSHA などの文字があれば書き写します。年代や型を調べる手がかりになります。"
  }
];

const LINKS = [
  {
    "href": "/guide/focal-plane-shutter/",
    "t": "フォーカルプレーンシャッターとは",
    "d": "布幕と金属羽根の違い"
  },
  {
    "href": "/guide/jabara-camera/",
    "t": "蛇腹カメラとは",
    "d": "スプリングカメラとの違いと扱い方"
  },
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "レンズが2つある理由"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "メーカー修理の受付状況"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "売る前に確認する7つのポイント"
  }
];

const FAQS = [
  {
    "q": "レンズシャッターとフォーカルプレーンシャッターの違いは何ですか？",
    "a": "置く場所が違います。レンズシャッターはレンズの近く、フォーカルプレーンシャッターはフィルムやセンサーの直前です。比較表はフォーカルプレーンシャッターのページに掲載しています。"
  },
  {
    "q": "羽根に油が付いていると、どうなりますか？",
    "a": "羽根どうしが貼り付き、開閉が遅くなる、途中で止まるといった症状につながります。自分で分解せず、見えた状態を申告してください。"
  },
  {
    "q": "レンズシャッターのカメラはレンズを交換できますか？",
    "a": "機種によって異なります。報告書は、レンズの中にシャッターを置く一眼レフはレンズ交換の機能と相性がよくなかったと説明しています。そのなかで、コンタフレックスには前側のレンズだけを替える形式があり、トプコン・ウィンクミラーSはレンズを丸ごと交換できます。"
  },
  {
    "q": "ライカにもレンズシャッターの機種はありますか？",
    "a": "あります。ライカI型のうちB型と呼ばれる機種です。バルナック型のライカは、この機種を除いて布幕のフォーカルプレーンシャッターを使います。"
  },
  {
    "q": "シャッターが開いたままの一眼レフは故障ですか？",
    "a": "レンズシャッター式の一眼レフでは、のぞくために開いているのが通常の状態です。機種名を調べてから判断してください。"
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

export default function GuideLensShutterPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "レンズシャッターとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LENS SHUTTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          レンズシャッターとは？仕組みと3つの位置、長所・短所と搭載カメラの見分け方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          二眼レフやコンパクトカメラのレンズをのぞくと見える、薄い羽根の働きを説明します。羽根の動きを確かめる手順と、一眼レフでの使われ方も掲載しています。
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
          <h2 className="section-title mb-2">レンズシャッター機の動作を確認する手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順と、羽根の油に関する説明は当サイトが補足したものです。社名は当時の名称です。
        </p>
      </article>
    </>
  );
}
