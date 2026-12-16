import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "大判カメラとは？4×5・8×10のフィルムサイズと35mm判との面積差、リンホフ3機種の仕様【2026年12月16日確認】";
const DESC = "大判カメラは、4×5インチ以上のシートフィルムを1枚ずつ使うカメラです。35mm判との面積の違い、アオリの役割、リンホフ3機種の質量と可動範囲、いま製品一覧に載っているコダックのシートフィルムのサイズを公式ページで確認しました。";
const PATH = "/guide/oogata-camera/";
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
    "name": "リンホフ Master Technika classic（ドイツ語）",
    "url": "https://linhof.com/master-technika-classic-2/"
  },
  {
    "name": "リンホフ Master Technika 3000（ドイツ語）",
    "url": "https://linhof.com/master-technika-3000-2/"
  },
  {
    "name": "リンホフ Kardan re 4×5（ドイツ語）",
    "url": "https://linhof.com/linhof-kardan-re-2/"
  },
  {
    "name": "コダック プロフェッショナル カラーフィルム（英語）",
    "url": "https://kodakprofessional.com/photographers/film/color"
  },
  {
    "name": "コダック プロフェッショナル 白黒フィルム（英語）",
    "url": "https://kodakprofessional.com/photographers/film/black-white"
  },
  {
    "name": "日本カメラ博物館 特別展「リンホフとハッセルブラッドの世界」",
    "url": "https://www.jcii-cameramuseum.jp/news/2026/08/19/39408/"
  },
  {
    "name": "日本カメラ博物館 キッズコーナー「カメラの種類」",
    "url": "https://www.jcii-cameramuseum.jp/kids/2005/01/01/7590/"
  },
  {
    "name": "日本カメラ博物館 カメラQ&A「カメラがわかる展」",
    "url": "https://www.jcii-cameramuseum.jp/museum/special-exhibition/2013/06/25/8829/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "大判のフィルムサイズと35mm判との面積差",
    "lead": "1インチを25.4mmとして、公称寸法から当サイトが計算した値です。",
    "head": [
      "サイズ",
      "ミリ換算",
      "35mm判に対する面積"
    ],
    "rows": [
      [
        "35mm判（参考）",
        "24×36mm",
        "1倍"
      ],
      [
        "4×5インチ",
        "約102×127mm",
        "約15倍"
      ],
      [
        "5×7インチ",
        "約127×178mm",
        "約26倍"
      ],
      [
        "8×10インチ",
        "約203×254mm",
        "約60倍"
      ]
    ],
    "note": "※ 実際に写る範囲は、ホルダーの枠に隠れる分だけ公称寸法より小さくなります。"
  },
  {
    "h2": "リンホフの4×5カメラ3機種の仕様",
    "lead": "「マスターテヒニカ」は折りたたみ式、「カルダン」はレール式です。持ち運びやすさと可動範囲に差があります。",
    "head": [
      "機種",
      "質量",
      "蛇腹の最大の伸び",
      "レンズ側の左右移動",
      "距離計との連動"
    ],
    "rows": [
      [
        "マスターテヒニカ クラシック",
        "2,600g",
        "430mm",
        "左右各40mm",
        "できる（72〜400mm）"
      ],
      [
        "マスターテヒニカ 3000",
        "2,550g",
        "430mm",
        "左右各40mm",
        "記載なし（ピントグラスで合わせる）"
      ],
      [
        "カルダン re 4×5",
        "3,900g",
        "450mm",
        "左右各70mm",
        "記載なし"
      ]
    ],
    "note": "※ いずれもレンズを除いた質量です。マスターテヒニカは、レンズ側の上方向の移動が55mm、フィルム側の板の傾きが各方向20°です。現在の販売状況は確認していません。"
  },
  {
    "h2": "コダックのシートフィルムのサイズ",
    "lead": "コダック プロフェッショナルの製品一覧に記載された、インチ表記のシートサイズです。",
    "head": [
      "フィルム",
      "種類",
      "掲載されている主なサイズ"
    ],
    "rows": [
      [
        "PORTRA 160",
        "カラーネガ",
        "4×5、5×7、8×10、12×20、20×24"
      ],
      [
        "PORTRA 400",
        "カラーネガ",
        "4×5、4×10、5×7、8×10、11×14、20×24"
      ],
      [
        "EKTAR 100",
        "カラーネガ",
        "4×5、5×7、8×10"
      ],
      [
        "EKTACHROME E100",
        "カラーリバーサル",
        "4×5、5×7、8×10"
      ],
      [
        "T-MAX 100",
        "白黒",
        "4×5、5×7、8×10"
      ],
      [
        "T-MAX 400",
        "白黒",
        "4×5、5×7、8×10、11×14 など"
      ]
    ],
    "note": "※ 米国の製品一覧の内容です。国内で取り扱うサイズ、価格、現像の受付は、販売店と現像所にご確認ください。"
  }
];

