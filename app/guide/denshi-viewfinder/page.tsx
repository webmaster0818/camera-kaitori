import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "電子ビューファインダー（EVF）とは？光学ファインダーとの違いと、ビデオカメラの白黒CRTからカラー液晶までの経緯【2026年12月23日確認】";
const DESC = "電子ビューファインダー（EVF）は、撮像した画像を小型の表示装置に映してのぞく方式のファインダーです。光学ファインダーとの違い、シャッターを切った瞬間の見え方、ビデオカメラで白黒CRTからカラー液晶に変わった経緯を、国立科学博物館の2つの報告書で確認しました。";
const PATH = "/guide/denshi-viewfinder/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.10「デジタル・スチルカメラの技術発展の系統化調査」p.83・89・92（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011038.pdf&n=039.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.18「ビデオカメラ技術の系統化」p.161・163・166・195・201（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011066.pdf&n=078.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "光学ファインダーと電子ビューファインダーの違い",
    "lead": "報告書の説明を、のぞいて見ている像と、シャッターを切った瞬間の見え方で比べました。",
    "head": [
      "項目",
      "一眼レフの光学ファインダー",
      "電子ビューファインダー"
    ],
    "rows": [
      [
        "のぞいて見ている像",
        "撮影レンズの像を反射鏡（ミラー）でピントグラス上に結像させた実像（Vol.10 p.83・92）",
        "小型の表示装置に映した画像。光学的な実像ではない（Vol.10 p.92）。ビデオカメラでは小型液晶を用いた電子ファインダーとして説明されている（Vol.18 p.195）"
      ],
      [
        "シャッターを切った瞬間",
        "光路がイメージセンサ側に切り替わり、ファインダーの像が消える（Vol.10 p.92）",
        "ファインダーの画像が消えない（Vol.10 p.92）"
      ],
      [
        "報告書が挙げる短所",
        "シャッターを切る瞬間に像が消える",
        "解像度がピントグラスより落ちる（2008年3月発行時点の記載。Vol.10 p.92）"
      ]
    ],
    "note": "※ Vol.10 は、富士フイルムが開発した方式などを例に、一眼レフ型のファインダーで小型ディスプレイの画像を見る構造を説明しています。"
  },
  {
    "h2": "ビデオカメラのファインダーの変遷",
    "lead": "Vol.18 の機種の仕様表・年表・保存資料の一覧から、ファインダーの記載を年代順に抜き出しました。",
    "head": [
      "発売時期",
      "機種",
      "ファインダーの記載"
    ],
    "rows": [
      [
        "1981年4月",
        "日立製作所 VK-C1000（固体カメラで世界初の製品化と紹介）",
        "電子ビューファインダー（p.166）"
      ],
      [
        "1987年8月",
        "東芝 AI-30AF",
        "0.6インチ白黒CRT（p.161）"
      ],
      [
        "1988年",
        "シャープ VLC650",
        "年表に「1.5インチ カラー液晶ファインダー レンズによる拡大」（p.163）"
      ],
      [
        "1989年6月",
        "ソニー CCD-TR55（パスポートサイズ）",
        "0.6インチ白黒CRT（p.166）"
      ],
      [
        "1989年9月",
        "東芝 AI-XS1",
        "1インチ白黒CRT（p.161・166）"
      ],
      [
        "1992年10月",
        "シャープ VL-HL1（液晶ビューカム）",
        "4型カラー液晶（p.166）。保存資料の一覧では「世界初液晶ファインダー付き」「これまでは小型CRT」と紹介（p.201）"
      ],
      [
        "1995年9月",
        "松下電器 NV-DJ1・ソニー DCR-VX1000（DV方式）",
        "カラー液晶（p.166）"
      ]
    ],
    "note": "※ 機種名・発売時期・ファインダーの記載は報告書の表のとおりです。保存資料の一覧は1992年の VL-HL1 を「世界初液晶ファインダー付き」としていますが、同じ報告書の年表には1988年の VLC650 にカラー液晶ファインダーの記載があり、2つの記載は一致していません。"
  }
];

const SUMMARY = [
  "電子ビューファインダー（EVF）は、撮像した画像を小型の表示装置に映してのぞく方式です。一眼レフの光学ファインダーは、ミラーで導いた実像をピントグラス上で見ます。",
  "一眼レフはシャッターを切る瞬間に光路が切り替わってファインダーの像が消えますが、電子ビューファインダーは画像が消えないことが特徴として挙げられています。",
  "ビデオカメラのファインダーは、1980年代には0.6インチや1インチの白黒CRTが記載されており、仕様表では1992年のシャープ VL-HL1（液晶ビューカム）以降の機種にカラー液晶と記載されています。年表には、1988年のシャープ VLC650 にもカラー液晶ファインダーの記載があります。",
  "デジタルカメラでは背面の液晶画面を見ながら撮るスタイルが多い一方、手ぶれの点からはカメラを顔に固定して構えるほうが望ましいと報告書は記載しています。"
];

