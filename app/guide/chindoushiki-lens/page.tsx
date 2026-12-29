import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "沈胴式レンズとは？収納の仕組みと利点・弱点、売る前に確認する動作【2026年12月17日確認】";
const DESC = "沈胴式（ちんどうしき）レンズは、撮影しないときに鏡筒をカメラ本体側へ引き込んで短くできるレンズです。薄くできる理由、ズームで使われる2つの収納方式、ぶつけたときの注意、売却前の動作確認を、カメラメーカー3社の特許公報4件で確認しました。";
const PATH = "/guide/chindoushiki-lens/";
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
  dateModified: "2026-12-29",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {
    "name": "特開2003-149723「カメラ」コニカミノルタ（Google Patents）",
    "url": "https://patents.google.com/patent/JP2003149723A/ja"
  },
  {
    "name": "特許第4645105号「沈胴式カメラ」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP4645105B2/ja"
  },
  {
    "name": "特許第5006576号「レンズ鏡胴」ほか リコー（Google Patents）",
    "url": "https://patents.google.com/patent/JP5006576B2/ja"
  },
  {
    "name": "特開平8-211435「ズーム式レンズ鏡筒を備えた沈胴式カメラ」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JPH08211435A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "沈胴式の2つの収納方式",
    "lead": "特許公報に記載された方式を、縮め方の違いで分けました。",
    "head": [
      "方式",
      "縮め方",
      "薄さの限界・課題",
      "出典"
    ],
    "rows": [
      [
        "まっすぐ縮める方式",
        "レンズのまとまり同士を近づけ、鏡筒ごと本体に引き込む",
        "レンズの厚みと隙間の合計より薄くできない",
        "ニコン 特許第4645105号"
      ],
      [
        "一部を横へ逃がす方式",
        "収納時に一部のレンズを光の軸から外し、空いた場所へほかのレンズを収める",
        "逃がす場所が必要になり、正面から見た大きさが増える場合がある",
        "リコー 特許第5006576号"
      ]
    ],
    "note": "※ 方式の名称は、当サイトが説明のために付けたものです。"
  },
  {
    "h2": "特許公報にみる沈胴式カメラの移り変わり",
    "lead": "公開・発行の年月と出願人の名称は、Google Patents の表示によります。",
    "head": [
      "公開・発行",
      "出願人",
      "当時の説明"
    ],
    "rows": [
      [
        "1996年8月",
        "ニコン",
        "ズーム付きのコンパクトカメラでは、小型・薄型化のために沈胴式が一般化している"
      ],
      [
        "2003年5月",
        "コニカミノルタ",
        "ズームは枚数が増え、すべてを本体の厚みに収めることが難しい。一部の部材を横へ退避させて収める方法を提案"
      ],
      [
        "2011年3月",
        "ニコン",
        "レンズ一体型カメラでは沈胴式とすることが多い。ズーム用とピント用のレンズを軸の外へ退避させる"
      ],
      [
        "2012年8月",
        "リコー",
        "薄型化の要求から、収納時の鏡筒の長さを極限まで小さくすることが重視されている"
      ]
    ]
  }
];

const SUMMARY = [
  "沈胴式レンズは、使わないときに鏡筒を後ろ（撮像面側）へ引き込み、カメラの前面から出っ張らないようにしたレンズです。「ちんどうしき」と読みます。",
  "利点は、持ち運ぶときの厚みを減らせる点です。鏡筒が出たままのカメラは携帯に不便で、先端を何かに当てて故障することもあると、コニカミノルタの特許公報は説明しています。",
  "弱点は、単純に縮めるだけでは、レンズの厚みと隙間の合計より薄くならない点です。このため、一部のレンズを横へ逃がしてから縮める方式も考案されました。",
  "売る前に、繰り出しと収納の動作を自分で見ておきます。途中で止まる、音がする、傾いて出るといった症状は、直そうとせずにそのまま申告します。"
];

const STEPS = [
  {
    "t": "平らな場所で電源を入れる",
    "d": "レンズの前をふさがない向きに置き、充電した電池で電源を入れます。ケースに入れたままや、レンズを手で押さえた状態では動かしません。"
  },
  {
    "t": "繰り出しから収納までを見る",
    "d": "電源を入れたときの伸び方、ズームの両端への動き、電源を切ったときの収まり方を順に見ます。止まった位置と、画面に出た表示を控えます。"
  },
  {
    "t": "鏡筒の傾きとすき間を見る",
    "d": "伸びた状態で横から見て、筒が斜めになっていないかを確認します。落とした記憶がある場合は、その時期も伝えます。"
  },
  {
    "t": "動かないときは手で押し込まない",
    "d": "鏡筒の中には、溝に沿って動くピンやレンズを逃がす部品があります。力を加えず、伸びたままの状態で柔らかい布に包み、動作不良として申し込みます。"
  }
];

const LINKS = [
  {
    "href": "/digital/compact/",
    "t": "コンパクトデジタルカメラの買取",
    "d": "付属品と動作の確認点"
  },
  {
    "href": "/maker/ricoh/",
    "t": "リコーのカメラ買取",
    "d": "GRシリーズの公開価格と確認点"
  },
  {
    "href": "/mount/micro-four-thirds/",
    "t": "マイクロフォーサーズのレンズ買取",
    "d": "沈胴・電動ズームの動作確認"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "症状別の原因と対処"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  }
];

const FAQS = [
  {
    "q": "沈胴式は何と読みますか？",
    "a": "「ちんどうしき」と読みます。胴（鏡筒）を沈める方式という意味です。"
  },
  {
    "q": "沈胴式レンズの欠点は何ですか？",
    "a": "構造が複雑になる点と、薄さに限界がある点です。まっすぐ縮める方式では、レンズの厚みと隙間の合計より薄くできません。横へ逃がす方式では、軸からレンズを外す部品が加わります。"
  },
  {
    "q": "レンズ交換式カメラにも沈胴式はありますか？",
    "a": "あります。ライカMマウントやマイクロフォーサーズのレンズに、沈胴する製品があります。売却前は、伸ばした状態と縮めた状態の両方を確認し、引っかかりがあれば申告してください。"
  },
  {
    "q": "レンズが出たまま戻らないカメラも売れますか？",
    "a": "受け付けの可否は買取店によって異なります。故障品の受付条件を確認し、伸びたまま戻らないこと、電源が入るかどうかを先に伝えてください。"
  },
  {
    "q": "沈胴するレンズとズームレンズは同じですか？",
    "a": "別の言葉です。ズームは焦点距離を変える機能、沈胴は使わないときに短く収める仕組みです。コンパクトカメラには、両方を備えた製品が多くあります。"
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

export default function GuideChindoushikiLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "沈胴式レンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">COLLAPSIBLE LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          沈胴式レンズとは？収納の仕組みと利点・弱点、売る前に確認する動作
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          電源を入れるとレンズが前に伸び、切ると本体に収まるカメラの多くは沈胴式です。収納の仕組みと、動作不良につながりやすい点を、ニコン・リコー・コニカミノルタの特許公報の記載から説明します。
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
          <h2 className="section-title mb-2">沈胴式レンズのカメラを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。特許公報は各社が出願時に記した説明であり、市販された個別の製品の構造を示すものではありません。
        </p>
      </article>
    </>
  );
}
