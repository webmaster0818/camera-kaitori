import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "自動絞りとは？半自動絞り・完全自動絞りの違いと、開放測光・絞込み測光の関係【2026年12月22日確認】";
const DESC = "一眼レフの自動絞りは、ピント合わせのときは絞りを開いたままにし、撮影の瞬間だけ設定した絞り値まで絞る仕組みです。半自動絞りと完全自動絞りの違い、開放測光・絞込み測光との関係、国産一眼レフでの採用の経緯を、国立科学博物館の報告書で確認しました。";
const PATH = "/guide/jidou-shibori/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.375〜378・381・394〜395（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "半自動絞りと完全自動絞りの違い",
    "lead": "報告書の説明を、撮影の前後で絞りがどうなるかで比べました。",
    "head": [
      "項目",
      "半自動絞り",
      "完全自動絞り"
    ],
    "rows": [
      [
        "ピント合わせのとき",
        "開放（あらかじめ開放にチャージしておく）",
        "開放"
      ],
      [
        "撮影の瞬間",
        "設定した絞り値まで絞り込まれる",
        "設定した絞り値まで絞り込まれる"
      ],
      [
        "撮影の後",
        "絞り込まれたまま。手で開放に戻すか、次のフィルム巻上げで戻る",
        "すぐに開放に戻る"
      ],
      [
        "報告書に記載された例",
        "トプコン R（1957年11月・交換レンズ8本のうち3本）、ミノルタ SR-2（1958年10月・巻上げで戻る）",
        "トプコン R II（1960年7月）、ニコン F（1959年）、ズノー（1958年）"
      ]
    ],
    "note": "※ 報告書は、撮影後も絞り込まれたままで、ファインダーの像が暗いままになることを半自動絞りの改善点として挙げています。"
  },
  {
    "h2": "絞込み測光と開放測光の違い",
    "lead": "カメラの中で明るさを測るTTL測光では、絞りの状態が測る値に影響します。報告書の説明を比べました。",
    "head": [
      "項目",
      "絞込み測光",
      "開放測光"
    ],
    "rows": [
      [
        "測るときの絞り",
        "測るときだけ、設定した絞り値まで絞り込む",
        "開放のまま測る"
      ],
      [
        "露出の求め方",
        "撮影時と同じ状態で測る",
        "開放の絞り値と設定した絞り値の差（絞込み段数）の分を、あとで補正する"
      ],
      [
        "長所と短所",
        "精度は高いが、測るたびに絞り込むのが煩わしい",
        "完全自動絞りと相性がよいが、レンズの絞り情報をカメラに伝える仕組みが必要"
      ],
      [
        "報告書に記載された例",
        "—",
        "トプコン RE スーパー（初めて採用）、ニコマート FTn（1967年・絞りリングを1往復させて開放絞り値を伝える）、キヤノン F-1（1971年・FDマウント）"
      ]
    ]
  }
];

const SUMMARY = [
  "一眼レフはファインダーでレンズを通った像を見るため、絞りを開いたままのほうが明るく見えます。自動絞りは、撮影の瞬間だけ設定した絞り値まで絞る仕組みです。",
  "半自動絞りは撮影後も絞り込まれたままで、手で戻すか次の巻上げで戻ります。完全自動絞りは、撮影が終わるとすぐ開放に戻ります。",
  "国産では、1957年11月発売のトプコン R の交換レンズ3本が半自動絞りを採用し、1960年7月のトプコン R II で完全自動絞りになりました。1959年のニコン F は、完全自動絞りとクイックリターンミラーを備えていました。",
  "絞りを開いたまま明るさを測る開放測光は、トプコン RE スーパーが初めて採用しました。ほかのメーカーは、レンズの絞り情報をカメラに伝える仕組みを工夫して後に続きました。"
];

const STEPS = [
  {
    "t": "マウントを控える",
    "d": "銘板の名称・焦点距離・F値を書き写し、どのカメラ用のマウントかを確かめます。同じマウントでも、自動絞りのための部品の有無が異なるものがあります。"
  },
  {
    "t": "絞りが動くかを確かめる",
    "d": "レンズ後部の絞りレバーを動かしたときに、絞り羽根が開いたり閉じたりするかを見ます。動きが遅いときは、その様子も申告できるように控えておきます。"
  },
  {
    "t": "マウント周りの部品を記録する",
    "d": "絞りの情報を伝えるレバーや爪が曲がっていないかを確かめ、写真で残しておきます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "絞りが動かないレンズや古いマウントのレンズの受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/sokkou-houshiki/",
    "t": "測光方式とは",
    "d": "平均・中央重点・スポット・分割測光"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "開放F値の見方"
  },
  {
    "href": "/guide/quick-return-mirror/",
    "t": "クイックリターンミラーとは",
    "d": "撮影後に鏡が戻る仕組み"
  },
  {
    "href": "/mount/m42/",
    "t": "M42マウントのレンズ買取",
    "d": "スクリューマウントの見分け方"
  },
  {
    "href": "/mount/f-mount/",
    "t": "ニコンFマウントのレンズ買取",
    "d": "絞り連動の確認"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  }
];

const FAQS = [
  {
    "q": "自動絞りはなぜ必要なのですか？",
    "a": "一眼レフはレンズを通った像をファインダーで見るため、絞り込んだままでは像が暗くなります。自動絞りは、ピント合わせの間は開放のままにし、撮影の瞬間だけ設定した絞り値まで絞るための仕組みです。"
  },
  {
    "q": "半自動絞りのレンズは、撮影後どうなりますか？",
    "a": "絞り込まれたままになります。報告書によると、トプコン R の半自動絞りは手で開放に戻す必要があり、ミノルタ SR-2 では次のフィルム巻上げで戻る方式でした。"
  },
  {
    "q": "完全自動絞りを早く実現した一眼レフはどれですか？",
    "a": "報告書は、1958年のズノーが完全自動絞りを搭載していたこと、1959年のニコン F が完全自動絞りとクイックリターンミラーを備えていたことを記載しています。ズノーは動作が遅くシャッターに間に合わない事故もあったとされます。"
  },
  {
    "q": "開放測光と絞込み測光はどちらが正確ですか？",
    "a": "報告書は、絞込み測光は撮影時と同じ状態で測るため精度が高い一方、測るたびに絞り込むのが煩わしいと説明しています。開放測光は、絞込み段数の分をあとで補正する方式です。"
  },
  {
    "q": "ニコンの「カニの爪」とは何ですか？",
    "a": "ニコンのレンズの絞りリングに付いた連動爪の通称です。報告書によると、1967年のニコマート FTn では、レンズを付けたときに絞りリングを1往復させると、この爪を通じて開放絞り値がカメラに伝わる仕組みでした。"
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

export default function GuideJidouShiboriPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "自動絞りとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">AUTOMATIC APERTURE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          自動絞りとは？半自動絞り・完全自動絞りの違いと、開放測光・絞込み測光の関係
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          古い一眼レフや交換レンズの説明に出てくる「自動絞り」「半自動絞り」「開放測光」の意味と、一眼レフで必要になった理由を説明します。古いレンズを売る前に確かめておきたい点も掲載しています。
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
          <h2 className="section-title mb-2">古い一眼レフ用レンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。個別のレンズやカメラの絞りの方式は、各メーカーの資料や説明書で確認してください。
        </p>
      </article>
    </>
  );
}
