import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "測光方式とは？平均・中央重点・スポット・分割測光の違いと、一眼レフのTTL測光の歴史【2026年12月22日確認】";
const DESC = "カメラの測光方式（平均測光・中央重点測光・部分測光・スポット測光・分割測光）の違いと、レンズを通った光を測るTTL測光が一眼レフに広まった経緯を、国立科学博物館の報告書で確認しました。1963年のトプコン RE スーパー、1983年のニコン FA の多分割測光などを年表にしています。";
const PATH = "/guide/sokkou-houshiki/";
const PAGE_DATE = "2026-12-22";
const CHECKED = "2026年12月22日";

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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.391〜395（6.2 自動露出）（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "測光方式の違い",
    "lead": "報告書に出てくる測光方式を、画面のどこを測るかで整理しました。",
    "head": [
      "測光方式",
      "測る範囲・考え方",
      "報告書に記載された例"
    ],
    "rows": [
      [
        "平均測光",
        "画面全体を平均的に測る",
        "ペンタックス SP（1964年）。接眼レンズの両脇からスクリーンの像を測るため、スポット測光では中央のマイクロプリズムの影響で誤差が出ることから採用"
      ],
      [
        "中央重点測光",
        "中央付近の明るさを重く見る。主な被写体は中央付近にあることが多く、使う人の意図どおりになりやすいため",
        "平均測光の後に主流になった方式"
      ],
      [
        "部分測光",
        "画面の一部を測る。画面の周辺は測れない",
        "キヤノン F-1。スクリーンの近くの半透過部で分けた光を測る"
      ],
      [
        "スポット測光",
        "受光素子のある一部分だけを測る",
        "ペンタックス・スポットマチックの試作品（1960年のフォトキナに展示。量産されず）"
      ],
      [
        "分割測光・多分割測光",
        "画面をいくつかに分けて別々に測り、計算で露出を決める",
        "ミノルタ SRT101（1966年・2つの受光素子）、ニコン FA（1983年・5分割）、ニコン F5（1996年・1005分割）"
      ]
    ],
    "note": "※ 携帯型の露出計で使われる入射光式・反射光式とスポット測光は、露出計のページで説明しています。"
  },
  {
    "h2": "一眼レフの測光にかかわる出来事",
    "lead": "報告書に記載された出来事を、年の順に並べました。TTL測光は、レンズを通った光を測る方式です。",
    "head": [
      "年",
      "出来事"
    ],
    "rows": [
      [
        "1963年",
        "トプコン RE スーパーが、量産された一眼レフとして初めてTTL測光を可能にした。受光素子はミラーの裏側にあり、TTL測光という言葉もこの機種からとされる"
      ],
      [
        "1964年",
        "ペンタックス SP が発売。TTL測光の2番手で、平均測光を採用"
      ],
      [
        "1966年",
        "ミノルタ SRT101 が、CLC測光と呼ぶ分割測光を採用。画面の上部と下部を別の受光素子で重点的に測り、太陽光のような極端に明るい光に引きずられにくくした"
      ],
      [
        "1967年",
        "ライカフレックス SL。メインミラーの裏のサブミラーで光をカメラの底へ導いて測る"
      ],
      [
        "1971年",
        "ライカ M5 が、ライカ M シリーズで初めてTTL測光を可能にした。シャッターの直前に受光素子を出し入れする"
      ],
      [
        "1975年",
        "オリンパス OM-2。シャッター幕に印刷した白い点の反射光を測るダイレクト測光の元祖。フラッシュ光のTTL調光もこの機種が元祖とされる"
      ],
      [
        "1983年",
        "ニコン FA が、画面を5つに分けて測る多分割測光（マルチパターン測光）を搭載。約2万枚の撮影データを分析して計算方法を作ったとされる"
      ],
      [
        "1996年",
        "ニコン F5 が、1005分割の受光素子を搭載"
      ]
    ],
    "note": "※ 報告書は、分割測光の元祖はニコン FA ではなく、ミノルタ SRT101 であると説明しています。"
  }
];

