import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "光学ファインダーとは？視野率・ファインダー倍率・アイポイント・視度の意味と一眼レフの例【2026年12月17日確認】";
const DESC = "光学ファインダーは、レンズや窓を通った光の像を、目で直接のぞいて構図を確かめる仕組みです。仕様表にある視野率・ファインダー倍率・アイポイント・視度の意味と、ニコン F・キヤノン F-1 などの視野率を、国立科学博物館の報告書で確認しました。";
const PATH = "/guide/kougaku-finder/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.362・381・387・413（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "光学ファインダーの4つの仕様",
    "lead": "報告書の説明を、仕様表の項目ごとに整理しました。",
    "head": [
      "仕様",
      "意味",
      "報告書の説明"
    ],
    "rows": [
      [
        "視野率",
        "撮影画面とファインダー視野の辺の比（面積の比ではない）",
        "100％が求められるが、さまざまな制約があり達成は意外に難しい"
      ],
      [
        "ファインダー倍率",
        "ファインダーで見える像の大きさ",
        "上げると像は見やすくなるが、アイポイントが短くなる"
      ],
      [
        "アイポイント",
        "視野を欠けなく見られる、接眼レンズから最も遠い目の位置までの距離",
        "短いと、特に眼鏡をかけた人は視野の周辺が欠ける"
      ],
      [
        "視度",
        "接眼レンズで拡大された像までの距離にもとづく値。単位はディオプター（Dp）",
        "像が目の前1mにある場合は−1Dp。調節用のレンズを付けられる機種や、接眼レンズの一部を動かして調節できる機種がある"
      ]
    ]
  },
  {
    "h2": "一眼レフの視野率の例",
    "lead": "報告書に記載された機種です。",
    "head": [
      "機種",
      "視野率",
      "報告書の記載"
    ],
    "rows": [
      [
        "ニコン F",
        "約100％",
        "設計の責任者が最優先の事項とし、発売当初から達成。F2 から F6 まで引き継がれた"
      ],
      [
        "キヤノン F-1",
        "約97％",
        "プロ用の高級機"
      ],
      [
        "コンタックス RTS",
        "約92％",
        "プロ用の高級機"
      ]
    ],
    "note": "※ 報告書は、他社もプロ用の高級機では約100％の視野率を達成していると説明しています。また、35mm判の画面サイズ24×36mmの許容差は大きい側だけ（+0.8mm）に設けられています。ファインダーの視野枠は固定のため、画面が大きくなると視野率が相対的に下がるためです。"
  },
  {
    "h2": "一眼レフとレンジファインダーカメラの光学ファインダーの違い",
    "lead": "報告書の説明から、見る像の出どころと注意点を比べました。",
    "head": [
      "項目",
      "一眼レフ",
      "レンジファインダーカメラ"
    ],
    "rows": [
      [
        "見ている像",
        "撮影レンズを通った像を、スクリーンに映して見る",
        "撮影レンズとは別の窓から見る"
      ],
      [
        "近くを撮るとき",
        "撮影レンズを通った像そのものを見る",
        "光軸が離れているため、撮影範囲とファインダーの枠がずれる（パララックス）"
      ],
      [
        "ずれへの対策の例",
        "—",
        "ライカ M3 は、パララックスを自動で補正する機構を搭載"
      ]
    ]
  }
];

const SUMMARY = [
  "一眼レフの光学ファインダーでは、接眼レンズがペンタプリズム（またはペンタミラー）と組み合わさり、スクリーンに映った像を拡大して見せます。",
  "見え方に直接かかわる仕様として、報告書は視野率・倍率・アイポイント・視度の4つを挙げています。",
  "視野率は、撮影される画面とファインダーの視野の辺の比です。面積の比ではありません。ニコン F は約100％、キヤノン F-1 は約97％、コンタックス RTS は約92％です。",
  "倍率を上げると像は見やすくなりますが、アイポイントが短くなり、眼鏡をかけた人は視野の周辺が欠けて見えます。倍率とアイポイントは、一方を良くするともう一方が悪くなる関係にあります。"
];

