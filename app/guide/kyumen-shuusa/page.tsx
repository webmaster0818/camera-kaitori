import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "球面収差とは？光の通る高さでピントの位置がずれる仕組みと補正方法、ザイデルの5収差【2026年12月17日確認】";
const DESC = "球面収差は、光軸上の1点から出た光が、レンズのどの高さを通るかによって光軸と交わる位置が変わる収差です。凸レンズと凹レンズでの現れ方の違い、組み合わせによる補正、明るいレンズで補正が難しくなる理由を、国立科学博物館の報告書と特許公報で確認しました。";
const PATH = "/guide/kyumen-shuusa/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.24「光学顕微鏡の技術系統化調査」p.311・325〜326・366（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011058.pdf&n=101.pdf"
  },
  {
    "name": "特開2003-5030「テッサー型レンズ」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2003005030A/ja"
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
    "name": "特開2013-19993「光学系、この光学系を有する撮像装置、及び、光学系の製造方法」ニコン（Google Patents）",
    "url": "https://patents.google.com/patent/JP2013019993A/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "ザイデルの5つの収差と色収差",
    "lead": "報告書が代表的な収差として挙げる6つを、像への現れ方とともに整理しました。",
    "head": [
      "収差",
      "報告書の説明（要約）",
      "像への現れ方"
    ],
    "rows": [
      [
        "球面収差",
        "光軸上の点から出た光が、通る高さによって異なる位置で光軸と交わる",
        "画面の中心の像もぼける"
      ],
      [
        "コマ収差",
        "光軸から離れた点の像の大きさが、光がレンズに入る位置によって変わる",
        "彗星のような形にぼける"
      ],
      [
        "非点収差",
        "光軸から離れた点からの光が1点に集まらず、直交する2方向で像の位置が一致しない",
        "楕円形にぼける"
      ],
      [
        "像面湾曲",
        "平面の物体の像ができる面が曲がる",
        "中心でピントが合っても周辺がずれる"
      ],
      [
        "歪曲収差",
        "像の大きさによって倍率が異なる",
        "糸巻き型・たる型にゆがむ"
      ],
      [
        "色収差",
        "光の波長によって像の位置や倍率が異なる",
        "色ごとに像がずれる"
      ]
    ],
    "note": "※ 色収差は、ザイデルの5つの収差とは別に、ガラスの分散によって生じる代表的な収差として挙げられています。"
  },
  {
    "h2": "球面収差の補正をめぐる出来事",
    "lead": "顕微鏡の対物レンズの歴史から、球面収差に関する記載を年の順に並べました。",
    "head": [
      "年",
      "出来事"
    ],
    "rows": [
      [
        "1758年以降",
        "ドロンドが色消しレンズを実現したあとも、開口数を大きくすると生じる球面収差を除ききれず、高倍率のレンズはすぐには作れなかった"
      ],
      [
        "1830年",
        "イギリスのリスターが、2つの色消しレンズを組み合わせ、球面収差と色収差の少ない対物レンズを製作"
      ],
      [
        "1837年",
        "アミチが、物体側に半球のレンズを加え、全体で球面収差と色収差を補正した高倍率の対物レンズを製作"
      ],
      [
        "1870年",
        "アッベが、正弦条件を満たすと周辺のコマ収差も補正できることを見いだし、球面収差の補正と合わせた設計（アプラナート）を確立"
      ]
    ]
  },
  {
    "h2": "写真用レンズの特許公報にある球面収差の記載",
    "lead": "カメラ用のレンズを扱う特許公報から、球面収差に関する記載を抜き出しました。",
    "head": [
      "特許公報",
      "記載内容"
    ],
    "rows": [
      [
        "特開2003-5030（ニコン、テッサー型）",
        "最も物体側のレンズ面で大きな負の球面収差が生じる。球面収差の補正と像面の平坦化の両立が難しく、大口径にすると鮮明な画像を得にくい"
      ],
      [
        "特開2009-251398（ニコン、F1.2程度のガウス型）",
        "絞りより前に3枚のレンズを置いて、それぞれの曲率半径を大きくし、球面収差の発生を小さくしている"
      ],
      [
        "特開平10-186223（旭光学工業、トリプレット）",
        "負レンズの力を強くしすぎると、高次の球面収差が生じてレンズが暗くなる"
      ],
      [
        "特開2013-19993（ニコン）",
        "前側のレンズ群に非球面を1面以上設けると、コマ収差と球面収差の補正が良好になる"
      ]
    ],
    "note": "※ 特許公報の記載は、それぞれの発明のレンズについての説明です。"
  }
];

