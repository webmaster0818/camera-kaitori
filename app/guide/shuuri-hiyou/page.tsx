import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラ・レンズの修理費用｜シグマの公開料金90本の集計（普通修理の中央値18,370円）と見積もりの仕組み【2026年12月14日確認】";
const DESC =
  "カメラ・レンズの修理費用を、シグマが公開しているレンズ90本の修理料金から集計しました（普通修理7,700〜45,430円・中央値18,370円）。リコー・ニコンの概算見積もりの仕組み、落下や水濡れが概算の対象外になる点、修理せずに売る場合の確認点もご説明します。";
const PATH = "/guide/shuuri-hiyou/";
const PAGE_DATE = "2026-12-14";
const CHECKED = "2026年12月14日";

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

const SRC = [{"name": "シグマ 点検・修理（修理可能製品と修理費用の一覧）", "url": "https://www.sigma-global.com/jp/support/repair/"}, {"name": "リコーイメージング 修理FAQ 修理料金についてよくあるご質問", "url": "https://www.ricoh-imaging.co.jp/japan/dc/support/repair/faqs/cost.html"}, {"name": "ニコン Q&A 修理料金（概算）の調べ方（2026年8月31日更新）", "url": "https://nij.nikon.com/support/faq/products/article?articleNo=000060989"}, {"name": "ニコン 修理・メンテナンス", "url": "https://nij.nikon.com/support/repair/"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "シグマのレンズ修理料金（公開されている90本の集計・税込）",
    "lead": "シグマは、修理可能な製品ごとに軽修理・普通修理・重修理の料金を公開しています。料金が金額で載っているレンズ90本を当サイトが集計しました（シネレンズなど「お問い合わせください」の製品は除いています）。",
    "head": [
      "区分",
      "料金が載っている本数",
      "最も安い",
      "中央値",
      "最も高い"
    ],
    "rows": [
      [
        "軽修理",
        "33本",
        "5,940円",
        "13,970円",
        "29,480円"
      ],
      [
        "普通修理",
        "90本",
        "7,700円",
        "18,370円",
        "45,430円"
      ],
      [
        "重修理",
        "88本",
        "15,070円",
        "32,780円",
        "88,000円"
      ]
    ],
    "note": "※ 中央値と本数は当サイトの集計です。普通修理が最も安いのは Contemporary 16mm F1.4 DC DN など（7,700円）、重修理が最も高いのは Sports 200mm F2 DG OS（88,000円）です。所要期間の目安は、いずれも7〜10営業日と記載されています。"
  },
  {
    "h2": "シグマのカメラ・アクセサリーの修理料金（税込）",
    "lead": "レンズ以外の製品も、同じ一覧に料金が載っています。",
    "head": [
      "製品",
      "普通修理",
      "重修理"
    ],
    "rows": [
      [
        "fp・fp L",
        "15,400〜35,200円",
        "35,200〜66,000円"
      ],
      [
        "BF",
        "22,000〜49,500円",
        "55,000〜132,000円"
      ],
      [
        "MOUNT CONVERTER MC-11・MC-21",
        "7,700円",
        "15,070円"
      ],
      [
        "ELECTRONIC FLASH EF-630",
        "9,350円",
        "17,050円"
      ]
    ],
    "note": "※ シグマは、ソニーA用・ペンタックスK用の一部のレンズについて、修理サポートを終了したと記載しています。"
  },
  {
    "h2": "概算見積もりと正式見積もりの違い（リコー・ニコンの案内）",
    "lead": "メーカーが公開している修理料金の多くは概算です。実際の料金は、製品を預けた後の正式見積もりで決まります。",
    "head": [
      "項目",
      "リコーイメージング",
      "ニコン"
    ],
    "rows": [
      [
        "概算料金の調べ方",
        "一部の機種で現象ごとの概算料金を公開",
        "「概算料金お見積もり」で機種と故障内容、保証状況を選ぶと表示"
      ],
      [
        "概算料金の性質",
        "過去の修理データから算出した目安で、その料金での修理を約束するものではない",
        "—"
      ],
      [
        "落下・水濡れなど",
        "落下・衝撃・冠水・砂や泥かぶりなどの故障は概算料金では対応せず、製品を見てから見積もり",
        "—"
      ],
      [
        "見積もりの料金",
        "修理を実施する場合は無料。見積もり後に修理をキャンセルした場合は見積もり診断料がかかる",
        "—"
      ],
      [
        "修理料金以外にかかる費用",
        "—",
        "ピックアップサービスの利用料、または返送時の送料"
      ]
    ]
  }
];

