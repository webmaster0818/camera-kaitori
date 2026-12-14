import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラが水没したときの修理｜メーカーの案内と見積もり・料金の扱い（キヤノン・ニコン・リコー）【2026年12月15日確認】";
const DESC = "カメラが水に濡れた・水没したときの対処と修理の扱いを、キヤノン・ニコン・リコーイメージング・ソニーの公式の案内から整理しました。キヤノンは早めに修理受付窓口に相談するよう案内し、リコーは冠水が原因の故障は概算料金では対応できず製品を見て見積もるとしています。";
const PATH = "/guide/suibotsu/";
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
    "name": "キヤノン EOS R100 製品マニュアル「取り扱い上のご注意」",
    "url": "https://cam.start.canon/ja/C015/manual/html/UG-00_Before_0100.html"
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
    "name": "リコーイメージング 修理料金についてよくあるご質問",
    "url": "https://www.ricoh-imaging.co.jp/japan/dc/support/repair/faqs/cost.html"
  },
  {
    "name": "リコーイメージング 修理可能製品一覧",
    "url": "https://www.ricoh-imaging.co.jp/japan/support/repair_list.html"
  },
  {
    "name": "ニコン 修理サービス規約",
    "url": "https://nij.nikon.com/support/repair/legal.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "水に濡れたときのメーカーの案内",
    "lead": "各社の使用説明書やヘルプガイドに書かれている内容です。",
    "head": [
      "メーカー（出典）",
      "記載の内容"
    ],
    "rows": [
      [
        "キヤノン（EOS R100 の取り扱い上のご注意）",
        "防水構造になっていないため、水中では使用できません。水に濡れてしまったときは、早めに修理受付窓口に相談します。水滴は乾いたきれいな布で、潮風は固くしぼったきれいな布でふき取ります。"
      ],
      [
        "ニコン（Z6III の使用上のご注意）",
        "水にぬらさないよう注意を促しています。内部に水滴が入ると部品がさびつき、修理費用が高額になるだけでなく、修理不能になることがあるとしています。"
      ],
      [
        "ソニー（α7S III のヘルプガイド）",
        "防じん・防滴に配慮した構造でも、ほこりや水滴の浸入を完全に防ぐものではないとしています。水・砂・ほこり・塩分などが残っていると故障の原因になるため、使用後に汚れた場合は清掃するよう案内しています。"
      ]
    ]
  },
  {
    "h2": "修理を依頼するときの見積もり・料金の扱い",
    "lead": "水濡れや水没が原因の故障は、自然故障とは別に扱われます。各社の公式サイトの記載は次のとおりです。",
    "head": [
      "メーカー",
      "記載の内容"
    ],
    "rows": [
      [
        "リコーイメージング（修理料金のFAQ）",
        "公開している料金は自然故障の場合のもので、落下・衝撃、冠水、水・ジュースかぶり、砂・泥かぶりなどが原因の故障は概算料金では対応できません。カメラを見たうえで見積もります。見積もり後にキャンセルした場合は見積もり診断料がかかります。"
      ],
      [
        "リコーイメージング（修理可能製品一覧）",
        "修理可能製品でも、外圧などによる著しい破損や浸水など、製品の状態によっては修理できない場合があるとしています。"
      ],
      [
        "ニコン（修理サービス規約）",
        "保証規定の適用期間内でも、製品の状態等により有料修理となる場合があります。修理後6か月以内の無料再修理の対象から、水・砂などの汚れや落下による故障は除かれています。罹災品修理の特別割引には罹災証明書（コピー可）が必要です。"
      ]
    ],
    "note": "※ 修理料金は製品と故障の状態によって異なります。正確な金額は、各社の修理窓口で見積もりを取ってご確認ください。"
  }
];