const STEPS = [
  {
    "t": "明るい場所でのぞく",
    "d": "レンズを付けて明るい壁などに向け、視野の四隅まで見えるかを確かめます。眼鏡をかけたまま見る場合は、四隅が欠けていないかも見ます。"
  },
  {
    "t": "視度調節を確かめる",
    "d": "接眼部のダイヤルやレバーで視度を調節できる機種は、回したときに表示の文字がくっきり見える位置があるかを確かめます。"
  },
  {
    "t": "ファインダー内の表示を見る",
    "d": "露出計の針やシャッター速度などの表示が出る機種は、電池を入れて表示が出るかを確かめます。出ない場合は、そのまま申告します。"
  },
  {
    "t": "汚れの位置を見分ける",
    "d": "レンズを外しても同じ場所に見える汚れは、ファインダーの中にあると考えられます。分解や拭き取りはせず、状態を申告してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/denshi-viewfinder/",
    "t": "電子ビューファインダーとは",
    "d": "シャッターを切った瞬間の見え方の違い"
  },
  {
    "href": "/guide/pentaprism/",
    "t": "ペンタプリズムとは",
    "d": "ペンタミラー・ウエストレベルとの違い"
  },
  {
    "href": "/guide/focusing-screen/",
    "t": "フォーカシングスクリーンとは",
    "d": "マット面・スプリットの見え方の違い"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせ"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/guide/quick-return-mirror/",
    "t": "クイックリターンミラーとは",
    "d": "鏡が戻る仕組みと動作の確認"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている買取実績"
  }
];

const FAQS = [
  {
    "q": "視野率100％とはどういう意味ですか？",
    "a": "撮影される画面とファインダーの視野の辺の長さが同じという意味です。報告書は、面積の比ではなく辺の比だと説明しています。"
  },
  {
    "q": "ファインダー倍率は高いほど良いのですか？",
    "a": "像は見やすくなりますが、アイポイントが短くなり、眼鏡をかけた人は視野の周辺が欠けて見えます。報告書は、機種の位置付けに応じて最適な組み合わせが選ばれると説明しています。"
  },
  {
    "q": "視度の−1Dpとは何ですか？",
    "a": "接眼レンズで拡大された像が、目の前1mの位置に見えることを表します。近視や遠視の人のために、視度を調節できる機種があります。"
  },
  {
    "q": "ファインダーの中の数字の表示はいつからありますか？",
    "a": "報告書によると、7セグメントのLEDをファインダー内の表示に使った最初の機種は1974年のフジカ ST-901 です。1980年発売のニコン F3 は液晶の表示を採用しています。"
  },
  {
    "q": "電子ビューファインダーとの違いは何ですか？",
    "a": "光学ファインダーは光の像を直接見る仕組みで、電子ビューファインダーはセンサーの映像を小さな画面に表示する仕組みです。各社の仕様表の表記は、当サイトの「ミラーレスと一眼レフの違い」に掲載しています。"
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

export default function GuideKougakuFinderPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "光学ファインダーとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPTICAL VIEWFINDER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          光学ファインダーとは？視野率・ファインダー倍率・アイポイント・視度の意味
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          光学ファインダーとは、被写体の光の像を直接見るファインダーです。センサーの映像を小さな画面に表示する電子ビューファインダーとは仕組みが違います。このページでは、カメラの仕様表にある「視野率」「ファインダー倍率」「アイポイント」「視度調節」が何を表すのかを説明します。一眼レフとレンジファインダーカメラの光学ファインダーの違いも掲載しています。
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
          <h2 className="section-title mb-2">光学ファインダーを確認する手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。現行機種の仕様は、各メーカーの仕様表で確認してください。
        </p>
      </article>
    </>
  );
}
