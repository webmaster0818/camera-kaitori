import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "トリプレットレンズとは？3枚構成の仕組みと長所・短所、使われたカメラ【2026年12月17日確認】";
const DESC = "トリプレットレンズは、凸・凹・凸の3枚のガラスで像を結ぶ写真用レンズです。1890年代にイギリスのH・D・テイラーが特許を取得しました。3枚で補正できる理由、長所と短所、使われたカメラを特許公報4件で確認しました。";
const PATH = "/guide/triplet-lens/";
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
    "name": "米国特許540,122号 Lens（H. D. Taylor・1895年）（Google Patents）",
    "url": "https://patents.google.com/patent/US540122A/en"
  },
  {
    "name": "米国特許568,052号 Lens（H. D. Taylor・1896年）（Google Patents）",
    "url": "https://patents.google.com/patent/US568052A/en"
  },
  {
    "name": "特開平7-104183「明るいトリプレットレンズ」オリンパス光学工業（Google Patents）",
    "url": "https://patents.google.com/patent/JPH07104183A/ja"
  },
  {
    "name": "特開平10-186223「トリプレットレンズ」旭光学工業（Google Patents）",
    "url": "https://patents.google.com/patent/JPH10186223A/ja"
  },
  {
    "name": "特開2003-5030「テッサー型レンズ」ニコン（比較）（Google Patents）",
    "url": "https://patents.google.com/patent/JP2003005030A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "3枚のレンズの役割",
    "lead": "テイラーの特許（1895年・1896年）の説明を、レンズの位置ごとに整理しました。",
    "head": [
      "位置",
      "種類",
      "役割"
    ],
    "rows": [
      [
        "前",
        "凸レンズ",
        "光を集める。単独では像が曲がって結ばれる"
      ],
      [
        "中央",
        "凹レンズ",
        "前後の凸レンズによる像の曲がり、色のにじみ、球面収差をまとめて補正する。絞りはこのレンズの近くに置く"
      ],
      [
        "後ろ",
        "凸レンズ",
        "光を集めて像を結ぶ。前の凸レンズと力が異なる場合もある"
      ]
    ],
    "note": "※ 凸・凹・凸と並べる発想自体は1858年のサットンなど以前からあり、テイラーは凹レンズの力を凸レンズの合計とほぼ等しくする点を新しい工夫として説明しています。"
  },
  {
    "h2": "トリプレットの明るさと画角の例",
    "lead": "オリンパスの特許公報（1995年公開）に記載された数値です。実施例の画角は、公報の「2ω」の値です。",
    "head": [
      "例",
      "F値",
      "画角",
      "材料"
    ],
    "rows": [
      [
        "当時の多くのプラスチック製の提案",
        "3.5〜5程度",
        "記載なし",
        "プラスチック"
      ],
      [
        "それまでのガラス製・非球面の提案",
        "3.5程度",
        "記載なし",
        "ガラス"
      ],
      [
        "同公報の実施例1",
        "2.75",
        "64.1度",
        "ガラス（非球面2面）"
      ],
      [
        "同公報の実施例2",
        "2.9",
        "61.2度",
        "ガラス（非球面2面）"
      ],
      [
        "同公報の実施例3",
        "2.8",
        "63.6度",
        "ガラス（非球面2面）"
      ]
    ],
    "note": "※ 実施例は設計上の数値で、市販された製品の仕様ではありません。"
  }
];

const SUMMARY = [
  "トリプレットは、2枚の凸レンズの間に凹レンズ1枚を置いた、3枚構成の写真用レンズです。",
  "イギリス・ヨークのハロルド・デニス・テイラーが、1895年と1896年に米国特許を取得しました。中央の凹レンズの力を、前後の凸レンズ2枚の合計とほぼ同じにして、像の曲がりを打ち消す設計です。",
  "長所は、枚数が少なく小型にしやすい点です。多くのレンズシャッター式カメラに使われました（オリンパスの特許公報）。",
  "短所は、3枚では収差をバランスよく補正することが難しい点です。F値はプラスチックレンズの例で3.5〜5程度が中心でした。"
];

const STEPS = [
  {
    "t": "仕様の「群・枚」を確認する",
    "d": "説明書の「レンズ構成」の欄を見ます。「3群3枚」の記載があれば書き写します。分からない場合は、構成を調べなくても査定は申し込めます。"
  },
  {
    "t": "カメラの型番を優先して伝える",
    "d": "レンズを外せないカメラでは、価格はレンズ単体ではなくカメラの型番で調べます。本体の前面・上面・底面の文字をすべて控えます。"
  },
  {
    "t": "シャッターと絞りの羽根を見る",
    "d": "レンズの後ろに絞りを置く設計では、レンズを通して羽根が見えます。羽根が開いたまま、または油で光っている場合は申告します。"
  },
  {
    "t": "前のレンズの傷を写真に撮る",
    "d": "窓際の斜めの光で撮ると、細かい拭き傷が写りやすくなります。傷の位置が分かる写真を1枚添えます。"
  }
];

const LINKS = [
  {
    "href": "/guide/tessar/",
    "t": "テッサーとは",
    "d": "3群4枚の構成とトリプレットとの違い"
  },
  {
    "href": "/guide/double-gauss/",
    "t": "ダブルガウスとは",
    "d": "絞りをはさんだ対称形の構成"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "球面収差と歪みを補正する仕組み"
  },
  {
    "href": "/digital/compact/",
    "t": "コンパクトデジタルカメラの買取",
    "d": "付属品と動作の確認点"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "マウント・明るさ・状態の見方"
  }
];

const FAQS = [
  {
    "q": "トリプレットは何枚のレンズですか？",
    "a": "3枚です。凸・凹・凸の順で、貼り合わせがない場合は「3群3枚」と表します。テイラーの特許には、中央の凹レンズを貼り合わせにした例もあります。"
  },
  {
    "q": "トリプレットを発明したのは誰ですか？",
    "a": "現在の形の考え方は、イギリスのハロルド・デニス・テイラーの特許に記されています。ただし、凸レンズの間に凹レンズを置く案はそれ以前にもあったと、テイラー自身が特許の中で述べています。"
  },
  {
    "q": "トリプレットの写りの弱点は何ですか？",
    "a": "旭光学工業の特許公報は、像面の曲がりを非点収差で補う設計が一般的で、画面の端ではピントのずれに対する余裕が狭くなると説明しています。"
  },
  {
    "q": "テッサーとはどう違いますか？",
    "a": "テッサー型は、後ろの凸レンズにあたる部分が2枚の貼り合わせになった3群4枚です。トリプレットより1枚多くなります。"
  },
  {
    "q": "3枚構成のカメラは安くなりますか？",
    "a": "枚数だけで買取価格は決まりません。機種の需要と状態で決まるため、型番で買取価格を調べてください。"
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

export default function GuideTripletLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "トリプレットレンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TRIPLET LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          トリプレットレンズとは？3枚構成の仕組みと長所・短所、使われたカメラ
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          コンパクトカメラの仕様などで見かける「トリプレット」は、3枚のガラスでできたレンズの構成名です。少ない枚数で写真が撮れる理由と、苦手な点を、発明者の特許と日本のメーカーの特許公報から説明します。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">特許公報などの資料からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">3枚構成のレンズが付いたカメラを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。米国特許の内容は、当サイトが英語の原文を要約したものです。社名は出願当時の名称です。
        </p>
      </article>
    </>
  );
}
