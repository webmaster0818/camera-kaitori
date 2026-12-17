import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "テッサーとは？3群4枚のレンズ構成とトリプレットとの違い・長所と弱点【2026年12月17日確認】";
const DESC = "テッサー（テッサー型レンズ）は、4枚のガラスを3つのまとまりに分けた「3群4枚」の写真用レンズの構成です。1903年のツァイス社の米国特許に載る構成、トリプレットとの違い、明るくしにくい理由を、特許公報と国立科学博物館の報告書で確認しました。";
const PATH = "/guide/tessar/";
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
    "name": "特開2003-5030「テッサー型レンズ」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2003005030A/ja"
  },
  {
    "name": "特許第4821058号「テッサー型レンズ」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP4821058B2/ja"
  },
  {
    "name": "米国特許721,240号 Photographic Objective（1903年）（Google Patents）",
    "url": "https://patents.google.com/patent/US721240A/en"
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
    "name": "米国特許3,504,961号 Modified Double Gauss Objective（1970年）（Google Patents）",
    "url": "https://patents.google.com/patent/US3504961A/en"
  },
  {
    "name": "特開2009-251398 撮影レンズ（ガウス型の説明）ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2009251398A/ja"
  },
  {
    "name": "特開2013-88719 撮像レンズおよび撮像装置（ガウスタイプの用途の説明）ソニー（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013088719A/ja"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "テッサー型とほかのレンズ構成の比較",
    "lead": "「群」は貼り合わせたレンズを1つと数えた数、「枚」はガラスの枚数です。特許公報に記載された構成を並べました。",
    "head": [
      "構成",
      "群と枚数",
      "並び方",
      "特許公報に書かれた特徴"
    ],
    "rows": [
      [
        "トリプレット",
        "3群3枚",
        "凸・凹・凸の単レンズ",
        "枚数が少なく小型にしやすい。収差をバランスよく補正することは難しい"
      ],
      [
        "テッサー型",
        "3群4枚",
        "凸・凹の単レンズと、凸の貼り合わせレンズ",
        "像面湾曲の補正が良好。球面収差の補正との両立が難しい"
      ],
      [
        "ダブルガウス（基本形）",
        "4群（内側2つを2枚の貼り合わせにすると6枚）",
        "両端が凸、内側2つが絞りへ凹面を向けた凹のレンズ",
        "明るくしやすい。絞りの前後がほぼ対称で歪曲収差を補正しやすい"
      ]
    ],
    "note": "※ 出典は、上から順にオリンパスと旭光学工業、ニコン、パーキンエルマー社とニコンの特許公報です。"
  },
  {
    "h2": "1903年の米国特許に記載された内容",
    "lead": "米国特許721,240号の本文から、構成に関する部分を整理しました。本文に「テッサー」という商品名の記載はありません。",
    "head": [
      "項目",
      "記載内容"
    ],
    "rows": [
      [
        "発明者",
        "パウル・ルドルフ（ドイツ・イエナ）。権利の譲受人はカール・ツァイス社"
      ],
      [
        "出願・登録",
        "1902年7月15日出願、1903年2月24日登録"
      ],
      [
        "構成",
        "4枚の単レンズを、絞りをはさんで2枚ずつに分ける。片方は2枚の間に空気の間隔を置き、もう片方は2枚を貼り合わせる"
      ],
      [
        "実例の明るさ",
        "F5.5で球面収差を補正"
      ],
      [
        "像が平らになる範囲",
        "約60度"
      ],
      [
        "元にした設計",
        "先に登録された2つの特許（444,714号と660,202号）の考え方を組み合わせたものと説明"
      ]
    ]
  },
  {
    "h2": "テッサー型の名前が出てくるレンズと年代",
    "lead": "国立科学博物館の報告書と特許公報で確認できた範囲です。",
    "head": [
      "時期",
      "内容"
    ],
    "rows": [
      [
        "1903年",
        "上記の米国特許が登録"
      ],
      [
        "ライカの初期",
        "市販初期のライカ用レンズ「エルマックス」（3群5枚）に代わり、作りやすい3群4枚の「エルマー 50mm F3.5」を設計"
      ],
      [
        "2003年",
        "ニコンが、画角50度程度・F2.8程度の小型のテッサー型レンズを特許として公開（登録は2011年）"
      ]
    ]
  }
];

