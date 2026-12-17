import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "色収差とは？軸上色収差と倍率色収差の違い、アクロマート・アポクロマートの色消しの仕組み【2026年12月17日確認】";
const DESC = "色収差は、光の色（波長）によって、レンズが結ぶ像の位置や大きさが異なる収差です。軸上色収差と倍率色収差の違い、クラウンガラスとフリントガラスを組み合わせる色消しの仕組み、アクロマートとアポクロマートの違いを、国立科学博物館の報告書と特許公報で確認しました。";
const PATH = "/guide/iro-shuusa/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.24「光学顕微鏡の技術系統化調査」p.310〜312・317・325・366〜367・389（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011058.pdf&n=101.pdf"
  },
  {
    "name": "特開2009-251398「撮影レンズ、この撮影レンズを備えた光学機器、及び、結像方法」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2009251398A/ja"
  },
  {
    "name": "特開平10-186223「トリプレットレンズ」旭光学工業（Google Patents）",
    "url": "https://patents.google.com/patent/JPH10186223A/ja"
  },
  {
    "name": "特開2013-88719「撮像レンズおよび撮像装置」ソニー（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013088719A/ja"
  },
  {
    "name": "特開2013-19993「光学系、この光学系を有する撮像装置、及び、光学系の製造方法」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013019993A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "軸上色収差と倍率色収差の違い",
    "lead": "報告書の定義と、写真用レンズの特許公報に書かれた補正の例を並べました。",
    "head": [
      "種類",
      "色ごとに異なるもの",
      "補正の例（特許公報の記載）"
    ],
    "rows": [
      [
        "軸上色収差",
        "像の位置（光軸の前後方向）",
        "負レンズと正レンズを貼り合わせたレンズを使うと、良好に補正できる（ソニー 特開2013-88719）"
      ],
      [
        "倍率色収差",
        "像の大きさ（倍率）",
        "Fナンバーを決める絞りを特定のレンズ群の間に置くことが、良好な補正のために好ましい（ニコン 特開2013-19993）"
      ]
    ],
    "note": "※ 特許公報の記載は、それぞれの発明のレンズについての説明です。市販された個別の製品の仕様を示すものではありません。"
  },
  {
    "h2": "アクロマートとアポクロマートの違い",
    "lead": "国立科学博物館の報告書にある、顕微鏡の対物レンズの区分です。",
    "head": [
      "名称",
      "色をそろえる波長",
      "報告書の説明"
    ],
    "rows": [
      [
        "アクロマート（色消し）",
        "2つ（例：赤と青）",
        "クラウンガラスの凸レンズとフリントガラスの凹レンズを組み合わせる。3つ目の色のずれ（2次スペクトル）が残る"
      ],
      [
        "セミアポクロマート（フルオリート）",
        "アクロマートとアポクロマートの中間",
        "中間の水準の補正"
      ],
      [
        "アポクロマート（超色消し）",
        "3つ（例：赤・青・緑）",
        "通常の光学ガラスと性質の異なる「異常分散ガラス」や蛍石を使う"
      ]
    ],
    "note": "※ 写真用レンズの名称に付く「APO」の基準はメーカーごとに異なり、当サイトでは確認していません。"
  },
  {
    "h2": "色収差の補正の歴史",
    "lead": "報告書に記載された出来事を、年の順に並べました。",
    "head": [
      "年",
      "出来事"
    ],
    "rows": [
      [
        "1668年",
        "ニュートンが、光を屈折させるレンズでは色収差を除けないと考え、鏡を使った反射望遠鏡を製作"
      ],
      [
        "1747年",
        "スイスのオイラーが、異なる材料を組み合わせれば除けると提唱"
      ],
      [
        "1758年",
        "イギリスのドロンドが、クラウンガラスの凸レンズとフリントガラスの凹レンズで色消しレンズを実現"
      ],
      [
        "1886年",
        "アッベが、バリウムクラウンガラスと天然の蛍石を使い、可視光の全域で色消しをしたアポクロマートの対物レンズを完成"
      ],
      [
        "1934年",
        "高千穂製作所（現オリンパス）が、アポクロマートの対物レンズを完成"
      ]
    ]
  },
  {
    "h2": "写真用レンズの特許公報にある色収差の記載",
    "lead": "カメラ用のレンズを扱う特許公報から、色収差に関する記載を抜き出しました。",
    "head": [
      "特許公報",
      "記載内容"
    ],
    "rows": [
      [
        "特開2009-251398（ニコン、2008年出願）",
        "明るいガウス型のレンズは、従来、色収差、特に2次スペクトルの補正が不十分だった。F1.2程度で色収差を良好に補正することを目的とする"
      ],
      [
        "特開平10-186223（旭光学工業、1997年出願）",
        "回折レンズで色を補正すると、残る色収差が屈折レンズだけの場合と逆向きになる。両方を打ち消し合わせれば超色消しの設計が可能"
      ],
      [
        "特開2013-88719（ソニー、2011年出願）",
        "収差図は、基準のd線（587.6nm）に加えて、g線（435.84nm）とC線（656.28nm）の収差も示す"
      ]
    ]
  }
];

