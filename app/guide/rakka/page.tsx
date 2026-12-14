import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラを落としたときの修理｜落下・液晶モニターの割れの見積もりと保証の扱い（ニコン・リコー・ソニー）【2026年12月15日確認】";
const DESC = "カメラやレンズを落とした・液晶モニターが割れたときの修理の扱いを、ニコン・リコーイメージング・ソニー・キヤノンの公式の案内から整理しました。リコーは落下・衝撃が原因の故障は概算料金では対応できずカメラを見て見積もるとし、ニコンは修理後6か月の無料再修理の対象から落下による故障を除いています。";
const PATH = "/guide/rakka/";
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
    "name": "リコーイメージング 修理料金についてよくあるご質問",
    "url": "https://www.ricoh-imaging.co.jp/japan/dc/support/repair/faqs/cost.html"
  },
  {
    "name": "ニコン 修理サービス規約",
    "url": "https://nij.nikon.com/support/repair/legal.html"
  },
  {
    "name": "ニコン Z6III オンラインマニュアル「カメラとバッテリーの使用上のご注意」",
    "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_and_battery_cautions_394.html"
  },
  {
    "name": "ソニー ILCE-7SM3（α7S III）ヘルプガイド「使用上のご注意」",
    "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/1001P_precautions.html"
  },
  {
    "name": "ソニー 引き取り修理サービス",
    "url": "https://www.sony.jp/support/repair/flow/pick-up.html"
  },
  {
    "name": "キヤノン EOS R100 製品マニュアル「取り扱い上のご注意」",
    "url": "https://cam.start.canon/ja/C015/manual/html/UG-00_Before_0100.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "落下・液晶モニターの割れについてのメーカーの案内",
    "lead": "各社の使用説明書やヘルプガイドに書かれている内容です。",
    "head": [
      "メーカー（出典）",
      "記載の内容"
    ],
    "rows": [
      [
        "ニコン（Z6III の使用上のご注意）",
        "カメラやレンズを落としたり、ぶつけたりしないよう注意を促しています。強い衝撃や振動を加えると、破損したり精密に調整された部分に悪影響を及ぼすとしています。画像モニターが破損した場合は、ガラスの破片などでけがをするおそれがあり、中の液晶が皮膚や目に付着したり口に入ったりしないよう注意するよう案内しています。"
      ],
      [
        "ソニー（α7S III のヘルプガイド）",
        "落下防止のためにショルダーストラップを取り付けて使うよう案内しています。モニターを強く押すと、ムラが出たりモニターの故障の原因になったりするとしています。"
      ],
      [
        "キヤノン（EOS R100 の取り扱い上のご注意）",
        "カメラは精密機器のため、落としたり衝撃を与えたりしないよう案内しています。精密な回路が内蔵されているため、自分で分解しないよう注意を促しています。"
      ]
    ]
  },
  {
    "h2": "修理を依頼するときの見積もり・保証の扱い",
    "lead": "落下や衝撃が原因の故障は、自然故障とは別に扱われます。各社の公式サイトの記載は次のとおりです。",
    "head": [
      "メーカー（出典）",
      "記載の内容"
    ],
    "rows": [
      [
        "リコーイメージング（修理料金のFAQ）",
        "落下等による故障は、修理受付窓口に直接見積もりを依頼するよう案内しています。Webで公開している料金は自然故障の場合の料金で、落下・衝撃が原因の故障は概算料金では対応できず、カメラを見たうえで見積もります。見積もり後にキャンセルした場合は見積もり診断料がかかり、宅配便で送った場合は未修理返却の際に代金引換（現金）で支払います。"
      ],
      [
        "ニコン（修理サービス規約 第8条・第9条）",
        "保証規定の適用期間内でも、製品の状態等により有料修理となる場合があります。修理納品書の発行日から6か月以内に同じ箇所に同じ故障が生じた場合は無料で再修理しますが、落下による故障や外的な負荷による故障は除かれています。"
      ],
      [
        "ニコン（修理サービス規約 第6条）",
        "修理品に貼られたシールや液晶保護シート等は、作業の必要に応じて取り除く場合があり、原状回復はできないとしています。申し込み前に取り外すよう案内しています。"
      ],
      [
        "ソニー（引き取り修理サービス）",
        "修理料金（技術料＋部品代）と輸送料を支払います。修理を行わなかった場合も輸送料がかかります。書面の見積書（社印入り）の発行は5,500円（税込）です。"
      ]
    ],
    "note": "※ 修理料金は製品と故障の状態によって異なります。正確な金額は、各社の修理窓口で見積もりを取ってご確認ください。"
  }
];