const SUMMARY = [
  "テッサー型レンズは、3群4枚という少ない枚数でできた写真用レンズです。前から凸レンズ1枚、凹レンズ1枚、2枚を貼り合わせた凸のレンズの順に並びます（特開2003-5030）。",
  "同じ組み合わせは、ツァイス社のパウル・ルドルフが1902年7月に米国へ出願し、1903年2月24日に特許となった写真用レンズに記載されています。実例の明るさはF5.5です。",
  "長所は、枚数が少なくても画面の端まで像を平らにしやすい点です。弱点は、明るくする（大口径にする）と鮮明な像を得にくくなる点です。",
  "ライカの標準レンズ「エルマー」も3群4枚で、名前の後半は当時主流だったテッサーの語尾から取ったといわれています（国立科学博物館）。"
];

const STEPS = [
  {
    "t": "銘板の文字を写す",
    "d": "レンズ前面の枠には、名称・焦点距離・明るさ・製造番号が刻まれています。「Tessar 1:2.8 f=50mm」のような並びを、省略せずに控えます。"
  },
  {
    "t": "カメラに固定されたレンズかを確かめる",
    "d": "古い折りたたみ式カメラや二眼レフには、レンズを外せないものがあります。外れない場合は無理に回さず、カメラ全体を1台として申し込みます。"
  },
  {
    "t": "貼り合わせ面のくもりを見る",
    "d": "後ろ側の2枚は貼り合わせです。光にかざして、くもりや輪のような模様が見える場合は、位置が分かる写真を添えて申告します。"
  },
  {
    "t": "絞りとシャッターの動きを分けて伝える",
    "d": "レンズにシャッターが組み込まれた製品では、絞りの開閉とシャッターの動作を別々に確認します。動かない箇所は、動かないまま申告します。"
  }
];

const LINKS = [
  {
    "href": "/guide/triplet-lens/",
    "t": "トリプレットレンズとは",
    "d": "3枚構成の仕組みと長所・短所"
  },
  {
    "href": "/guide/double-gauss/",
    "t": "ダブルガウスとは",
    "d": "絞りをはさんだ対称形の構成"
  },
  {
    "href": "/guide/multi-coat-lens/",
    "t": "マルチコートとは",
    "d": "反射を減らす膜の仕組みと歴史"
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
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  }
];

const FAQS = [
  {
    "q": "テッサーは何枚構成ですか？",
    "a": "4枚構成です。後ろの2枚が貼り合わせになっているため、まとまりの数では3群となり、「3群4枚」と表します。"
  },
  {
    "q": "トリプレットとの違いは何ですか？",
    "a": "トリプレットは凸・凹・凸の3枚です。テッサー型は、3つ目の凸レンズにあたる部分が2枚の貼り合わせレンズになっています。"
  },
  {
    "q": "テッサーはツァイスのレンズだけを指しますか？",
    "a": "銘板の「Tessar」は製品名ですが、特許公報では他社も「テッサー型レンズ」という言葉を構成の名前として使っています。銘板に別の名前があっても、3群4枚の同じ構成である場合があります。"
  },
  {
    "q": "明るいテッサー型レンズが作りにくいのはなぜですか？",
    "a": "特許公報は、球面収差の補正と像の平坦さを両立しにくく、大口径にすると鮮明な画像を得ることが難しいと説明しています。標準から中望遠の明るいレンズでは、ガウス型やその変形の構成が多いと説明する特許公報もあります（特開2013-88719）。"
  },
  {
    "q": "エルマーもテッサー型ですか？",
    "a": "国立科学博物館の報告書では、エルマーは3群4枚の構成で、名前はエルマックスとテッサーの語尾を合わせたものといわれると説明されています。報告書は「テッサー型」とまでは書いていません。"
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

export default function GuideTessarPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "テッサーとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TESSAR TYPE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          テッサーとは？3群4枚のレンズ構成と、トリプレットとの違い・長所と弱点
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          古いカメラの説明やレンズの銘板で見かける「テッサー」が、どのような構成のレンズを指すのかを説明します。出典は、レンズの設計者や企業が提出した特許の文書と、国立科学博物館の報告書です。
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
          <h2 className="section-title mb-2">テッサー型のレンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。特許公報は各社が出願時に記した説明であり、市販された個別の製品の仕様を示すものではありません。
        </p>
      </article>
    </>
  );
}