const SUMMARY = [
  "シグマが公開しているレンズ90本の修理料金を集計すると、普通修理は7,700〜45,430円（中央値18,370円）、重修理は15,070〜88,000円（中央値32,780円）でした（いずれも税込）。",
  "リコーイメージングは、公開している修理料金は過去の修理データから算出した概算の目安で、その料金での修理を約束するものではないとしています。落下や冠水などが原因の故障は、製品を見てから見積もります。",
  "リコーイメージングでは、修理を実施する場合の見積もりは無料で、見積もり後にキャンセルすると見積もり診断料がかかります。ニコンは、ピックアップサービスの利用料か返送時の送料が修理料金とは別にかかると案内しています。",
  "修理費用が売却額を上回る場合や、メーカーの修理対応期間が終わった機種は、故障品として売る方法もあります。故障品を受け付けるかどうかは買取店によって異なります。"
];

const STEPS = [
  {
    "t": "メーカーの概算料金を調べる",
    "d": "シグマは製品ごとの料金、リコーイメージングは一部機種の現象ごとの概算料金、ニコンは機種と故障内容を選ぶ概算見積もりを公開しています。"
  },
  {
    "t": "修理対応期間が終わっていないか確かめる",
    "d": "メーカーの修理対応期間が終わった機種は、修理を受け付けてもらえない場合があります。シグマもソニーA用・ペンタックスK用の一部のレンズで修理サポートを終了しています。"
  },
  {
    "t": "正式見積もりの条件を確かめる",
    "d": "見積もり後に修理をキャンセルすると、見積もり診断料がかかる場合があります（リコーイメージング）。申し込む前に条件を確認します。"
  },
  {
    "t": "修理せずに売った場合の金額と比べる",
    "d": "故障品の買取を受け付ける店もあります。修理費用と、故障品として売った場合の査定額を比べてから決めます。"
  }
];

const LINKS = [
  {
    "href": "/guide/rakka/",
    "t": "カメラを落としたときの修理",
    "d": "落下・液晶モニターの割れの見積もりと保証"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "キヤノン・ニコン・リコーのメーカー修理の受付状況"
  },
  {
    "href": "/guide/suibotsu/",
    "t": "カメラが水没したときの修理",
    "d": "メーカーの案内と見積もり・料金の扱い"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラ・ジャンク品を売る",
    "d": "状態の申告方法と故障品の受付"
  },
  {
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "キヤノンの修理対応期間の一覧"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "メーカーの点検・清掃サービスの料金"
  },
  {
    "href": "/maker/sigma/",
    "t": "シグマの買取",
    "d": "レンズ・fp・dp Quattro の公開価格"
  }
];

const FAQS = [
  {
    "q": "レンズの修理費用はいくらくらいですか？",
    "a": "シグマが公開しているレンズ90本の料金では、普通修理が7,700〜45,430円（中央値18,370円）、重修理が15,070〜88,000円（中央値32,780円）です（税込・当サイトの集計）。ほかのメーカーの料金は、各社の概算見積もりで確認できます。"
  },
  {
    "q": "修理の見積もりに料金はかかりますか？",
    "a": "リコーイメージングでは、修理を実施する場合は見積もり料金・見積もり診断料はかかりません。見積もり後に修理をキャンセルした場合は、見積もり診断料がかかります。"
  },
  {
    "q": "カメラを落として壊した場合も、公開されている料金で直せますか？",
    "a": "リコーイメージングは、公開している料金は自然故障の場合の料金で、落下・衝撃・冠水・砂や泥かぶりなどが原因の故障は製品を見てから見積もるとしています。"
  },
  {
    "q": "修理料金のほかにかかる費用はありますか？",
    "a": "ニコンは、ピックアップサービスを使う場合はサービス利用料、自分で発送する場合は返送時の送料がかかると案内しています。"
  },
  {
    "q": "修理するか売るか迷ったときはどうすればよいですか？",
    "a": "メーカーの概算料金と、故障品として売った場合の査定額を比べます。修理対応期間が終わった機種は修理を受け付けてもらえない場合があるため、先に確認します。"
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

export default function GuideShuuriHiyouPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラ・レンズの修理費用", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">REPAIR COST</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラ・レンズの修理費用｜シグマの公開料金90本の集計と見積もりの仕組み
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラ・レンズの修理にかかる費用を、メーカーが公開している修理料金と見積もりの案内から整理しました。修理するか、故障品として売るかを決めるための確認点もご説明します。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公式情報からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">修理するか売るかを決めるときの確認点</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、本数・中央値の集計と一覧への整理は当サイトが行いました。実際の修理料金は製品の状態によって異なり、正式見積もりで決まります。料金は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
