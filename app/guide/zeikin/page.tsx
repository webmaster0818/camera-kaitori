import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラを売ったら税金はかかる？生活用動産の非課税・30万円の例外・50万円の特別控除を国税庁の説明で確認【2026年12月25日確認】";
const DESC =
  "カメラやレンズを売ったときの税金を、国税庁のタックスアンサー（No.3105・No.3152・No.1906）で整理しました。生活に使っていた品の売却が非課税になる条件、骨とうなど1個30万円を超える品の扱い、譲渡所得の50万円の特別控除、給与所得者の20万円の基準を表にしています。";
const PATH = "/guide/zeikin/";
const PAGE_DATE = "2026-12-25";
const CHECKED = "2026年12月25日";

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

const SRC = [{"name": "国税庁 タックスアンサー No.3105 譲渡所得の対象となる資産と課税方法", "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3105.htm"}, {"name": "国税庁 タックスアンサー No.3152 譲渡所得の計算のしかた（総合課税）", "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3152.htm"}, {"name": "国税庁 タックスアンサー No.1906 給与所得者がネットオークション等により副収入を得た場合", "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1906.htm"}, {"name": "国税庁 タックスアンサー No.1900 給与所得者で確定申告が必要な人", "url": "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "売ったときの所得の区分（国税庁の説明）",
    "lead": "国税庁のタックスアンサーの記載を、カメラを売る場面に当てはめて整理しました。どの区分に当たるかは、品物の使い方や売り方によって決まります。",
    "head": [
      "場面",
      "国税庁の説明",
      "出典"
    ],
    "rows": [
      [
        "生活に使っていた品を売る",
        "家具・じゅう器・通勤用の自動車・衣服などの生活に通常必要な動産の譲渡による所得は課税されない",
        "No.3105"
      ],
      [
        "1個または1組30万円を超える貴金属・宝石・書画・骨とうを売る",
        "生活用動産の非課税から除かれる",
        "No.3105"
      ],
      [
        "フリマアプリやネットオークションで個人で売る",
        "衣服・雑貨・家電などの資産の売却による所得は、一般的に雑所得。生活の用に供している資産（古着や家財など）の売却による所得は非課税で、損失は生じていないものとみなされる",
        "No.1906"
      ],
      [
        "同じような品を継続的に売る",
        "相当の期間にわたり継続的に譲渡している場合の所得は、事業所得または雑所得",
        "No.3105"
      ],
      [
        "事業に使っていた品を売る",
        "使用可能期間が1年未満の減価償却資産、取得価額が10万円未満の減価償却資産（業務の性質上基本的に重要なものを除く）などを譲渡した場合の所得は、事業所得または雑所得",
        "No.3105"
      ]
    ],
    "note": "※ 国税庁の例示にカメラそのものは載っていません。個別の判断は、税務署または税理士にご確認ください。"
  },
  {
    "h2": "譲渡所得になる場合の計算（No.3152）",
    "lead": "土地・建物・株式等以外の資産を売った譲渡所得は、給与所得などと合わせて総合課税の対象になります。計算式は次のとおりです。",
    "head": [
      "項目",
      "内容"
    ],
    "rows": [
      [
        "計算式",
        "譲渡価額 −（取得費 ＋ 譲渡費用）− 50万円"
      ],
      [
        "取得費",
        "一般に購入代金。使用や期間の経過で減価する資産は、減価償却費相当額を控除した金額"
      ],
      [
        "譲渡費用",
        "売るために直接かかった費用"
      ],
      [
        "特別控除",
        "その年の長期と短期の譲渡益の合計額に対して50万円"
      ],
      [
        "長期と短期",
        "所有期間が5年を超えると長期。長期譲渡所得はその2分の1が総合課税の対象"
      ]
    ]
  },
  {
    "h2": "給与所得者の確定申告の基準（No.1900・No.1906）",
    "lead": "会社員などの給与所得者が、給与以外に所得を得た場合の基準です。",
    "head": [
      "条件",
      "確定申告"
    ],
    "rows": [
      [
        "給与を1か所から受け、その給与の全部が源泉徴収の対象で、給与所得・退職所得以外の所得の合計額が20万円を超える",
        "必要（確定申告をすれば税金が還付される人を除く）"
      ],
      [
        "生活の用に供している資産（古着や家財など）の売却による所得",
        "非課税のため、この所得について確定申告は不要"
      ]
    ],
    "note": "※ 20万円は売却額ではなく所得の金額の基準です。"
  }
];

