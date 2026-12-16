import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "フィルムカメラの修理｜キヤノン・ニコン・リコー（ペンタックス）のメーカー修理の受付状況【2026年12月15日確認】";
const DESC = "フィルムカメラをメーカーで修理できるかを、キヤノン・ニコン・リコーイメージングの公式の修理対応一覧で確認しました。キヤノンは EOS-1V などが修理対応終了、ニコンのフィルム一眼レフで修理受付可能なのは F6 のみ、リコーはフィルム一眼レフを修理できないとしています。";
const PATH = "/guide/film-camera-shuuri/";
const PAGE_DATE = "2026-12-15";
const CHECKED = "2026年12月15日";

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
    "name": "キヤノン 修理対応期間 個人のお客さま向け商品一覧",
    "url": "https://canon.jp/support/repair/period"
  },
  {
    "name": "キヤノン 修理対応期間 終了商品一覧",
    "url": "https://canon.jp/support/repair/parts-limit"
  },
  {
    "name": "ニコン 修理受付可能な製品一覧（フィルム一眼レフカメラ）",
    "url": "https://nij.nikon.com/support/web_repair/PartsgraphRefer?categoryCode=1"
  },
  {
    "name": "ニコン 修理受付が可能なニコン製品の確認方法",
    "url": "https://nij.nikon.com/support/faq/products/article?articleNo=000061006"
  },
  {
    "name": "ニコン 【期間限定】MF旧製品メンテナンスサービス",
    "url": "https://nij.nikon.com/support/repair/discontinue/"
  },
  {
    "name": "リコーイメージング 修理可能製品一覧",
    "url": "https://www.ricoh-imaging.co.jp/japan/support/repair_list.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "メーカー3社のフィルムカメラ修理の受付状況",
    "lead": "各社の公式サイトに掲載されている修理対応の一覧をもとにまとめました。一覧に載っていない製品の扱いは、各社とも修理窓口への問い合わせを案内しています。",
    "head": [
      "メーカー",
      "公式の一覧の記載",
      "フィルムカメラの扱い"
    ],
    "rows": [
      [
        "キヤノン",
        "修理対応期間 終了商品一覧（2026年12月1日現在）",
        "フィルム一眼レフ11機種（EOS-1V・EOS-1V HS・EOS 3000N・EOS KissIII（ブラック・シルバー）・EOS KissIII L・EOS Kiss 5・EOS Kiss 7・EOS Kiss Lite・EOS 3・EOS 7・EOS 7s）が修理対応終了。修理対応期間の一覧（個人のお客さま向け）にはフィルム一眼レフの掲載がありません"
      ],
      [
        "ニコン",
        "修理受付可能な製品一覧",
        "フィルム一眼レフカメラは F6 のみ掲載。修理受付可能な製品でも、故障状態や修理部品によっては修理できない場合があるとしています"
      ],
      [
        "リコーイメージング（ペンタックス）",
        "修理可能製品一覧（2026年12月1日現在）",
        "フィルム一眼レフ・フィルムコンパクト（PENTAX 17を除く）は全製品の補修部品在庫終了のため修理不可。掲載は PENTAX 17、中判の 67 II・645N II"
      ]
    ],
    "note": "※ キヤノンの終了商品一覧は「2000年以降の発売で部品交換を伴う修理対応が終了した主な商品」を掲載したものです。一覧にない商品は、修理依頼の前に問い合わせるよう案内しています。"
  },
  {
    "h2": "メーカーが案内している修理の注意事項",
    "lead": "一覧に載っている製品でも、修理を受けられない場合があります。各社の記載は次のとおりです。",
    "head": [
      "メーカー",
      "記載の内容"
    ],
    "rows": [
      [
        "キヤノン",
        "修理対応期間の一覧について、リストにない商品は修理を承ることができないとし、修理対応期間が終了した商品の一覧を別に掲載しています。"
      ],
      [
        "ニコン",
        "修理部品を保有している製品の一覧であり、修理部品の在庫状況により点検・修理の受付が困難な場合があるとしています。MF旧製品メンテナンスサービス（2026年9月1日〜10月30日受付）は、修理センターへの直送か電話での申し込みのみで、チタンボディー・ゴールドボディー・交換式ファインダーは対象外でした。"
      ],
      [
        "リコーイメージング",
        "生産終了後長期間が経過した製品は、補修部品在庫の終了や経年変化により修理後の性能を保証できないため、修理できない場合があるとしています。限定モデルは掲載していないため、標準モデルで確認するよう案内しています。"
      ]
    ]
  }
];