const SUMMARY = [
  "色収差は、レンズで像を結ぶときに、光の波長（色）によって像の位置や倍率が異なる収差です。ガラスの屈折率が波長によって変わる性質（分散）によって生じます。",
  "像の位置が色ごとに光軸の前後へずれるものを「軸上色収差」、像の大きさが色ごとに異なるものを「倍率色収差」と呼びます。",
  "分散の小さいクラウンガラスを凸レンズに、分散の大きいフリントガラスを凹レンズに使うと、色収差を補正できます。これを「色消し」と呼び、1758年にイギリスのドロンドが実現しました。",
  "青と赤の2色で色消しをしても、紫など3つ目の色のずれが残ります。これを2次スペクトルと呼びます。3つ目の色まで補正したものがアポクロマート（超色消し）で、1886年にアッベが顕微鏡の対物レンズで完成させました。"
];

const STEPS = [
  {
    "t": "銘板の文字をすべて控える",
    "d": "レンズの名称に含まれる英字の略号（APO など）は、同じ焦点距離の別の製品と区別する手がかりになります。省略せずに書き写します。"
  },
  {
    "t": "貼り合わせ面のくもりを見る",
    "d": "凸レンズと凹レンズを貼り合わせて色を補正する設計があります。光にかざして、くもりや輪のような模様がある場合は、位置がわかる写真を添えて申告します。"
  },
  {
    "t": "前後のキャップとフードをそろえる",
    "d": "付属品の有無は、申し込みの際に確認される項目です。箱や説明書が残っている場合は一緒に用意します。"
  },
  {
    "t": "申し込み前に受付条件を確かめる",
    "d": "レンズ単体の受け付けやカビ・くもりの扱いは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/hotaruishi-lens/",
    "t": "蛍石レンズとは",
    "d": "色のにじみを抑える材料とEDガラス"
  },
  {
    "href": "/guide/kyumen-shuusa/",
    "t": "球面収差とは",
    "d": "光の通る高さでピントがずれる仕組み"
  },
  {
    "href": "/guide/waikyoku-shuusa/",
    "t": "歪曲収差とは",
    "d": "糸巻き型・たる型の違いと補正"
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
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  }
];

const FAQS = [
  {
    "q": "軸上色収差と倍率色収差はどう違いますか？",
    "a": "軸上色収差は、色によって像の位置が光軸の前後にずれるものです。倍率色収差は、色によって像の大きさが変わるものです。報告書では、前者を「像の位置」、後者を「倍率」が異なる収差と説明しています。"
  },
  {
    "q": "アクロマートとアポクロマートの違いは何ですか？",
    "a": "アクロマートは2つの波長（例：赤と青）で、アポクロマートは3つの波長（例：赤・青・緑）で色収差を補正したものです。報告書にある顕微鏡の対物レンズの区分にもとづく説明です。"
  },
  {
    "q": "2次スペクトルとは何ですか？",
    "a": "2つの色で色消しをしたあとに残る、3つ目の色のずれです。報告書は、青（F線）と赤（C線）で色消しをすると紫（g線）のずれが残ると説明しています。"
  },
  {
    "q": "EDガラスや蛍石は色収差と関係がありますか？",
    "a": "関係があります。報告書は、アッベ数が80を超える特殊低分散ガラス（EDガラス）は凸レンズに使うと有効で、異常分散ガラスを使うとアポクロマートの設計が可能になると説明しています。"
  },
  {
    "q": "色収差があるレンズは故障していますか？",
    "a": "故障ではありません。色収差はガラスの分散によって生じる性質で、どの程度補正されているかはレンズの設計によって異なります。"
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

export default function GuideIroShuusaPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "色収差とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CHROMATIC ABERRATION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          色収差とは？軸上色収差と倍率色収差の違い、アクロマート・アポクロマートの仕組み
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズの説明に出てくる「色収差」「色消し」「アポクロマート」が何を表すのかを説明します。出典は、国立科学博物館の報告書と、レンズの設計者や企業が提出した特許の文書です。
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
          <h2 className="section-title mb-2">色収差の補正をうたうレンズを売る前の手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2017年3月発行）と特許公報の内容にもとづきます。報告書の区分は顕微鏡の対物レンズのものです。確認の手順は当サイトが整理したものです。
        </p>
      </article>
    </>
  );
}
