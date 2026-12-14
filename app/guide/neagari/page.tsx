import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの値上がり｜2026年のメーカー価格改定7件（富士フイルム・ニコン・リコー・ソニー）と売却前の確認点【2026年12月14日確認】";
const DESC =
  "カメラの値上がりについて、2026年にメーカーが公式に発表した国内価格改定7件（富士フイルム3件・ニコン・リコー2件・ソニー）の対象製品と改定率を一覧にしました。X100VI・GR IV・Z50II などの対象機種、販売終了の案内、売却や下取りを考えるときの確認点もご説明します。";
const PATH = "/guide/neagari/";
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

const SRC = [{"name": "富士フイルムイメージングシステムズ デジタルカメラ・交換レンズ・インスタントカメラ・スマートフォンプリンター国内価格改定のお知らせ（2026年9月30日）", "url": "https://www.fujifilm.com/ffis/ja/news/197"}, {"name": "富士フイルムイメージングシステムズ レンズ付フィルム「写ルンです」・instax“チェキ”用インスタントフィルムの国内価格改定のお知らせ（2026年3月31日）", "url": "https://www.fujifilm.com/ffis/ja/news/188"}, {"name": "富士フイルムイメージングシステムズ 撮影用フィルター製品の価格改定および一部製品の販売終了のご案内（2026年11月5日）", "url": "https://www.fujifilm.com/ffis/ja/news/202"}, {"name": "富士フイルムイメージングシステムズ instax SQUARE SQ1 国内販売終了のご案内（2026年10月27日）", "url": "https://www.fujifilm.com/ffis/ja/news/201"}, {"name": "ニコン 一部製品の価格改定のお知らせ（2026年5月18日・5月20日修正）", "url": "https://nij.nikon.com/news/products/2026/0518.html"}, {"name": "ニコン 価格改定 対象製品一覧（PDF）", "url": "https://nij.nikon.com/cms/news/products/2026/pdf/0520.pdf"}, {"name": "リコーイメージング GRシリーズ出荷価格改定のお知らせ（2026年6月16日）", "url": "https://news.ricoh-imaging.co.jp/rim_info/2026/20260616_042078.html"}, {"name": "リコーイメージング GRシリーズ用アクセサリー価格改定のお知らせ（2026年10月15日）", "url": "https://news.ricoh-imaging.co.jp/rim_info/2026/20261015_042684.html"}, {"name": "ソニー 一部製品の出荷価格改定に関するお知らせ（2026年8月18日）", "url": "https://www.sony.jp/info2/260818.html"}, {"name": "富士フイルムイメージングシステムズ お知らせ一覧", "url": "https://www.fujifilm.com/ffis/ja/news"}, {"name": "OM SYSTEM インフォメーション（2026年10月23日 一部製品の出荷価格の改定およびオープン価格化に関するお知らせ）", "url": "https://jp.omsystem.com/information/"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "2026年のメーカーの国内価格改定（公式のお知らせ7件）",
    "lead": "各社の公式サイトのお知らせに載っている、2026年の国内価格改定を改定日の順に並べました。改定率は、記載があるものを書き写しています。",
    "head": [
      "改定日（発表日）",
      "メーカー・対象",
      "改定率・内容"
    ],
    "rows": [
      [
        "2026年4月1日（3月31日発表）",
        "富士フイルム：写ルンです（135）、チェキ用インスタントフィルム（mini／SQUARE／WIDE）",
        "写ルンです 約5%、mini 約22〜27%、SQUARE 約8〜22%、WIDE 約3〜13%（出荷価格に対する率）"
      ],
      [
        "2026年6月1日（5月18日発表・20日修正）",
        "ニコン：Z50II（ボディ・レンズキット3種の計4品目）、双眼鏡2品目、ルーペ5品目、双眼鏡アクセサリー1品目",
        "出荷価格の改定。率の記載はなし"
      ],
      [
        "2026年7月1日（6月16日発表）",
        "リコーイメージング：GR IV・GR IV HDF・GR IV Monochrome・GR IIIx・GR IIIx HDF・GR IIIx Urban Edition",
        "リコーイメージングストア・GR SPACE TOKYO での平均価格改定率 約6〜11%増"
      ],
      [
        "2026年9月1日（8月18日発表）",
        "ソニー：Cinema Line カメラ、プロフェッショナルカムコーダー",
        "平均価格改定率 約12%増（出荷価格・希望小売価格）"
      ],
      [
        "2026年10月1日（9月30日発表）",
        "富士フイルム：GFX100 II・GFX100S II・GFX100RF・X-T50・X-E5・X100VI とレンズキット、XF500mmF5.6 R LM OIS WR、instax mini Evo などのインスタントカメラ、スマートフォンプリンター",
        "デジタルカメラ 約6〜15%、交換レンズ 約12%、インスタントカメラ 約6〜23%、スマートフォンプリンター 約7〜12%（出荷価格に対する率）"
      ],
      [
        "2026年11月2日（10月15日発表）",
        "リコーイメージング：GR シリーズ用アクセサリー11製品",
        "例：ワイドコンバージョンレンズ GW-4 32,000円→37,000円、テレコンバージョンレンズ GT-2 34,000円→42,000円（メーカー希望小売価格）"
      ],
      [
        "2026年12月1日（11月5日発表）",
        "富士フイルム：撮影用フィルター（IR・ND・SC フィルター）",
        "IR 約71〜261%、ND 約2〜96%、SC 約72〜215%（出荷価格に対する率）"
      ]
    ],
    "note": "※ 各社とも、原材料費や製造・物流コストの高騰を理由に挙げています。OM SYSTEM（OMデジタルソリューションズ）も、2026年10月23日に「一部製品の出荷価格の改定およびオープン価格化に関するお知らせ」を掲載しています。"
  },
  {
    "h2": "値上がりと同じ時期に出ている販売終了の案内",
    "lead": "販売終了は、新品で買えなくなる機種や用品が出ることを意味します。富士フイルムのお知らせから、2026年の主な案内を抜き出しました。",
    "head": [
      "発表日",
      "対象",
      "内容"
    ],
    "rows": [
      [
        "2026年10月27日",
        "instax SQUARE SQ1",
        "新製品 instax SQUARE 2 への切り替えに伴い、同日で国内販売を終了"
      ],
      [
        "2026年11月5日",
        "色補正（CC）フィルター、SC フィルターの一部（42・46号）",
        "2027年1月末で注文受付を終了。代替品はなし"
      ]
    ]
  }
];

