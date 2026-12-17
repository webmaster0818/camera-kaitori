import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ペンタプリズムとは？ペンタミラー・ウエストレベルファインダーとの違いと一眼レフの見分け方【2026年12月16日確認】";
const DESC = "ペンタプリズムは、一眼レフの鏡で左右が逆になった像を正しい向きに戻し、目の高さで見られるようにするガラスの部品です。ペンタミラー、上からのぞくウエストレベルファインダーとの違いと、搭載機の歴史を国立科学博物館の報告書で確認しました。";
const PATH = "/guide/pentaprism/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.366〜370・373〜375・412〜413（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "国立科学博物館 かはく技術史大系（映像・情報・コンピュータ関連の報告書一覧）",
    "url": "https://sts.kahaku.go.jp/research/taikei/I.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "ファインダー3方式の比較",
    "lead": "国立科学博物館の報告書の記述を、見え方・重さ・作りやすさに分けて整理しました。",
    "head": [
      "項目",
      "ペンタプリズム",
      "ペンタミラー",
      "ウエストレベル"
    ],
    "rows": [
      [
        "材料",
        "ガラスの塊",
        "複数枚の鏡（中は空洞）",
        "スクリーンと折り畳み式のフード"
      ],
      [
        "のぞき方",
        "目の高さ",
        "目の高さ",
        "上から見下ろす"
      ],
      [
        "像の左右",
        "正しい向き",
        "正しい向き",
        "逆になる"
      ],
      [
        "長所",
        "反射面の平面度が高い",
        "軽量化と低コスト化に向く",
        "構造が極めて単純"
      ],
      [
        "短所",
        "重く、生産性が低い",
        "面の平面度がやや劣る",
        "35mm判では縦位置の撮影が難しい"
      ],
      [
        "主な採用例",
        "高級機",
        "普及価格帯の一眼レフ",
        "二眼レフ、初期の一眼レフ"
      ]
    ],
    "note": "※ 報告書では「ウェストレベル」と表記されています。"
  },
  {
    "h2": "ペンタプリズムと関係の深い一眼レフ",
    "lead": "報告書に年とファインダーの説明が載っている機種を、年の順に並べました。",
    "head": [
      "年",
      "機種",
      "ファインダーの特徴"
    ],
    "rows": [
      [
        "1947年",
        "デュフレックス（ハンガリー）",
        "鏡だけで目の高さのファインダーを実現。見えるのは画面の中央付近"
      ],
      [
        "1949年",
        "コンタックスS（東ドイツ）",
        "世界初のペンタプリズム搭載一眼レフとして発売"
      ],
      [
        "1950年",
        "エキザクタ・ヴァレックス",
        "ウエストレベルとペンタプリズムを交換できる"
      ],
      [
        "1957年",
        "アサヒペンタックス",
        "旭光学で最初のペンタプリズム搭載機。プリズムは固定式"
      ],
      [
        "1981年",
        "ローライフレックス SL2000F",
        "目の高さと上からの2方向を切り替えられる"
      ]
    ],
    "note": "※ 国産で最初に発売された「ミランダT」は、1954年の試作機「フェニックス」を発表の翌年に改名したもので、ファインダーを交換できます。"
  }
];

const SUMMARY = [
  "ペンタプリズムは、一眼レフのスクリーンに映った左右逆の像を、屋根型の面（ダハ面）で反射させて正しい向きに戻すガラスのプリズムです。カメラ上部の三角屋根の部分に入っています。",
  "同じ光の通り道を鏡で組み立てた部品がペンタミラーです。中が空洞のため軽く、普及価格帯の一眼レフの大半に使われています。",
  "ウエストレベルファインダーは、プリズムを使わずにスクリーンを上からのぞく方式です。構造は単純ですが、35mm一眼レフでは縦位置の撮影が難しくなります。",
  "世界で初めてペンタプリズムを搭載して発売された一眼レフは、1949年の「コンタックスS」です。国産で最初に発売された搭載機は「ミランダT」でした。"
];