const SUMMARY = [
  "キヤノンの EOS R100 の使用説明書は、カメラは防水構造ではないため、水に濡れてしまったときは早めに修理受付窓口に相談するよう案内しています。水滴が付いたときは乾いたきれいな布で、潮風にあたったときは固くしぼったきれいな布でよくふき取るとしています。",
  "ニコンの使用説明書は、カメラ内部に水滴が入ると部品がさびつき、修理費用が高額になるだけでなく、修理不能になることがあるとしています。",
  "リコーイメージングは、Webで公開している修理料金は自然故障の場合の料金で、冠水や水・ジュースかぶりが原因の故障は概算料金では対応できず、カメラを見たうえで見積もるとしています。見積もり後に修理をキャンセルすると、見積もり診断料がかかります。",
  "ニコンの修理サービス規約は、保証規定の適用期間内でも製品の状態により有料修理になる場合があるとしています。罹災品の修理の特別割引には罹災証明書（コピー可）が必要です。"
];

const STEPS = [
  {
    "t": "水滴をふき取る",
    "d": "キヤノンは、水滴が付いたときは乾いたきれいな布で、潮風にあたったときは固くしぼったきれいな布でよくふき取るよう案内しています。"
  },
  {
    "t": "早めに修理窓口に相談する",
    "d": "キヤノンは、水に濡れてしまったときは早めに修理受付窓口に相談するよう案内しています。ニコンは、内部に水滴が入ると部品がさびつき、修理不能になることがあるとしています。"
  },
  {
    "t": "見積もりを取ってから修理するか決める",
    "d": "水濡れが原因の故障は、カメラを見たうえで見積もる扱いです（リコーイメージング）。見積もり後にキャンセルすると見積もり診断料がかかる場合があるため、事前に条件を確認します。"
  },
  {
    "t": "修理しない場合は故障品として状態を申告する",
    "d": "修理費用が見合わない場合は、故障品として売る方法もあります。水没したことは査定の申し込み時に伝えます。故障品を受け付けるかどうかは買取店によって異なります。"
  }
];

const LINKS = [
  {
    "href": "/guide/rakka/",
    "t": "カメラを落としたときの修理",
    "d": "落下・液晶モニターの割れの見積もりと保証"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "メーカーが挙げる衝撃・水・砂・結露・高温"
  },
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "シグマの公開料金の集計と見積もり"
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
    "href": "/guide/ketsuro/",
    "t": "カメラの結露対策",
    "d": "メーカー公式の防ぎ方と対処"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "キヤノン・ニコンの公式手順"
  }
];

const FAQS = [
  {
    "q": "カメラが水没したらどうすればよいですか？",
    "a": "キヤノンは、水に濡れてしまったときは早めに修理受付窓口に相談するよう案内しています。水滴は乾いたきれいな布で、潮風にあたったときは固くしぼったきれいな布でふき取るとしています。"
  },
  {
    "q": "水没したカメラは修理できますか？",
    "a": "状態によります。リコーイメージングは、浸水など製品の状態によっては修理できない場合があるとしています。ニコンは、内部に水滴が入ると部品がさびつき、修理不能になることがあるとしています。"
  },
  {
    "q": "水没の修理料金はいくらですか？",
    "a": "製品と状態によって異なります。リコーイメージングは、冠水や水かぶりが原因の故障は公開している概算料金では対応できず、カメラを見たうえで見積もるとしています。"
  },
  {
    "q": "保証期間内なら水没の修理は無料ですか？",
    "a": "ニコンの修理サービス規約は、保証規定の適用期間内でも製品の状態等により有料修理となる場合があるとしています。お使いの製品の保証書の規定をご確認ください。"
  },
  {
    "q": "水没したカメラは売れますか？",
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

export default function GuideSuibotsuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの水没と修理", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">WATER DAMAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラが水没したときの修理｜メーカーの案内と見積もり・料金の扱い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラが水に濡れたり水没したりしたときの対処と、メーカーに修理を依頼する場合の見積もり・料金の扱いを、キヤノン・ニコン・リコーイメージング・ソニーの公式サイトの案内から整理しました。修理せずに手放す場合の確認点もご説明します。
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
          <h2 className="section-title mb-2">カメラが水に濡れたときの手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。修理の可否や料金は製品と状態によって異なるため、各社の修理窓口でご確認ください。
        </p>
      </article>
    </>
  );
}