const SUMMARY = [
  "測光方式は、画面のどの範囲の明るさを測って露出を決めるかの違いです。報告書には、平均測光・中央重点測光・部分測光・スポット測光・分割測光が出てきます。",
  "量産された一眼レフで初めてレンズを通った光を測るTTL測光を可能にしたのは、1963年発売のトプコン RE スーパーです。",
  "TTL測光の初期は画面全体を平均的に測る平均測光で、その後は中央付近を重く見る中央重点測光が主流になりました。",
  "画面を分けて測る分割測光の元祖は1966年のミノルタ SRT101 で、1983年のニコン FA は5分割、1996年のニコン F5 は1005分割に進みました。今のミラーレスカメラでは、撮像素子そのものを測光に使えます。"
];

const STEPS = [
  {
    "t": "露出計が動くかを確かめる",
    "d": "電池を入れて、ファインダー内の針や表示が明るさに合わせて動くかを見ます。電池の種類は、電池室のふたや説明書で確かめます。"
  },
  {
    "t": "機種名と測光方式を控える",
    "d": "機種名を書き写し、説明書が残っていれば測光方式のページと一緒に用意します。同じシリーズでも、型によって測光方式が異なるものがあります。"
  },
  {
    "t": "受光部の周りの状態を記録する",
    "d": "スクリーンの汚れやミラーの曇りは、測光の結果にも影響します。気になる点は写真で残しておきます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "露出計が動かないカメラの受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケとの関係"
  },
  {
    "href": "/guide/jidou-shibori/",
    "t": "自動絞りとは",
    "d": "開放測光と絞込み測光の違い"
  },
  {
    "href": "/guide/quick-return-mirror/",
    "t": "クイックリターンミラーとは",
    "d": "鏡が戻る仕組み"
  },
  {
    "href": "/guide/film-camera-denchi/",
    "t": "フィルムカメラの電池",
    "d": "露出計を動かす電池の確認"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "状態の見方"
  }
];

const FAQS = [
  {
    "q": "TTL測光とは何ですか？",
    "a": "撮影するレンズを通った光を、カメラの中で測る方式です。報告書によると、量産された一眼レフで初めてTTL測光を可能にしたのは1963年発売のトプコン RE スーパーで、TTL測光という言葉もこの機種からとされます。"
  },
  {
    "q": "中央重点測光が主流になった理由は何ですか？",
    "a": "主な被写体は画面の中央付近にあることが多く、そこを重く見ると使う人の意図どおりの露出になりやすいためと、報告書は説明しています。"
  },
  {
    "q": "分割測光はどのカメラが最初ですか？",
    "a": "報告書は、分割測光の元祖を1966年のミノルタ SRT101 としています。1983年のニコン FA の多分割測光は「世界初」と言われることもありましたが、元祖はミノルタ SRT101 であると記載されています。"
  },
  {
    "q": "スポット測光と部分測光は何が違いますか？",
    "a": "どちらも画面の一部を測る方式です。報告書では、受光素子のある一部分だけを測るものをスポット測光、キヤノン F-1 のように画面の周辺を測れない方式を部分測光と書き分けています。"
  },
  {
    "q": "今のミラーレスカメラはどうやって測っていますか？",
    "a": "報告書によると、今のミラーレスカメラでは撮像素子そのものを測光に使えるため、原理上、桁違いの分割数も可能になっています。"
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

export default function GuideSokkouHoushikiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "測光方式とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">METERING</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          測光方式とは？平均・中央重点・スポット・分割測光の違いと、一眼レフのTTL測光の歴史
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラの仕様表にある「中央重点測光」「スポット測光」「分割測光」などの測光方式の違いと、カメラの中で明るさを測る仕組みが広まった経緯を説明します。古い一眼レフを売る前に確かめておきたい点も掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">国立科学博物館の報告書からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">古い一眼レフを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。個別の機種の測光方式は、各メーカーの資料や説明書で確認してください。
        </p>
      </article>
    </>
  );
}
