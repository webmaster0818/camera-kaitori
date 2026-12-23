import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "手ぶれ補正とは？カメラの電子式・光学式の違いと、ビデオカメラからデジタルカメラに広がった経緯【2026年12月23日確認】";
const DESC = "カメラの手ぶれ補正には、映像の信号から揺れを求めて画像の位置を補正する電子式と、ジャイロなどの信号をもとに光学系で光路を保つ光学式があります。両方式の違いと、放送用・ビデオカメラからデジタルカメラへ広がった経緯を、国立科学博物館の2つの報告書で確認しました。";
const PATH = "/guide/tebure-hosei/";
const PAGE_DATE = "2026-12-22";
const UPDATED = "2026-12-23";
const CHECKED = "2026年12月23日";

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
  dateModified: UPDATED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.10「デジタル・スチルカメラの技術発展の系統化調査」p.89・91〜92（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011038.pdf&n=039.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.18「ビデオカメラ技術の系統化」p.163・166〜167・175〜176・201（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011066.pdf&n=078.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "電子式と光学式の違い",
    "lead": "2つの報告書の説明を、揺れの検出のしかたと補正のしかたで比べました。",
    "head": [
      "項目",
      "電子式（電子的補正）",
      "光学式（光学的補正）"
    ],
    "rows": [
      [
        "揺れの検出",
        "映像信号の中から動きベクトルを検出し、画面全体の平行移動量として揺れを求める（Vol.18）",
        "ジャイロなどの信号を参照する（Vol.10）"
      ],
      [
        "補正のしかた",
        "補正ベクトルを発生させて画像の位置を平行移動する（Vol.18）。デジタルカメラでは、イメージセンサの各セルの出力から補間処理によって手ぶれを除去する（Vol.10）",
        "光路が一定に保たれるように光学系を制御する。光学系そのものを動かす方法や、偏光板などで光路を制御する方法がある（Vol.10）"
      ],
      [
        "報告書の位置付け",
        "デジタルカメラに特有の手法とされている（Vol.10）",
        "Vol.18 の年表では、1988年の松下電器 PV460（北米向け）に「初の手振れ補正（光学式）」と記載されている"
      ]
    ],
    "note": "※ Vol.18 は、手持ち撮影では20Hz以下の振動による手振れの要因が大きいことが分かり、映像信号から動きの検出に有効な周波数成分を取り出す方式が開発されたと説明しています。"
  },
  {
    "h2": "手ぶれ補正が実用化されるまでの経緯",
    "lead": "Vol.18「ビデオカメラ技術の系統化」の本文と年表から、年代順に整理しました。「初」「世界初」の表記は報告書の記載のとおりです。",
    "head": [
      "年",
      "報告書の記載",
      "掲載ページ"
    ],
    "rows": [
      [
        "1980年",
        "CCDのカメラぶれ補正の特許がある",
        "p.176"
      ],
      [
        "1987年初め",
        "電子的な揺れ補正が放送用として実用化された。当時は装置に可搬型ラック1本分が必要だった",
        "p.175〜176"
      ],
      [
        "1980年代後半",
        "ビデオカメラで手振れ補正の必要性が認識され、研究開発が活発になった。ビデオカメラで最初に製品化されたのはジンバルメカ方式",
        "p.176"
      ],
      [
        "1988年",
        "年表に、松下電器 PV460（北米向け）「初の手振れ補正（光学式）」",
        "p.163"
      ],
      [
        "1990年6月",
        "松下電器 NV-S1（ブレンビー）。年表には「手振れ補正機能 ファジー理論応用」、保存資料の一覧には「手振れ補正を採用した世界初のビデオカメラ」と記載。これ以降、自動露出・自動焦点・自動ホワイトバランスに加えて手振れ補正が必須の機能になった",
        "p.163・167・201"
      ]
    ],
    "note": "※ 保存資料の一覧は1990年の NV-S1 を手振れ補正の「世界初」としていますが、年表には1988年の PV460 に「初の手振れ補正（光学式）」の記載があり、2つの記載は一致していません。Vol.10（2008年3月発行）は、デジタルカメラでは多くの機種が手ぶれ補正を備えていると記載しています。"
  }
];