const SUMMARY = [
  "キヤノンの「修理対応期間 終了商品一覧」（2026年12月1日現在）には、フィルム一眼レフの EOS-1V・EOS-1V HS・EOS 3・EOS 7 など11機種と、オートボーイ・IXY などのフィルムコンパクトカメラが、部品交換を伴う修理対応が終了した商品として掲載されています。",
  "ニコンの「修理受付可能な製品一覧」では、フィルム一眼レフカメラの区分に掲載されている製品は F6 の1機種です。生産終了後長期間が経過した製品の部品交換を伴う修理やオーバーホールは、修理センターに確認するよう案内しています。",
  "リコーイメージングの「修理可能製品一覧」（2026年12月1日現在）は、フィルム一眼レフカメラとフィルムコンパクトカメラ（PENTAX 17を除く）は全製品の補修部品在庫終了のため修理ができないとしています。フィルムカメラで掲載されているのは PENTAX 17、中判の 67 II・645N II です。",
  "ニコンが F・F2・F3・FM/FM2・FE/FE2 の各シリーズなどを対象に行っていた「MF旧製品メンテナンスサービス」は、2026年10月30日でお申し込みの受け付けを終了しています。"
];

const STEPS = [
  {
    "t": "カメラの機種名を確かめる",
    "d": "機種名は本体の前面や上面、底面に刻印されています。機種名がわかると、メーカーの修理対応の一覧で受付の可否を確認できます。"
  },
  {
    "t": "メーカーの一覧で修理の可否を確認する",
    "d": "キヤノンは修理対応期間の一覧と終了商品の一覧、ニコンは修理受付可能な製品一覧、リコーイメージングは修理可能製品一覧を公開しています。一覧にない機種は、各社の修理窓口にお問い合わせください。"
  },
  {
    "t": "メーカーで修理できない場合の選択肢を考える",
    "d": "メーカーの修理が終了した機種は、メーカー以外の修理業者に相談する方法があります。修理の可否や料金は業者によって異なるため、見積もりを取ってから決めます。"
  },
  {
    "t": "修理せずに売る場合は状態を申告する",
    "d": "動かないフィルムカメラでも、故障品として受け付ける買取店があります。シャッターが切れない、露出計が動かないなどの症状は、査定の申し込み時に伝えます。"
  }
];

const LINKS = [
  {
    "href": "/film/",
    "t": "フィルムカメラ買取はどこがいい？",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "シグマの公開料金の集計"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラ・ジャンクを売る",
    "d": "状態の申告方法"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "売る前に確認する7つのポイント"
  },
  {
    "href": "/maker/nikon/",
    "t": "ニコンのカメラ買取",
    "d": "F・Z マウントの見分け方"
  },
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い・6機種の仕様"
  },
  {"href": "/guide/film-camera-denchi/", "t": "フィルムカメラの電池の種類", "d": "LR・SR・CRと水銀電池の見分け方"}
];

const FAQS = [
  {
    "q": "フィルムカメラはメーカーで修理できますか？",
    "a": "機種によります。2026年12月15日時点で、ニコンの修理受付可能な製品一覧に載っているフィルム一眼レフは F6 のみです。リコーイメージングはフィルム一眼レフの修理ができないとしており、キヤノンは EOS-1V などのフィルム一眼レフを修理対応終了の商品として掲載しています。"
  },
  {
    "q": "キヤノンのフィルム一眼レフは修理できますか？",
    "a": "キヤノンの修理対応期間 終了商品一覧（2026年12月1日現在）には、EOS-1V・EOS-1V HS・EOS 3・EOS 7 などのフィルム一眼レフが、部品交換を伴う修理対応が終了した商品として掲載されています。一覧にない商品は、修理依頼の前にキヤノンに問い合わせるよう案内されています。"
  },
  {
    "q": "ペンタックスのフィルムカメラは修理できますか？",
    "a": "リコーイメージングの修理可能製品一覧（2026年12月1日現在）は、フィルム一眼レフカメラとフィルムコンパクトカメラ（PENTAX 17を除く）は全製品の補修部品在庫終了のため修理できないとしています。フィルムカメラでは PENTAX 17、中判の 67 II・645N II が一覧に掲載されています。"
  },
  {
    "q": "ニコンの MF 旧製品メンテナンスサービスは今も申し込めますか？",
    "a": "ニコンの案内では、MF旧製品メンテナンスサービスは2026年10月30日でお申し込みの受け付けを終了しています。受付期間は2026年9月1日から10月30日まででした。"
  },
  {
    "q": "修理できないフィルムカメラは売れますか？",
    "a": "故障品やジャンク品を受け付ける買取店があります。受付の条件は店によって異なるため、当サイトの「フィルムカメラ買取はどこがいい？」のページで各社の公式の記載を確認できます。"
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

export default function GuideFilmCameraShuuriPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "フィルムカメラの修理", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FILM CAMERA REPAIR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          フィルムカメラの修理｜キヤノン・ニコン・リコー（ペンタックス）のメーカー修理の受付状況
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          フィルムカメラの修理をメーカーに依頼できるかどうかを、キヤノン・ニコン・リコーイメージング（ペンタックス）の公式サイトに掲載されている修理対応の一覧から整理しました。メーカーで修理できない場合の選択肢と、修理せずに手放す場合の確認点もご説明します。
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
          <h2 className="section-title mb-2">修理するか手放すかを決めるときの確認点</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。修理の受付状況は部品の在庫により変わることがあるため、修理を依頼する前に各社の修理窓口で最新の状況をご確認ください。
        </p>
      </article>
    </>
  );
}