const SUMMARY = [
  "リコーイメージングは、Webで公開している修理料金は自然故障の場合の料金で、落下・衝撃が原因の故障は概算料金では対応できず、カメラを見たうえで見積もるとしています。見積もり後に修理をキャンセルすると、見積もり診断料がかかります。",
  "ニコンの修理サービス規約は、修理後6か月以内の同じ故障の無料再修理の対象から、落下による故障を除いています。保証規定の適用期間内でも、製品の状態等により有料修理となる場合があるとしています。",
  "ニコンの使用説明書は、画像モニターが破損した場合はガラスの破片などでけがをするおそれがあり、中の液晶が皮膚や目に付着しないよう注意するよう案内しています。",
  "ソニーの引き取り修理は、修理料金（技術料＋部品代）と輸送料を支払う仕組みで、修理を行わなかった場合も輸送料がかかります。"
];

const STEPS = [
  {
    "t": "割れたモニターに触れないようにする",
    "d": "ニコンは、画像モニターが破損した場合はガラスの破片などでけがをするおそれがあり、中の液晶が皮膚や目に付着したり口に入ったりしないよう注意するよう案内しています。"
  },
  {
    "t": "自分で分解しない",
    "d": "キヤノンは、カメラには精密な回路が内蔵されているため、自分で分解しないよう案内しています。"
  },
  {
    "t": "メーカーの修理窓口に見積もりを依頼する",
    "d": "落下・衝撃が原因の故障は概算料金では対応できず、カメラを見たうえで見積もる扱いです（リコーイメージング）。見積もり後にキャンセルすると見積もり診断料がかかる場合があるため、事前に条件を確認します。"
  },
  {
    "t": "修理しない場合は故障品として状態を申告する",
    "d": "修理費用が見合わない場合は、故障品として売る方法もあります。落としたことやモニターの割れは、査定の申し込み時に伝えます。故障品を受け付けるかどうかは買取店によって異なります。"
  }
];

const LINKS = [
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "シグマの公開料金の集計と見積もり"
  },
  {
    "href": "/guide/suibotsu/",
    "t": "カメラが水没したときの修理",
    "d": "メーカーの案内と見積もり・料金の扱い"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "メーカーが挙げる衝撃・水・砂・結露・高温"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラ・ジャンクを売る",
    "d": "状態の申告方法と故障品の受付"
  },
  {
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  }
];

const FAQS = [
  {
    "q": "カメラを落としたら修理代はいくらですか？",
    "a": "製品と状態によって異なります。リコーイメージングは、落下・衝撃が原因の故障は公開している概算料金では対応できず、カメラを見たうえで見積もるとしています。"
  },
  {
    "q": "液晶モニターが割れたときに気をつけることは？",
    "a": "ニコンは、画像モニターが破損した場合はガラスの破片などでけがをするおそれがあり、中の液晶が皮膚や目に付着したり口に入ったりしないよう注意するよう案内しています。"
  },
  {
    "q": "保証期間内なら落下の修理は無料ですか？",
    "a": "ニコンの修理サービス規約は、保証規定の適用期間内でも製品の状態等により有料修理となる場合があるとしています。お使いの製品の保証書の規定をご確認ください。"
  },
  {
    "q": "修理後にまた同じ箇所が壊れた場合は？",
    "a": "ニコンは、修理納品書の発行日から6か月以内に同じ箇所に同じ故障が生じた場合は無料で再修理するとしていますが、落下による故障はこの対象から除かれています。"
  },
  {
    "q": "落としたカメラは売れますか？",
    "a": "故障品やジャンク品を受け付ける買取店があります。受付の条件は店によって異なるため、当サイトの「壊れたカメラ・ジャンクを売る」のページで各社の記載を確認できます。"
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

export default function GuideRakkaPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの落下と修理", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DROP DAMAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラを落としたときの修理｜落下・液晶モニターの割れの見積もりと保証の扱い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラやレンズを落としたとき、液晶モニターが割れたときの注意点と、メーカーに修理を依頼する場合の見積もり・保証の扱いを、ニコン・リコーイメージング・ソニー・キヤノンの公式サイトの案内から整理しました。修理せずに手放す場合の確認点もご説明します。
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
          <h2 className="section-title mb-2">カメラを落としたときの手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。落下による故障の修理の可否や料金は製品と状態によって異なるため、各社の修理窓口でご確認ください。
        </p>
      </article>
    </>
  );
}
