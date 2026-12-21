import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "露出計とは？入射光式と反射光式の違い・使い方とセコニック6機種の仕様、古い露出計の修理対応【2026年12月16日確認】";
const DESC = "露出計とは、光の量を測って絞りとシャッター速度の目安を示す計測器です。被写体に当たる光を測る入射光式と、反射した光を測る反射光式があります。セコニック6機種の受光角・電池・質量と、L-758Dなど旧機種の修理対応を公式サイトで確認しました。";
const PATH = "/guide/roshutsukei/";
const PAGE_DATE = "2026-12-16";
const CHECKED = "2026年12月16日";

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
    "name": "セコニック「露出計の使い方・スポット測光」",
    "url": "https://www.sekonic.co.jp/product/content/meter/"
  },
  {
    "name": "セコニック よくあるご質問",
    "url": "https://www.sekonic.co.jp/product/faq/"
  },
  {
    "name": "セコニック 製品サポート（点検・修理の対応機種）",
    "url": "https://www.sekonic.co.jp/product/support/"
  },
  {
    "name": "セコニック L-878D",
    "url": "https://www.sekonic.co.jp/product/5063/"
  },
  {
    "name": "セコニック L-858D",
    "url": "https://www.sekonic.co.jp/product/131/"
  },
  {
    "name": "セコニック L-478D",
    "url": "https://www.sekonic.co.jp/product/657/"
  },
  {
    "name": "セコニック L-308X",
    "url": "https://www.sekonic.co.jp/product/659/"
  },
  {
    "name": "セコニック L-398A",
    "url": "https://www.sekonic.co.jp/product/661/"
  },
  {
    "name": "セコニック L-208",
    "url": "https://www.sekonic.co.jp/product/663/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "入射光式と反射光式の違い",
    "lead": "セコニックのよくあるご質問と使い方の解説にもとづく整理です。",
    "head": [
      "項目",
      "入射光式",
      "反射光式"
    ],
    "rows": [
      [
        "測る光",
        "被写体に当たる光",
        "被写体から反射した光"
      ],
      [
        "測る位置",
        "被写体の位置からカメラに向ける",
        "カメラの側から被写体に向ける"
      ],
      [
        "被写体の色の影響",
        "受けない",
        "受ける。白い物や黒い物では露出補正が必要になる"
      ],
      [
        "向いている場面",
        "ポートレート、商品、スタジオ撮影など近づける被写体",
        "風景、ネオンなどの発光体、近づけない被写体"
      ],
      [
        "カメラ内蔵の露出計",
        "該当しない",
        "この方式"
      ]
    ],
    "note": "※ 反射光式のうち、受光角度5°以下の狭い範囲を測る方法をスポット測光といいます。反射率18%の被写体が基準です。"
  },
  {
    "h2": "セコニックの露出計6機種の仕様",
    "lead": "製品ページの仕様から、測り方と携帯性に関わる項目を並べました。6機種とも入射光と反射光の両方を測れます。",
    "head": [
      "型式",
      "反射光の受光角",
      "フラッシュ光",
      "電池",
      "質量"
    ],
    "rows": [
      [
        "L-878D",
        "1°（スポット）",
        "測定できる",
        "単3形2本",
        "240g（本体のみ）"
      ],
      [
        "L-858D",
        "1°（スポット）",
        "測定できる",
        "単3形2本",
        "240g（本体のみ）"
      ],
      [
        "L-478D",
        "5°（別売ビューファインダー装着時）",
        "測定できる",
        "単4形2本",
        "130g（本体のみ）"
      ],
      [
        "L-308X",
        "40°",
        "測定できる",
        "単3形1本",
        "80g（本体のみ）"
      ],
      [
        "L-398A",
        "30°（光角度板 装着時）",
        "対象外（定常光用）",
        "不要",
        "190g"
      ],
      [
        "L-208",
        "33°",
        "対象外（定常光用）",
        "CR2032 1個",
        "40g（本体のみ）"
      ]
    ],
    "note": "※ L-398A と L-208 は針で示すアナログ式、ほかの4機種はデジタル式です。"
  },
  {
    "h2": "旧機種の点検・修理の対応状況",
    "lead": "セコニックの製品サポートに掲載されている対応機種の表です。",
    "head": [
      "型式",
      "測定値の点検・調整",
      "修理"
    ],
    "rows": [
      [
        "L-858D・L-478D・L-308X",
        "受付",
        "受付"
      ],
      [
        "L-398A・L-208",
        "受付",
        "受付"
      ],
      [
        "L-308S・L-308DC",
        "受付",
        "受付"
      ],
      [
        "L-758D・L-758CINE",
        "2025年9月に終了",
        "終了"
      ]
    ],
    "note": "※ 修理期間の目安は、到着後約10営業日（約2週間）です。対応期間内でも、修理箇所によっては対応できない場合があります。"
  }
];

