import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ローパスフィルター（光学LPF）とは？カメラで偽色・偽信号を抑える仕組みと、水晶フィルター・位相フィルターの違い【2026年12月22日確認】";
const DESC = "カメラの光学ローパスフィルター（光学LPF）は、イメージセンサの画素より細かい像の成分を光学的に抑え、偽色や偽信号を防ぐための部品です。必要になる理由、水晶の複屈折を使うフィルターと回折格子型位相フィルターの違い、輪郭強調との関係を、国立科学博物館の2つの報告書で確認しました。";
const PATH = "/guide/lowpass-filter/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.10「デジタル・スチルカメラの技術発展の系統化調査」p.85・88・101（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011038.pdf&n=039.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.18「ビデオカメラ技術の系統化」p.119〜121（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011066.pdf&n=078.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "光学ローパスフィルターが必要になる理由",
    "lead": "2つの報告書の説明を、置かれる場所・防ぐもの・副作用の順に整理しました。",
    "head": [
      "項目",
      "報告書の説明",
      "出典"
    ],
    "rows": [
      [
        "置かれる場所",
        "デジタルカメラの光学系は、レンズ・シャッター・絞り・光学ローパスフィルタ・赤外線除去フィルタなどで構成される。ビデオカメラの光学系も、撮像レンズ・光学LPF・ダイクロイックプリズム・色フィルター（CFA）などで構成される",
        "Vol.10 p.85／Vol.18 p.119"
      ],
      [
        "防ぐもの",
        "セルの大きさより細かな像は、1つのセルに複数の像の情報が入るため正しく再生できず、偽画像（artifact）を生じる。光学ローパスフィルタは、セルの空間周波数より高い空間周波数の成分を遮断する",
        "Vol.10 p.88"
      ],
      [
        "色フィルターとの関係",
        "色フィルター（CFA）を使って色信号を取り出すと、色ごとに間引いて取り込む（サンプリングする）ことになる。被写体にサンプリング周波数の1/2以上の高い周波数成分が含まれると、折り返し成分と重なって偽信号が発生する",
        "Vol.18 p.120〜121"
      ],
      [
        "偽信号の見え方の例",
        "中心から外側に向かってリングの幅と間隔が狭くなるCZP（Circular Zone Plate）チャートを撮影すると、本来ない部分に無数のリングが見える",
        "Vol.18 p.120〜121"
      ],
      [
        "副作用と補い方",
        "遮断する周波数で応答を鋭く切ると、被写体の輪郭がはっきりせず、画像が甘く見える。これを補うため、デジタルフィルタでその付近の応答を持ち上げる輪郭強調が使われる",
        "Vol.10 p.101"
      ]
    ]
  },
  {
    "h2": "光学ローパスフィルターの主な種類",
    "lead": "Vol.18 の本文と、撮像の光学系に関する年表の記載を種類ごとにまとめました。",
    "head": [
      "種類",
      "仕組み",
      "報告書の記載"
    ],
    "rows": [
      [
        "人工水晶フィルタ",
        "結晶の複屈折（光が2つに分かれて進む性質）を利用する",
        "現在用いられるのは大部分がこの方式（p.121）。年表には1971年に日本コロンビア（長原脩策）の「複屈折を用いた水晶フィルタ」と記載（p.119）"
      ],
      [
        "回折格子型位相フィルタ",
        "回折格子を利用する",
        "一部で用いられている（p.121）。年表には1972年に R.L.Townsend の「回折格子型位相フィルタ」と記載（p.119）"
      ]
    ],
    "note": "※ 同じ年表には、1976年にコダックが Bayer 方式（色フィルターの配列）を発明したことも記載されています（Vol.18 p.119）。"
  }
];

