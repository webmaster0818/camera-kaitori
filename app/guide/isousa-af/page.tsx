import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "位相差AFとは？コントラストAFとの違いと仕組み、一眼レフのオートフォーカスの歴史【2026年12月17日確認】";
const DESC = "位相差AFは、レンズを通った光から2つの像を作り、その位置のずれでピントのずれの量と方向を調べる自動焦点の方式です。コントラストAF・距離計方式との違いと、1981年から1991年までの主なAF一眼レフを国立科学博物館の報告書で確認しました。";
const PATH = "/guide/isousa-af/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.414〜420（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "米国特許 3,875,401号 Focus detecting apparatus（Google Patents）",
    "url": "https://patents.google.com/patent/US3875401A/en"
  },
  {
    "name": "特許第6139960号「撮像装置およびその制御方法」（撮像面位相差検出方式の説明）（Google Patents）",
    "url": "https://patents.google.com/patent/JP6139960B2/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "オートフォーカスの3方式の比較",
    "lead": "報告書が主な方式として挙げる3つを整理しました。",
    "head": [
      "方式",
      "調べるもの",
      "長所",
      "短所"
    ],
    "rows": [
      [
        "位相差方式",
        "2つに分けた像の位置のずれ",
        "ずれの量と方向がわかる",
        "センサーまでの光の通り道に場所が必要"
      ],
      [
        "コントラスト方式",
        "像の明暗の差",
        "構造が単純で、精度も高くできる",
        "最も高い点をいったん行き過ぎて探す必要がある"
      ],
      [
        "距離計方式",
        "離れた2つの窓から見た像",
        "昔からある距離計の原理を使える",
        "撮影レンズと別の光を使うため一眼レフに向かない"
      ]
    ],
    "note": "※ 市販カメラで初めてAFを搭載したコニカ C35AF は、距離計方式です。"
  },
  {
    "h2": "AF一眼レフの主な出来事",
    "lead": "報告書に発売年月が記載されている製品を、年の順に並べました。",
    "head": [
      "発売",
      "製品",
      "特徴"
    ],
    "rows": [
      [
        "1981年2月",
        "リコー AFリケノン 50/F2",
        "レンズにセンサー・モーター・電池を内蔵"
      ],
      [
        "1981年11月",
        "ペンタックス ME-F",
        "カメラ側にセンサーを持つ初めてのAF一眼レフ"
      ],
      [
        "1982年3月",
        "キヤノン AL-1",
        "ピントの合う向きを知らせる機能のみ。レンズは手で回す"
      ],
      [
        "1983年4月",
        "ニコン F3AF",
        "ファインダーにセンサーと電池を内蔵"
      ],
      [
        "1985年2月",
        "ミノルタ α-7000",
        "センサーとレンズを動かすモーターをカメラ側に内蔵"
      ],
      [
        "1986年12月",
        "京セラ 230AF",
        "AF用に新しいマウントを採用"
      ],
      [
        "1987年3月",
        "ペンタックス SFX",
        "位相差方式。フラッシュを内蔵"
      ],
      [
        "1991年6月",
        "ミノルタ α-7xi",
        "ピントを測る点を4つに増加"
      ]
    ]
  },
  {
    "h2": "ミノルタとハネウェルの特許紛争",
    "lead": "α-7000の発売後、AFの特許をめぐる裁判が起きました。",
    "head": [
      "項目",
      "内容"
    ],
    "rows": [
      [
        "争われた特許の例",
        "米国特許 3,875,401号「焦点検出装置」。ハネウェル社が1973年7月に出願し、1975年4月に登録"
      ],
      [
        "提訴",
        "1987年4月にハネウェル社がミノルタを提訴"
      ],
      [
        "結果",
        "ミノルタ側の敗訴となり、約165億円を支払って和解"
      ]
    ],
    "note": "※ 特許の番号・出願日・登録日は Google Patents の記載、提訴と結果は国立科学博物館の報告書の記載です。"
  }
];