const SUMMARY = [
  "国税庁は、家具・じゅう器・通勤用の自動車・衣服などの「生活に通常必要な動産」を売った所得は課税されないと説明しています（No.3105）。フリマアプリなどで生活の用に供している資産を売った所得も非課税としています（No.1906）。",
  "ただし、貴金属・宝石・書画・骨とうなどで1個または1組の価額が30万円を超えるものは、非課税から除かれます。",
  "譲渡所得になる場合は「譲渡価額 −（取得費＋譲渡費用）− 50万円」で計算します。所有期間が5年を超える長期譲渡所得は、その2分の1が課税の対象です（No.3152）。",
  "給与を1か所から受けている人は、給与以外の所得の合計が20万円を超えると確定申告が必要です（No.1900）。国税庁の例示にカメラそのものは載っていないため、高額な品や継続的な売却は税務署か税理士にご確認ください。"
];

const STEPS = [
  {
    "t": "生活に使っていた品か、事業や転売のための品かを分ける",
    "d": "国税庁の説明では、生活に通常必要な動産の売却と、継続的な売却や事業用の資産の売却とで扱いが異なります。"
  },
  {
    "t": "1個または1組で30万円を超えるか確かめる",
    "d": "骨とうなどで1個または1組30万円を超える品は、生活用動産の非課税から除かれます。セットで売る場合は1組としての価額も確認します。"
  },
  {
    "t": "購入時の金額と売るための費用を記録しておく",
    "d": "譲渡所得の計算では、取得費（一般に購入代金）と譲渡費用（売るために直接かかった費用）を差し引きます。買取店の買取明細や購入時の領収書を保管しておきます。"
  },
  {
    "t": "判断に迷う場合は税務署に相談する",
    "d": "国税庁は、税についての相談窓口を案内しています。高額な品や多数の品を売る場合は、売る前に確認します。"
  }
];

const LINKS = [
  {
    "href": "/situation/tairyou/",
    "t": "カメラ・レンズの大量売却",
    "d": "コレクションや機材一式の売り方"
  },
  {
    "href": "/situation/ihin/",
    "t": "遺品のカメラを売るには",
    "d": "実家整理で出てきたカメラ"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "売る前に確かめる点"
  },
  {
    "href": "/guide/erabikata/",
    "t": "カメラ買取はどこに依頼するべきか",
    "d": "専門店・総合買取・出張買取・フリマの使い分け"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "法定耐用年数5年と修理対応期間"
  }
];

const FAQS = [
  {
    "q": "使わなくなったカメラを買取店に売ると税金はかかりますか？",
    "a": "国税庁は、生活に通常必要な動産の譲渡による所得は課税されないと説明しています。ただし、骨とうなどで1個または1組30万円を超えるものは除かれます。国税庁の例示にカメラそのものは載っていないため、高額な品は税務署か税理士にご確認ください。"
  },
  {
    "q": "フリマアプリでカメラを売った場合も同じですか？",
    "a": "国税庁は、フリマアプリなどを使った個人取引で生活の用に供している資産を売った所得は非課税としています。一方、衣服・雑貨・家電などの資産の売却による所得は一般的に雑所得としており、継続的に売っている場合は事業所得または雑所得になります。"
  },
  {
    "q": "会社員がカメラを売った場合、いくらから確定申告が必要ですか？",
    "a": "給与を1か所から受けている人は、給与所得・退職所得以外の所得の合計額が20万円を超えると確定申告が必要です（確定申告をすれば税金が還付される人を除く）。20万円は売却額ではなく、所得の金額で判断します。"
  },
  {
    "q": "譲渡所得の50万円の控除とは何ですか？",
    "a": "総合課税の譲渡所得を計算するときに差し引く特別控除です。その年の長期と短期の譲渡益の合計額に対して50万円で、譲渡益が50万円以下のときはその金額までしか控除できません。"
  },
  {
    "q": "買ったときより安く売った場合はどうなりますか？",
    "a": "国税庁は、生活の用に供している資産の売却について、損失は生じていないものとみなすと説明しています。"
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

export default function GuideZeikinPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラを売ったときの税金", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TAX</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラを売ったら税金はかかる？生活用動産の非課税・30万円の例外・50万円の特別控除
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラやレンズを売ったときに税金がかかるかどうかを、国税庁のタックスアンサーの記載にもとづいてご説明します。当サイトは税務の助言を行う立場にないため、個別の判断は税務署または税理士にご確認ください。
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
          <h2 className="section-title mb-2">売る前に確認すること</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、場面ごとの整理は当サイトが行いました。税法の解釈や個別の課税関係を判断するものではありません。法令や取扱いは変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