const SUMMARY = [
  "光学ローパスフィルター（光学LPF）は、イメージセンサの前に置かれ、画素より細かい像の成分を光学的に抑える部品です。",
  "色フィルターで色ごとに間引いて取り込むと、細かい模様の部分に本来ない色や模様（偽色・偽信号）が出ることがあります。光学LPFはこれを防ぐために使われます。",
  "現在用いられる光学LPFの大部分は、水晶などの結晶の複屈折を利用したフィルターで、一部に回折格子型位相フィルターがあります。",
  "高い周波数を鋭く遮ると画像が甘く見えるため、デジタル処理の輪郭強調で補う方法がとられています。"
];

const STEPS = [
  {
    "t": "型番を控える",
    "d": "本体の銘板や箱に書かれた型番を書き写します。ローパスフィルターの有無や種類は、型番をもとにメーカーの仕様表で確認できます。"
  },
  {
    "t": "センサー前面の状態を確かめる",
    "d": "レンズ交換式のカメラは、レンズを外したときにセンサーの前面にほこりや汚れが目立たないかを見ます。センサー前面に直接触れたり、拭いたりはしません。"
  },
  {
    "t": "試し撮りの画像を残す",
    "d": "明るい無地の壁や空を撮った画像を残しておくと、写り込みの有無を申告するときに使えます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "センサー周りに不具合がある機材の受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "メーカー公式の手順とセンサー清掃"
  },
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさと画角"
  },
  {
    "href": "/guide/tebure-hosei/",
    "t": "手ぶれ補正とは",
    "d": "電子式・光学式の違い"
  },
  {
    "href": "/guide/iro-shuusa/",
    "t": "色収差とは",
    "d": "レンズで起こる色のにじみ"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラの買取",
    "d": "型番・マウント・付属品の確認"
  },
  {
    "href": "/digital/compact/",
    "t": "コンパクトデジタルカメラの買取",
    "d": "売る前の確認事項"
  }
];

const FAQS = [
  {
    "q": "ローパスフィルターは何のためにありますか？",
    "a": "国立科学博物館の報告書によると、イメージセンサのセルより細かな像の成分は正しく再生できず、偽画像（artifact）や偽信号の原因になります。光学ローパスフィルターは、その細かな成分を光学的に遮断するために置かれています。"
  },
  {
    "q": "偽色や偽信号はどのような写り方になりますか？",
    "a": "Vol.18 は、中心から外側へリングの幅と間隔が狭くなるCZPチャートを撮影すると、本来ない部分に無数のリングが見える例を挙げています。色フィルターを使うカメラでは、細かい模様の部分に本来ない色が出ることがあります。"
  },
  {
    "q": "ローパスフィルターを使うと画質は落ちますか？",
    "a": "Vol.10 は、高い周波数の成分を鋭く遮ると被写体の輪郭がはっきりせず、画像が甘く見えると説明しています。そのため、デジタルフィルタでその付近の応答を持ち上げる輪郭強調が採用されているとしています。"
  },
  {
    "q": "ローパスフィルターの素材は何ですか？",
    "a": "Vol.18 によると、現在用いられるものの大部分は結晶の複屈折を利用した人工水晶フィルタで、一部に回折格子型位相フィルタがあります。"
  },
  {
    "q": "自分のカメラにローパスフィルターがあるかはどこで確認できますか？",
    "a": "本体の型番をもとに、メーカーの仕様表や説明書で確認してください。"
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

export default function GuideLowpassFilterPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ローパスフィルターとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">OPTICAL LOW-PASS FILTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ローパスフィルター（光学LPF）とは？カメラで偽色・偽信号を抑える仕組みと、水晶フィルター・位相フィルターの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          デジタルカメラやビデオカメラの仕様・解説に出てくる「ローパスフィルター」「光学LPF」の役割を説明します。イメージセンサの前に置かれる理由、主な種類、画質との関係と、デジタルカメラを売る前に確かめておきたい点も掲載しています。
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
          <h2 className="section-title mb-2">デジタルカメラを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2008年3月発行のVol.10、2013年3月発行のVol.18）の内容にもとづきます。確認の手順は当サイトが整理したものです。個別の機種がローパスフィルターを備えているかどうかや、その種類は、各メーカーの資料や説明書で確認してください。
        </p>
      </article>
    </>
  );
}