const SUMMARY = [
  "球面収差は、光軸上の1点から出た光が、レンズの中心からどれだけ離れた位置を通るかによって、光軸と交わる位置が異なる収差です。",
  "凸の単レンズでは、光軸から離れた光ほど像の位置より手前で交わり、凹の単レンズでは奥で交わります。このため、凸レンズと凹レンズを組み合わせて補正します。",
  "ドイツのザイデルが1855年に発表した5つの収差の1つです。画面の中心（光軸上）の像にも生じます。",
  "レンズを明るく（大口径に）すると、補正が難しくなります。顕微鏡では開口数を大きくしたときの球面収差が課題になり、写真用のテッサー型レンズでも、大口径にすると鮮明な画像を得にくいと特許公報に記載されています。"
];

const STEPS = [
  {
    "t": "F値を銘板どおりに控える",
    "d": "「1:1.4」「F2」のような開放F値は、同じ焦点距離の別の製品と区別する手がかりになります。焦点距離・名称と合わせて書き写します。"
  },
  {
    "t": "絞りの羽根の動きを見る",
    "d": "絞りリングを回し、羽根が開いたり閉じたりするかを後ろ側からのぞいて確かめます。動かない場合は、そのまま申告します。"
  },
  {
    "t": "前玉と後玉の傷・くもりを記録する",
    "d": "前玉と後玉を斜めから光にかざし、拭き傷やくもりがないかを見ます。気になる箇所は、場所がわかるように撮影しておきます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "レンズ単体の受け付け、カビやくもりの扱いは買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "球面収差と歪みを補正する仕組み"
  },
  {
    "href": "/guide/iro-shuusa/",
    "t": "色収差とは",
    "d": "軸上色収差と倍率色収差、色消しの仕組み"
  },
  {
    "href": "/guide/waikyoku-shuusa/",
    "t": "歪曲収差とは",
    "d": "糸巻き型・たる型の違いと補正"
  },
  {
    "href": "/guide/tessar/",
    "t": "テッサーとは",
    "d": "3群4枚のレンズ構成"
  },
  {
    "href": "/guide/double-gauss/",
    "t": "ダブルガウスとは",
    "d": "絞りをはさんだ対称形の構成"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  }
];

const FAQS = [
  {
    "q": "球面収差があると写真はどうなりますか？",
    "a": "光軸上の1点から出た光が1点に集まらないため、像がぼけます。画面の中心でも生じる点が、コマ収差や非点収差などとの違いです。"
  },
  {
    "q": "球面収差はどうやって補正しますか？",
    "a": "報告書は、凸レンズと凹レンズの組み合わせで補正すると説明しています。特許公報には、非球面を使う方法や、レンズの枚数を増やして曲率半径を大きくする方法も記載されています。"
  },
  {
    "q": "明るいレンズほど補正が難しいのはなぜですか？",
    "a": "報告書は、顕微鏡で開口数を大きくすると球面収差を除ききれなくなったと説明しています。特許公報も、テッサー型を大口径にすると球面収差の補正と像面の平坦化の両立が難しいと記載しています。"
  },
  {
    "q": "球面収差の収差図はどう読みますか？",
    "a": "報告書の顕微鏡の例では、縦軸に開口数（NA）、横軸に光線が光軸と交わる位置をとって描きます。"
  },
  {
    "q": "非球面レンズとの関係を教えてください。",
    "a": "非球面レンズは、球面ではない曲面で球面収差などを補正するレンズです。詳しくは当サイトの「非球面レンズとは」をご覧ください。"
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

export default function GuideKyumenShuusaPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "球面収差とは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">SPHERICAL ABERRATION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          球面収差とは？光の通る高さでピントの位置がずれる仕組みと補正の方法
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズの説明や設計の資料に出てくる「球面収差」の意味と、ほかの収差との違いを説明します。出典は、国立科学博物館の報告書と、カメラ用レンズの特許公報です。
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
          <h2 className="section-title mb-2">明るいレンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2017年3月発行）と特許公報の内容にもとづきます。報告書の歴史の記載は顕微鏡の対物レンズのものです。確認の手順は当サイトが整理したものです。
        </p>
      </article>
    </>
  );
}