const SUMMARY = [
  "大判カメラは、4×5インチ（約10×13cm）以上の大きなフィルムを使うカメラの総称です。フィルムは1枚ずつホルダーに入れて撮影します。",
  "背面のすりガラス（ピントグラス）に映る像を直接見て、構図とピントを決めます。前後の板は蛇腹でつながっています。",
  "レンズ側とフィルム側の板を傾けたりずらしたりする操作を「アオリ」といいます。建物のゆがみを抑えたり、ピントの合う面を動かしたりできます。",
  "4×5の面積は、公称寸法の計算で35mm判（24×36mm）の約15倍です。コダックは4×5、5×7、8×10などのシートフィルムを製品一覧に掲載しています。"
];

const STEPS = [
  {
    "t": "本体とレンズを分けて記録する",
    "d": "大判カメラのレンズは、シャッターと一緒に板（レンズボード）に付いています。本体の銘板とは別に、レンズ名、焦点距離、シャッターの名前を控えます。"
  },
  {
    "t": "蛇腹を伸ばして光漏れを調べる",
    "d": "暗い部屋で内側からライトを当てると、折り目の穴から光が漏れます。破れや粘着があれば写真に残します。"
  },
  {
    "t": "フィルムホルダーは開けずに分ける",
    "d": "撮影済みや未使用のフィルムが入っていることがあります。引き板を抜くと感光するため、中身がわからないホルダーは印を付けて分けておきます。"
  },
  {
    "t": "可動部とピントグラスを見る",
    "d": "アオリの固定ネジが締まるか、ピントグラスにひびがないかを確認します。重い機材は、出張買取を使うと運ばずに査定を受けられます。"
  }
];

const LINKS = [
  {
    "href": "/maker/schneider/",
    "t": "シュナイダーのレンズ買取",
    "d": "大判レンズの買取実績の集計"
  },
  {
    "href": "/guide/chuuban-camera/",
    "t": "中判カメラとは",
    "d": "フィルムの判とデジタル中判のセンサー"
  },
  {
    "href": "/guide/hikinobashiki/",
    "t": "引き伸ばし機の買取",
    "d": "4×5対応機を含む実績の集計"
  },
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "単体の露出計の測り方"
  },
  {
    "href": "/situation/tairyou/",
    "t": "カメラ・レンズの大量売却",
    "d": "重い機材やまとめ売りの進め方"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {"href": "/guide/jabara-camera/", "t": "蛇腹カメラとは", "d": "スプリングカメラとの違いと扱い方"}
];

const FAQS = [
  {
    "q": "大判カメラと中判カメラの違いは何ですか？",
    "a": "使うフィルムが異なります。中判は主に120フィルム（幅約6cm）を巻いて使い、大判は4×5インチ以上のシートフィルムを1枚ずつ使います。"
  },
  {
    "q": "大判カメラは手持ちで撮れますか？",
    "a": "通常は三脚を使います。リンホフは、マスターテヒニカ クラシックについて、専用ファインダーと距離計に連動したレンズを使えば手持ちでも撮影できると説明しています。"
  },
  {
    "q": "大判カメラでロールフィルムは使えますか？",
    "a": "使えます。リンホフは、マスターテヒニカで使うロールフィルム用の「スーパーロレックス」ホルダーを案内しています。"
  },
  {
    "q": "リンホフボードとは何ですか？",
    "a": "リンホフのカメラにレンズを取り付ける板です。日本カメラ博物館は、ほかのカメラにも採用され、事実上の共通規格になったと紹介しています。"
  },
  {
    "q": "古い大判カメラは売却できますか？",
    "a": "大判機材を扱う買取サービスはありますが、対応は異なります。本体、レンズ、ホルダーの点数と、重量の目安を伝えて相談してください。"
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

export default function GuideOogataCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "大判カメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LARGE FORMAT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          大判カメラとは？4×5・8×10のサイズとアオリの仕組み、リンホフ3機種の仕様
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          大判カメラの画面サイズ、折りたたみ式とレール式の違い、フィルムの入手状況を、リンホフとコダック プロフェッショナルの公式ページ（ドイツ語・英語）と日本カメラ博物館の解説で確認しました。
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
          <h2 className="section-title mb-2">手元の大判カメラを整理する手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。リンホフの仕様はドイツ語ページ、コダックのサイズは英語ページの記載を当サイトが日本語にまとめました。
        </p>
      </article>
    </>
  );
}