const STEPS = [
  {
    "t": "上部の形を見る",
    "d": "三角屋根があれば、中はペンタプリズムかペンタミラーです。屋根がなくフードが立ち上がる機種は、ウエストレベルファインダーです。"
  },
  {
    "t": "機種名で仕様を調べる",
    "d": "プリズムか鏡かは、外から見分けにくい部分です。メーカーの仕様表の「ファインダー」の欄で、ペンタプリズム・ペンタミラー（ペンタダハミラー）の記載を確認します。"
  },
  {
    "t": "明るい方へ向けてのぞく",
    "d": "黒い点、くもり、虹色の模様、鏡のはがれたような影がないかを見ます。レンズを外しても残る影は、ファインダー側の汚れや傷みの可能性があります。"
  },
  {
    "t": "外せるファインダーは単体も探す",
    "d": "エキザクタ・ヴァレックスやミランダTのように交換できる機種では、別のファインダーが残っている場合があります。売却のときは本体と一緒に見せてください。"
  }
];

const LINKS = [
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "上からのぞくファインダーのカメラ"
  },
  {
    "href": "/guide/focal-plane-shutter/",
    "t": "フォーカルプレーンシャッターとは",
    "d": "布幕と金属羽根の違い"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている買取実績"
  },
  {
    "href": "/mount/m42/",
    "t": "M42マウントのレンズ買取",
    "d": "アサヒペンタックスなどのねじ式マウント"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラの売却",
    "d": "状態の申告方法と受付条件"
  },
  {"href": "/guide/focusing-screen/", "t": "フォーカシングスクリーンとは", "d": "マット面・スプリットの見え方の違い"},
  {"href": "/guide/quick-return-mirror/", "t": "クイックリターンミラーとは", "d": "鏡が戻る仕組みと動作の確認"},
  {"href": "/guide/kougaku-finder/", "t": "光学ファインダーとは", "d": "視野率・倍率・アイポイントの見方"}
];

const FAQS = [
  {
    "q": "ペンタプリズムは何回光を反射させていますか？",
    "a": "内部で3回反射させています。屋根型のダハ面では2回反射になるため、そこで左右の向きが入れ替わり、正しい向きの像が見えます。"
  },
  {
    "q": "ペンタミラーの一眼レフは性能が低いのですか？",
    "a": "撮影した写真の画質を決める部品ではありません。違いが出るのはファインダーの見え方で、報告書は、ガラスの反射面より平面度がやや劣るため、高級機では今もペンタプリズムを使うと説明しています。"
  },
  {
    "q": "ペンタプリズムの加工はなぜ難しかったのですか？",
    "a": "屋根型の面が正確に90度であることに加え、稜線を鋭く仕上げる必要があるためです。1950年代の国産機で試作に終わる例が多かった理由として、報告書はこの加工の難しさを挙げています。"
  },
  {
    "q": "ミラーレスカメラにもペンタプリズムはありますか？",
    "a": "ありません。ミラーレスカメラは鏡もペンタプリズムも持たず、センサーの映像を液晶画面や電子ビューファインダーに表示します。上部が三角形の機種もありますが、中身は異なります。"
  },
  {
    "q": "視野率100％とはどういう意味ですか？",
    "a": "ファインダーで見える範囲と、実際に写る範囲の辺の長さが同じという意味です。報告書では、キヤノン F-1 が約97％、ニコン F が約100％と紹介されています。"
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

export default function GuidePentaprismPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ペンタプリズムとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PENTAPRISM</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ペンタプリズムとは？ペンタミラー・ウエストレベルファインダーとの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          一眼レフの上部にある三角屋根の中身と、代わりに使われるペンタミラー、上からのぞくウエストレベルファインダーを比較しました。手元の一眼レフがどの方式かを確かめる方法も掲載しています。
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
          <h2 className="section-title mb-2">一眼レフのファインダー方式を確かめる手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。搭載の有無は機種ごとに異なるため、仕様はメーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