const SUMMARY = [
  "位相差AFは、レンズが作った像を一組の小さなレンズで2つに分け、センサー上の位置のずれを調べる方式です。ずれの向きと量から、レンズをどちらへどれだけ動かすかがわかります。",
  "コントラストAFは、像の明暗の差（コントラスト）が最も大きくなる位置を探す方式です。構造は単純ですが、レンズを動かしてみないとピントの前後がわかりません。",
  "一眼レフでは、初期の機種を除いて位相差AFが主流になりました。",
  "カメラの中にAFセンサーを持つ最初の一眼レフは、1981年11月発売のペンタックス ME-F です。この機種はコントラスト方式でした。"
];

const STEPS = [
  {
    "t": "AFとMFの切り替えを見る",
    "d": "本体やレンズのスイッチがAF側にあるかを確認します。MFのままでは、故障と見分けられません。"
  },
  {
    "t": "レンズと本体の組み合わせを確かめる",
    "d": "モーターが本体側にある機種と、レンズ側にある機種があります。対応しない組み合わせでは、正常でもAFが動かない場合があります。"
  },
  {
    "t": "明暗のはっきりしたものを狙う",
    "d": "文字の書かれた箱など、明暗の差と縦の線があるものにピントを合わせます。報告書は、初期の位相差AFではセンサーの向きの関係で、水平線のような被写体を測れなかったと説明しています。"
  },
  {
    "t": "近くと遠くを交互に狙う",
    "d": "行き来して止まらない、途中で引っかかる、音だけして動かない場合は、その様子を書き留めます。"
  },
  {
    "t": "電池室と接点を確認する",
    "d": "マウントの金色の接点が汚れていないか、電池室に液漏れの跡がないかを見ます。接点を削る手入れは避けてください。"
  }
];

const LINKS = [
  {
    "href": "/guide/tebure-hosei/",
    "t": "手ぶれ補正とは",
    "d": "電子式・光学式の違いと実用化の経緯"
  },
  {
    "href": "/guide/focusing-screen/",
    "t": "フォーカシングスクリーンとは",
    "d": "マット面・スプリットの見え方の違い"
  },
  {
    "href": "/maker/minolta/",
    "t": "ミノルタのカメラ買取",
    "d": "公開価格と買取実績"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている買取実績"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "衝撃・水・砂・結露の注意点"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラの売却",
    "d": "状態の申告方法と受付条件"
  }
];

const FAQS = [
  {
    "q": "位相差AFとコントラストAFはどちらが優れていますか？",
    "a": "一概には決められません。位相差AFは動かす向きがすぐにわかり、コントラストAFは構造が単純で精度を高くできます。"
  },
  {
    "q": "像面位相差AFとは何ですか？",
    "a": "撮影用のセンサー（撮像素子）から得た1対の信号の位相差を使い、ピントのずれの量を求める方式です。1つの画素の中の受光部を2つに分け、撮影用とAF用の信号を同時に取り出す構成が特許公報に記載されています（特許第6139960号）。"
  },
  {
    "q": "フォーカスエイドとは何ですか？",
    "a": "ピントの状態を表示で知らせる機能です。レンズは自動では動かないため、手でリングを回して合わせます。キヤノン AL-1 などが採用しました。"
  },
  {
    "q": "AFが動かないカメラは売れますか？",
    "a": "故障品の受け付けは買取店によって異なります。手でピントを合わせれば撮影できるかどうかも、あわせて伝えてください。"
  },
  {
    "q": "前ピン・後ピンとはどういう意味ですか？",
    "a": "ピントの位置が、狙ったものより手前にずれた状態を前ピン、奥にずれた状態を後ピンと呼びます。"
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

export default function GuideIsousaAfPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "位相差AFとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PHASE DETECTION AF</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          位相差AFとは？コントラストAFとの違いと、一眼レフのオートフォーカスの歴史
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラの仕様表にある「位相差検出」「コントラスト検出」が何を表すのかを説明します。古いAF一眼レフを売る前に、レンズと組み合わせて確かめたい点も掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">報告書と特許の文書からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">AF一眼レフを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）と日米の特許の内容にもとづきます。確認の手順は、当サイトが補足したものです。対応するレンズは、メーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