const SUMMARY = [
  "露出計は光を測り、設定したフィルム感度（ISO）に合う絞りとシャッター速度を示す計測器です。",
  "単体の露出計には、被写体に当たる光を測る「入射光式」と、被写体から反射した光を測る「反射光式」があります。カメラに内蔵されている露出計は反射光式です。",
  "入射光式は被写体の色や背景の影響を受けません。近づけない風景などは反射光式で測ります。",
  "セコニックの修理対応表では、L-758D の修理は終了しています。L-308S、L-398A、L-208 などは点検・調整・修理を受け付けています。"
];

const STEPS = [
  {
    "t": "ISO感度を合わせる",
    "d": "カメラの設定、またはフィルムの感度と同じ値を露出計に設定します。"
  },
  {
    "t": "被写体の位置で測る",
    "d": "白い半球（光球）をカメラの方向に向けて測ります。絵画や書籍など平らな物の複写では、光球の代わりに平板を使います。"
  },
  {
    "t": "絞りとシャッター速度を読み取る",
    "d": "絞りを先に決める場合は、表示されたシャッター速度をカメラに設定します。"
  },
  {
    "t": "意図に合わせて調整する",
    "d": "露出計が示すのは、見た目に近い「標準露出」です。明るく仕上げたい、暗部を落としたいといった調整は撮影者が決めます。"
  }
];

const LINKS = [
  {
    "href": "/guide/sokkou-houshiki/",
    "t": "測光方式とは",
    "d": "カメラ内蔵のTTL測光と平均・中央重点・分割測光"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/chuuban-camera/",
    "t": "中判カメラとは",
    "d": "センサーサイズとフィルムの判の違い"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "メーカーの修理受付の状況"
  },
  {
    "href": "/guide/satsuei-kizai/",
    "t": "撮影機材の買取",
    "d": "ストロボ・ジンバルなどの実績の集計"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・状態申告・梱包"
  },
  {
    "href": "/guide/hot-shoe/",
    "t": "ホットシューとは",
    "d": "4社の接点の仕様と古いストロボの注意点"
  },
  {"href": "/guide/film-camera-denchi/", "t": "フィルムカメラの電池の種類", "d": "LR・SR・CRと水銀電池の見分け方"}
];

const FAQS = [
  {
    "q": "デジタルカメラでも露出計は必要ですか？",
    "a": "カメラの内蔵露出計でおおよその被写体に対応できます。逆光や、複数のカメラ・ストロボで露出をそろえたい撮影では、単体の露出計が基準になります（セコニック）。"
  },
  {
    "q": "水銀電池を使う古い露出計は使えますか？",
    "a": "1.35Vの水銀電池は製造されていません。1.5Vの電池をそのまま入れると測定値が変わるため、電圧を落とすアダプターと現行の電池を組み合わせる方法が案内されています。電池を入れても、正しく動くとは限りません。"
  },
  {
    "q": "EV値とは何ですか？",
    "a": "絞りとシャッター速度の組み合わせで決まる光量を表す数値です。1EV変わると、光量は2倍または2分の1になります。"
  },
  {
    "q": "露出計が内蔵されていないフィルムカメラではどう測りますか？",
    "a": "単体の露出計で測り、絞りとシャッター速度を手で設定します。L-208 は付属のシュー取付板を使うと、カメラのホットシューに取り付けられます。"
  },
  {
    "q": "使わなくなった露出計を売るときの確認点は何ですか？",
    "a": "型式、針や表示が光に反応するか、電池室の液漏れの有無、ケースや平板などの付属品を確認します。カメラと一緒に査定に出す場合は、露出計が対象品目に含まれるかを先に確認してください。"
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

export default function GuideRoshutsukeiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "露出計とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LIGHT METER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          露出計とは？入射光式と反射光式の違い、セコニック6機種の仕様と修理対応
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          露出計の役割と測り方の違い、単体の露出計が必要になる場面を、メーカーのセコニックの解説にもとづいて整理しました。手元にある古い露出計の電池と修理の扱いも掲載しています。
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
          <h2 className="section-title mb-2">入射光式で測る手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。点検・修理の対応機種と料金は変更されることがあります。依頼する前に、セコニックの製品サポートで最新の表をご確認ください。
        </p>
      </article>
    </>
  );
}
