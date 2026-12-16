import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "フォーカルプレーンシャッターとは？レンズシャッターとの違い・布幕と金属羽根の見分け方【2026年12月16日確認】";
const DESC = "フォーカルプレーンシャッターは、フィルムやセンサーの直前で幕や羽根を走らせるシャッターです。レンズシャッターとの違い、横走りの布幕と縦走りの金属羽根の特徴、最高速度が1/12000秒に達するまでの歴史を国立科学博物館の報告書で確認しました。";
const PATH = "/guide/focal-plane-shutter/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.329〜330・334・342〜343・370・388〜391（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "国立科学博物館 かはく技術史大系（映像・情報・コンピュータ関連の報告書一覧）",
    "url": "https://sts.kahaku.go.jp/research/taikei/I.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "レンズシャッターとの違い",
    "lead": "一眼レフに組み込んだ場合の得失も含めて、2つの方式を並べました。",
    "head": [
      "項目",
      "フォーカルプレーンシャッター",
      "レンズシャッター"
    ],
    "rows": [
      [
        "位置",
        "フィルム・センサーの直前",
        "レンズの中（レンズ群の間が主流）"
      ],
      [
        "動き",
        "幕や羽根が画面を横切る",
        "複数の羽根が開いて閉じる"
      ],
      [
        "高速時のフラッシュ",
        "スリット露光になり同調できない",
        "常に画面全体が開くため同調できる"
      ],
      [
        "レンズ交換",
        "相性がよい",
        "連動が複雑になり相性が悪い"
      ],
      [
        "使われたカメラ",
        "ライカ、一眼レフなど",
        "二眼レフ、スプリングカメラ、コンパクト機など"
      ]
    ]
  },
  {
    "h2": "布幕・金属幕・金属羽根の違い",
    "lead": "幕の材料と走る向きで、古いカメラのシャッターは大きく分かれます。",
    "head": [
      "種類",
      "走る向き",
      "特徴",
      "報告書の機種例"
    ],
    "rows": [
      [
        "ゴム引きの布幕",
        "横",
        "低温で粘りやすく、太陽光が集まると穴が開くおそれがある",
        "初期のライカ"
      ],
      [
        "チタンなどの金属幕",
        "横",
        "熱や温度の影響を受けにくい",
        "ニコン F、ニコン F3"
      ],
      [
        "鎧戸式の金属幕",
        "縦",
        "細長いジュラルミン板を布のリボンで支える",
        "コンタックスI型（1932年）"
      ],
      [
        "分割式の金属羽根",
        "縦",
        "走る距離が短く高速化に有利。小型化しやすい",
        "コニカ F、コニカ FS"
      ]
    ],
    "note": "※ ニコン F の幕は、ごく初期のものを除いてチタン製です。"
  },
  {
    "h2": "最高速度の移り変わり",
    "lead": "羽根の軽量化が進んだことで、短い時間で切れるようになりました。",
    "head": [
      "機種",
      "発売年",
      "最高速度",
      "羽根・幕の工夫"
    ],
    "rows": [
      [
        "ニコン FM2",
        "—",
        "1/4000秒",
        "ハニカム状に薄くしたチタン羽根"
      ],
      [
        "ニコン F-801",
        "1988年",
        "1/8000秒",
        "羽根の材料と分割構造の改良"
      ],
      [
        "ミノルタ α-9xi",
        "1992年",
        "1/12000秒",
        "羽根の材料と分割構造の改良"
      ]
    ],
    "note": "※ ニコン FM2 の発売年は、確認した報告書の該当箇所に記載がないため「—」としています。"
  }
];

const SUMMARY = [
  "フォーカルプレーンシャッターは、撮像面（フィルムやセンサー）のすぐ前に置くシャッターです。先幕が開き、後幕が追いかけて閉じることで光を当てる時間を決めます。",
  "レンズの中で羽根を開閉するレンズシャッターと違い、レンズを外しても光を遮れるため、レンズ交換式のカメラに向いています。",
  "高速のシャッターでは先幕と後幕のすき間（スリット）が画面を移動します。画面全体が同時に開く瞬間がないため、フラッシュを使える速度には上限があります。",
  "初期は布幕を横に走らせる方式でした。1960年前後に金属の羽根を縦に走らせる方式が日本で生まれ、現在の主流になっています。"
];