const STEPS = [
  {
    "t": "型番を控える",
    "d": "本体の銘板や箱に書かれた型番を書き写します。ファインダーの方式は、型番をもとにメーカーの仕様表で確認できます。"
  },
  {
    "t": "ファインダーの表示を確かめる",
    "d": "電源を入れてファインダーをのぞき、表示が出るか、表示に欠けやにじみがないかを確かめます。背面の画面との切り替えができる機種は、切り替えの動作も確かめます。"
  },
  {
    "t": "接眼部の部品を確かめる",
    "d": "アイカップなど接眼部の部品が付いているか、外れていないかを確かめ、写真で残しておきます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "ファインダーや画面に不具合がある機材の受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/kougaku-finder/",
    "t": "光学ファインダーとは",
    "d": "視野率・ファインダー倍率の意味"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ファインダーの仕様表の比較"
  },
  {
    "href": "/guide/pentaprism/",
    "t": "ペンタプリズムとは",
    "d": "一眼レフのファインダーの仕組み"
  },
  {
    "href": "/guide/tebure-hosei/",
    "t": "手ぶれ補正とは",
    "d": "電子式・光学式の違い"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラの買取",
    "d": "型番・マウント・付属品の確認"
  },
  {
    "href": "/digital/video-camera/",
    "t": "ビデオカメラの買取",
    "d": "売る前の確認事項"
  }
];

const FAQS = [
  {
    "q": "電子ビューファインダーと光学ファインダーは何が違いますか？",
    "a": "光学ファインダーは、レンズを通った光の像をミラーなどで導いて直接見る方式です。電子ビューファインダーは、撮像した画像を小型の表示装置に映して見る方式で、国立科学博物館の報告書は光学的な実像ではないと説明しています。"
  },
  {
    "q": "電子ビューファインダーの利点は何ですか？",
    "a": "Vol.10 は、一眼レフはシャッターを切る瞬間にファインダーの像が消えるのに対し、小型ディスプレイの画像を見る方式ではシャッターを切った瞬間でもファインダーの画像が消えないことを特徴として挙げています。"
  },
  {
    "q": "電子ビューファインダーの短所は何ですか？",
    "a": "Vol.10（2008年3月発行）は、解像度がピントグラスより落ちることを挙げています。現在の機種の表示の細かさは、メーカーの仕様表で確認してください。"
  },
  {
    "q": "昔のビデオカメラのファインダーはどのようなものでしたか？",
    "a": "Vol.18 の仕様表では、1980年代の機種に0.6インチや1インチの白黒CRTが記載されています。保存資料の一覧は、1992年のシャープ VL-HL1（液晶ビューカム）を「世界初液晶ファインダー付き」と紹介し、それまでは小型CRTだったと記載しています。ただし、同じ報告書の年表には、1988年のシャープ VLC650 に1.5インチのカラー液晶ファインダーの記載があります。"
  },
  {
    "q": "背面の液晶画面があればファインダーは不要ですか？",
    "a": "Vol.10 は、デジタルカメラでは腕を伸ばして液晶画面を見ながら撮影するスタイルが多い一方、手ぶれなどの点からはカメラを顔に固定する構え方が望ましいと記載しています。用途に合わせて選んでください。"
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

export default function GuideDenshiViewfinderPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "電子ビューファインダーとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ELECTRONIC VIEWFINDER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          電子ビューファインダー（EVF）とは？光学ファインダーとの違いと、ビデオカメラの白黒CRTからカラー液晶までの経緯
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={UPDATED}>{formatChecked(UPDATED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ミラーレスカメラやビデオカメラの仕様に出てくる「電子ビューファインダー」「EVF」の仕組みを、一眼レフの光学ファインダーと比べて説明します。ビデオカメラのファインダーが変わってきた経緯と、ファインダー付きのカメラを売る前に確かめておきたい点も掲載しています。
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
          <h2 className="section-title mb-2">ファインダー付きのカメラを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2008年3月発行のVol.10、2013年3月発行のVol.18）の内容にもとづきます。確認の手順は当サイトが整理したものです。現在の機種のファインダーの表示方式や画素数は、各メーカーの仕様表や説明書で確認してください。
        </p>
      </article>
    </>
  );
}
