import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "歪曲収差（ディストーション）とは？糸巻き型・たる型の違いと、レンズ構成・カメラ内の補正【2026年12月17日確認】";
const DESC = "歪曲収差（ディストーション）は、像の大きさによって倍率が異なり、写る形がゆがむ収差です。糸巻き型とたる型の違い、絞りの前後を対称にした構成で補正しやすい理由、撮影した画像を処理して補正する例を、国立科学博物館の報告書と特許公報で確認しました。";
const PATH = "/guide/waikyoku-shuusa/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.24「光学顕微鏡の技術系統化調査」p.311（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011058.pdf&n=101.pdf"
  },
  {
    "name": "特開2009-251398「撮影レンズ、この撮影レンズを備えた光学機器、及び、結像方法」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2009251398A/ja"
  },
  {
    "name": "特開2013-88719「撮像レンズおよび撮像装置」ソニー（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013088719A/ja"
  },
  {
    "name": "特開2013-19993「光学系、この光学系を有する撮像装置、及び、光学系の製造方法」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013019993A/ja"
  },
  {
    "name": "特開平10-186223「トリプレットレンズ」旭光学工業（Google Patents）",
    "url": "https://patents.google.com/patent/JPH10186223A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "糸巻き型とたる型の違い",
    "lead": "報告書の定義を表にしました。",
    "head": [
      "呼び方",
      "符号",
      "倍率の変わり方"
    ],
    "rows": [
      [
        "糸巻き型",
        "正の歪曲収差",
        "倍率が大きくなる"
      ],
      [
        "たる型",
        "負の歪曲収差",
        "倍率が小さくなる"
      ]
    ],
    "note": "※ 報告書は、像の大きさによって倍率が異なる収差と定義しています。"
  },
  {
    "h2": "特許公報にある歪曲収差の補正の記載",
    "lead": "カメラ用のレンズを扱う特許公報から、歪曲収差の補正に関する記載を抜き出しました。",
    "head": [
      "特許公報",
      "補正の方法",
      "記載内容"
    ],
    "rows": [
      [
        "特開2009-251398（ニコン、2008年出願）",
        "レンズの配置",
        "ガウス型は絞りの前後でレンズがほぼ対称の形のため、その対称性により歪曲収差などの補正が簡単"
      ],
      [
        "特開2013-88719（ソニー、2011年出願）",
        "レンズの配置",
        "正の力を持つ第3群を、正レンズ1枚と負レンズ1枚で構成すると、特に歪曲収差と像面湾曲を良好に補正できる"
      ],
      [
        "特開2013-88719（同）",
        "画像の処理",
        "カメラの信号処理部が、画質補正として撮影画像に歪曲収差補正処理を施す例を記載"
      ],
      [
        "特開2013-19993（ニコン、2011年出願）",
        "絞りと非球面",
        "絞りを特定の群の間に置くこと、後ろ側の群に非球面を設けることが、歪曲収差などの良好な補正に好ましい"
      ]
    ],
    "note": "※ 特許公報の記載は、それぞれの発明についての説明です。市販された個別の製品の仕様を示すものではありません。"
  },
  {
    "h2": "収差図での表し方",
    "lead": "特許公報の収差図の説明から、歪曲収差の表し方を整理しました。",
    "head": [
      "項目",
      "記載内容",
      "特許公報"
    ],
    "rows": [
      [
        "単位",
        "歪曲収差の量はパーセント（％）、ほかの収差の量はmmで表す",
        "特開平10-186223（旭光学工業）"
      ],
      [
        "一緒に示す収差",
        "球面収差・非点収差・歪曲収差を並べて示す",
        "特開2013-88719（ソニー）"
      ],
      [
        "基準の波長",
        "d線（587.6nm）を基準に描く",
        "特開2013-88719（ソニー）"
      ]
    ]
  }
];

const SUMMARY = [
  "歪曲収差は、像の大きさによって倍率が異なる収差です。ディストーションとも呼ばれます。",
  "倍率が大きくなる場合を正の歪曲収差（糸巻き型）、小さくなる場合を負の歪曲収差（たる型）と呼びます。",
  "ほかの収差の多くは像のぼけとして現れますが、歪曲収差は倍率の違い、つまり形のゆがみとして現れます。",
  "絞りの前後がほぼ対称なガウス型のレンズは、その対称性によって歪曲収差を補正しやすいと特許公報に記載されています。デジタルカメラでは、撮影した画像に信号処理で歪曲収差の補正を施す例もあります。"
];

const STEPS = [
  {
    "t": "焦点距離とF値を控える",
    "d": "ズームレンズは「18-55mm」のように焦点距離の範囲が、単焦点レンズは1つの数字が刻まれています。名称とともに書き写します。"
  },
  {
    "t": "ズームリングとピントリングを回す",
    "d": "リングが最後まで回るか、途中で重くなる場所がないかを確かめます。気になる点は、そのまま申告します。"
  },
  {
    "t": "前玉の傷・くもりを記録する",
    "d": "レンズの前面にキャップの跡やこすれがないかを、明るい場所で確かめます。見つけた傷は、ほかの部分と区別できるように写真に残します。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "レンズ単体の受け付けや状態の基準は、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/kyumen-shuusa/",
    "t": "球面収差とは",
    "d": "光の通る高さでピントがずれる仕組み"
  },
  {
    "href": "/guide/iro-shuusa/",
    "t": "色収差とは",
    "d": "軸上色収差と倍率色収差、色消しの仕組み"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "球面収差と歪みを補正する仕組み"
  },
  {
    "href": "/guide/double-gauss/",
    "t": "ダブルガウスとは",
    "d": "絞りをはさんだ対称形の構成"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "焦点距離と画角",
    "d": "数字の読み方と画面サイズ"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  }
];

const FAQS = [
  {
    "q": "歪曲収差とディストーションは同じものですか？",
    "a": "同じものです。報告書は、歪曲収差をディストーションとも呼ぶと説明しています。"
  },
  {
    "q": "糸巻き型とたる型はどう違いますか？",
    "a": "倍率が大きくなるものが糸巻き型（正の歪曲収差）、小さくなるものがたる型（負の歪曲収差）です。"
  },
  {
    "q": "歪曲収差があると写真がぼけますか？",
    "a": "歪曲収差は、像のぼけではなく倍率の違いとして現れます。ぼけとして現れる球面収差やコマ収差とは性質が異なります。"
  },
  {
    "q": "カメラの中で補正できますか？",
    "a": "特許公報には、カメラの信号処理部が撮影画像に歪曲収差補正処理を施す例が記載されています。対応しているかどうかは、機種ごとの仕様で確認してください。"
  },
  {
    "q": "どのようなレンズ構成が歪曲収差を補正しやすいですか？",
    "a": "特許公報は、絞りの前後がほぼ対称なガウス型を、その対称性から歪曲収差の補正が簡単な構成として挙げています。"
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

export default function GuideWaikyokuShuusaPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "歪曲収差とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DISTORTION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          歪曲収差（ディストーション）とは？糸巻き型・たる型の違いと補正の方法
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズの説明や収差図に出てくる「歪曲収差」「ディストーション」の意味を説明します。出典は、国立科学博物館の報告書と、カメラ用レンズの特許公報です。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">報告書と特許公報からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">広角レンズ・ズームレンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2017年3月発行）と特許公報の内容にもとづきます。確認の手順は当サイトが整理したものです。
        </p>
      </article>
    </>
  );
}