const STEPS = [
  {
    "t": "フィルムの有無を先に確認する",
    "d": "裏蓋を開けると、入っているフィルムは感光します。巻き戻しノブに抵抗があるときは、開けずに買取店へ伝えてください。"
  },
  {
    "t": "裏蓋を開けて幕の材質を見る",
    "d": "黒い布が横に張られていれば布幕です。金属の細い板が上下に重なっていれば縦走りの羽根です。幕には指や綿棒を触れないようにします。"
  },
  {
    "t": "明るい窓に向けて穴を探す",
    "d": "布幕では、針で刺したような光の点が見えることがあります。しわ、折れ、羽根のずれも記録します。直射日光には向けないでください。"
  },
  {
    "t": "低速と高速の両方で切ってみる",
    "d": "1秒などの低速で途中で止まらないか、幕が最後まで閉じるかを見ます。電池を使う機種は、電池を入れた状態で確認します。"
  }
];

const LINKS = [
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命は何年？",
    "d": "シャッター耐久回数と修理対応期間"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラの価値の見分け方",
    "d": "売る前に確認する7つのポイント"
  },
  {
    "href": "/guide/film-camera-denchi/",
    "t": "フィルムカメラの電池",
    "d": "LR・SR・CR・MRの見分け方"
  },
  {
    "href": "/guide/pentaprism/",
    "t": "ペンタプリズムとは",
    "d": "一眼レフのファインダーの仕組み"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせ"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "メーカー修理の受付状況"
  },
  {"href": "/guide/lens-shutter/", "t": "レンズシャッターとは", "d": "置く位置・長所・搭載カメラ"}
];

const FAQS = [
  {
    "q": "布幕のカメラを太陽に向けてはいけないのはなぜですか？",
    "a": "ライカのようなミラーのないカメラでは、レンズが集めた太陽の光が幕に当たり続けることがあるためです。報告書は、布幕の短所として太陽光によるピンホール（小さな穴）の危険を挙げています。保管や持ち歩きの際はレンズキャップを付けてください。"
  },
  {
    "q": "縦走りと横走りはどちらがよいのですか？",
    "a": "現在の主流は縦走りです。画面の短い方向に走るため移動距離が短く、フラッシュの同調速度を上げやすい利点があります。横走りでもチタン幕のニコン F3 は1980年から20年以上販売されました。"
  },
  {
    "q": "一眼レフでもレンズシャッターの機種はありますか？",
    "a": "あります。1953年のコンタフレックスや、1959年のトプコン PR などです。ミラーとの連動が複雑で、レンズ交換との相性もよくありませんでした。"
  },
  {
    "q": "コパルスケヤとは何ですか？",
    "a": "シャッター専業メーカーのコパルが、金属羽根のシャッターを1つの部品にまとめたものです。コニカ FS に最初に搭載され、その後リコー、キヤノン EF、ニコマートなどにも採用されました。"
  },
  {
    "q": "シャッター幕に穴やしわがあっても売却できますか？",
    "a": "受け付けるかどうかは買取サービスによって異なります。症状と機種名を先に伝え、故障品の扱いと、値段が付かない場合の返送料を確認してください。"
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

export default function GuideFocalPlaneShutterPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "フォーカルプレーンシャッターとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FOCAL PLANE SHUTTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          フォーカルプレーンシャッターとは？レンズシャッターとの違いと、布幕・金属羽根の特徴
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズ交換式カメラの多くが使うシャッターの仕組みを、レンズシャッターと比較しました。古いカメラのシャッター幕が布か金属かを調べ、売却前に状態を伝えるための確認項目も掲載しています。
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
          <h2 className="section-title mb-2">シャッターの状態を確かめる手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認手順は当サイトが整理したもので、動作を保証するものではありません。
        </p>
      </article>
    </>
  );
}