const SUMMARY = [
  "手ぶれ補正には、映像の信号から揺れを求めて画像の位置を動かす電子式と、ジャイロなどの信号をもとに光学系で光路を一定に保つ光学式があります。",
  "電子的な揺れ補正は1987年初めに放送用として実用化されました。当時は装置に可搬型ラック1本分が必要でした。",
  "家庭用ビデオカメラでは1980年代後半に研究開発が活発になり、1990年6月の松下電器 NV-S1（ブレンビー）以降、手振れ補正は自動露出・自動焦点・自動ホワイトバランスと並ぶ必須の機能になりました。",
  "デジタルカメラは背面の液晶を見るために腕を伸ばして構えることが多く、手ぶれが起こりやすいため、多くの機種が手ぶれ補正を備えるようになりました（2008年時点の報告書の記載）。"
];

const STEPS = [
  {
    "t": "型番と補正の表記を控える",
    "d": "本体やレンズの銘板・箱に書かれた型番を書き写します。手ぶれ補正の有無や方式は、型番をもとにメーカーの仕様表で確認できるようにしておきます。"
  },
  {
    "t": "切り替えスイッチを確かめる",
    "d": "手ぶれ補正の入・切のスイッチがある機材は、スイッチが動くか、設定画面で切り替えられるかを確かめます。"
  },
  {
    "t": "電源を入れたときの様子を記録する",
    "d": "電源を入れたときやシャッターボタンを半押ししたときに、表示や動作に気になる点があれば控えておきます。査定の申告に使えます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "動作に不具合がある機材の受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/digital/video-camera/",
    "t": "ビデオカメラの買取",
    "d": "売る前の確認事項"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラの買取",
    "d": "型番・マウント・付属品の確認"
  },
  {
    "href": "/guide/lowpass-filter/",
    "t": "ローパスフィルターとは",
    "d": "偽色を抑える光学フィルター"
  },
  {
    "href": "/guide/denshi-viewfinder/",
    "t": "電子ビューファインダーとは",
    "d": "光学ファインダーとの違い"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "広角・標準・望遠の違い"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "売る前に確かめる点"
  }
];

const FAQS = [
  {
    "q": "電子式と光学式の手ぶれ補正は何が違いますか？",
    "a": "国立科学博物館の報告書によると、電子式は映像の信号から揺れを求めて画像の位置を補正する方式で、光学式はジャイロなどの信号をもとに光学系を制御して光路を一定に保つ方式です。光学式には、光学系そのものを動かす方法や、偏光板などで光路を制御する方法があるとされています。"
  },
  {
    "q": "手ぶれ補正はいつごろから使われていますか？",
    "a": "Vol.18 によると、電子的な揺れ補正は1987年初めに放送用として実用化されました。家庭用ビデオカメラでは1980年代後半に研究開発が活発になり、年表には1988年の松下電器 PV460（北米向け）や1990年の NV-S1 が記載されています。"
  },
  {
    "q": "デジタルカメラで手ぶれが起こりやすいのはなぜですか？",
    "a": "Vol.10 は、多くのデジタルカメラが背面に液晶ディスプレイを備え、画面を見るために腕を伸ばして撮影することが多いため手ぶれが起こりやすいと説明しています。手ぶれの点からは、カメラを顔に固定して構えるほうが望ましいとも記載しています。"
  },
  {
    "q": "手ぶれ補正は被写体の動きによるぶれも防げますか？",
    "a": "報告書が説明しているのは、撮影者の手の揺れによる画面のぶれを補正する技術です。Vol.18 は、手振れか被写体の動きかを識別して誤動作を防ぐ工夫があると記載しています。被写体が動くことによるぶれまで補正するという記載はありません。"
  },
  {
    "q": "手ぶれ補正が付いているかどうかはどこで確認できますか？",
    "a": "本体やレンズの型番をもとに、メーカーの仕様表や説明書で確認してください。"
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

export default function GuideTebureHoseiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "手ぶれ補正とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">IMAGE STABILIZATION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          手ぶれ補正とは？カメラの電子式・光学式の違いと、ビデオカメラからデジタルカメラに広がった経緯
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={UPDATED}>{formatChecked(UPDATED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラやレンズの仕様に書かれている「手ぶれ補正」の仕組みを、電子式と光学式に分けて説明します。ビデオカメラで実用化されてからデジタルカメラに広がるまでの経緯と、手ぶれ補正付きの機材を売る前に確かめておきたい点も掲載しています。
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
          <h2 className="section-title mb-2">手ぶれ補正付きのカメラ・レンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2008年3月発行のVol.10、2013年3月発行のVol.18）の内容にもとづきます。確認の手順は当サイトが整理したものです。個別の機種が採用している手ぶれ補正の方式や補正の効果は、各メーカーの資料や説明書で確認してください。
        </p>
      </article>
    </>
  );
}