const SUMMARY = [
  "2026年は、富士フイルム・ニコン・リコーイメージング・ソニーが国内の価格改定を公式に発表しています。当サイトが確認したお知らせは7件で、いずれも値上げの方向です。",
  "富士フイルムイメージングシステムズは2026年10月1日から、X100VI・X-E5・X-T50・GFX100 II などのデジタルカメラを約6〜15%値上げしました（出荷価格に対する改定率）。4月1日には写ルンです（約5%）とチェキ用フィルム（mini 約22〜27%など）も改定しています。",
  "リコーイメージングは2026年7月1日に GR IV・GR IIIx などの GR シリーズ（ストアでの平均約6〜11%増）、ソニーは9月1日に Cinema Line カメラなど（平均約12%増）、ニコンは6月1日に Z50II の4品目などの価格を改定しました。",
  "新品価格の改定は、中古品の販売価格や買取価格が上がることを保証するものではありません。売却を考えている場合は、改定の前後で各社の買取価格を確認して比べます。"
];

const STEPS = [
  {
    "t": "手持ちの機種が改定の対象か確かめる",
    "d": "メーカーの価格改定のお知らせには、対象の製品名と改定率が載っています。富士フイルム・ニコン・リコーイメージング・ソニーは、いずれも公式サイトのお知らせで対象製品を公表しています。"
  },
  {
    "t": "販売終了の案内も確かめる",
    "d": "販売終了した製品は新品で手に入らなくなります。instax SQUARE SQ1 のように、後継機への切り替えが案内されている場合もあります。"
  },
  {
    "t": "買取価格を複数社で確かめる",
    "d": "買取価格は各社が独自に決めており、新品価格の改定がそのまま反映されるとは限りません。公開されている買取価格の一覧や、無料査定で金額を確認します。"
  },
  {
    "t": "下取りの条件と比べる",
    "d": "買い替えの場合は、メーカーや販売店の下取りの金額と条件も確認します。下取りは、新しい製品の購入が条件になることがあります。"
  }
];

const LINKS = [
  {
    "href": "/maker/fujifilm/",
    "t": "富士フイルムのカメラ買取",
    "d": "Xマウント・GFX・中判フィルム"
  },
  {
    "href": "/digital/cheki/",
    "t": "チェキ（instax）の買取",
    "d": "mini Evo など実績の集計"
  },
  {
    "href": "/compare/",
    "t": "カメラ買取価格の一覧",
    "d": "公式4社の一覧ページ"
  },
  {
    "href": "/guide/shitadori/",
    "t": "カメラの下取りと買取の違い",
    "d": "3社の下取り価格を比較"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  }
];

const FAQS = [
  {
    "q": "カメラは値上がりしていますか？",
    "a": "2026年は、富士フイルム（X100VI・X-E5 など約6〜15%）、リコーイメージング（GR シリーズ 平均約6〜11%増）、ソニー（Cinema Line カメラなど平均約12%増）、ニコン（Z50II など）が国内の価格改定を公式に発表しています。"
  },
  {
    "q": "RICOH GR IV も値上がりしましたか？",
    "a": "リコーイメージングは、2026年7月1日から GR IV・GR IV HDF・GR IV Monochrome・GR IIIx などの出荷価格を改定しました。リコーイメージングストアと GR SPACE TOKYO での平均価格改定率は約6〜11%増です。11月2日には GR シリーズ用アクセサリー11製品の希望小売価格も改定されています。"
  },
  {
    "q": "チェキのフィルムも値上がりしましたか？",
    "a": "2026年4月1日から、チェキ用インスタントフィルムの価格が改定されました。改定率は mini が約22〜27%、SQUARE が約8〜22%、WIDE が約3〜13%です。写ルンです（135）は約5%です。"
  },
  {
    "q": "新品が値上がりすると、中古カメラの買取価格も上がりますか？",
    "a": "必ず上がるとは限りません。買取価格は各社が独自に決めており、新品価格の改定がそのまま反映されるとは限りません。改定の前後で、各社が公開している買取価格や査定額を比べて確かめます。"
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

export default function GuideNeagariPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの値上がり", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PRICE CHANGES</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの値上がり｜2026年のメーカー価格改定7件と売却前の確認点
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラや関連用品の値上がりについて、メーカーが公式に発表した価格改定のお知らせを一覧にしました。売却や下取りを考えるときに確認する点もご説明します。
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
          <h2 className="section-title mb-2">値上がりの時期に売却を考えるときの確認点</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、一覧への整理は当サイトが行いました。改定率は各社の出荷価格に対する率で、店頭での販売価格の変化率とは異なります。価格は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
