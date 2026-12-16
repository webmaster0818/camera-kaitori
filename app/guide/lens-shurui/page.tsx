import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラレンズの種類一覧｜広角・標準・望遠、単焦点・ズーム、マクロ・魚眼・PCレンズの違いと見分け方【2026年12月15日確認】";
const DESC = "カメラのレンズは、写る範囲で広角・標準・望遠の3種類、焦点距離を変えられるかで単焦点レンズとズームレンズに分かれます。ほかにマクロ（マイクロ）・魚眼・PCレンズがあります。ニコン・ソニーの公式の説明から、違いとレンズ名での見分け方を整理しました。";
const PATH = "/guide/lens-shurui/";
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
    "name": "ニコン レンズレッスン Lesson1「ズームレンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson01.html"
  },
  {
    "name": "ニコン レンズレッスン Lesson2「単焦点レンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson02.html"
  },
  {
    "name": "ニコン レンズレッスン Lesson3「個性豊かなレンズ」",
    "url": "https://nij.nikon.com/learn/phototech/lenslesson/lesson03.html"
  },
  {
    "name": "ニコン NICO STOP「カメラ初心者のためのレンズ選び」",
    "url": "https://nij.nikon.com/nicostop/entry/camera_guide/item/2022/03/22/2"
  },
  {
    "name": "ソニー サポート「ズームレンズと単焦点レンズ」",
    "url": "https://support.sony.jp/electronics/support/articles/00364766"
  },
  {
    "name": "ソニー サポート「焦点距離」",
    "url": "https://support.sony.jp/electronics/support/articles/00364611"
  },
  {
    "name": "ニコン NIKKOR Z MC 105mm f/2.8 VR S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_mc_105mm_f28_vr_s/spec.html"
  },
  {
    "name": "ソニー E 18-135mm F3.5-5.6 OSS 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL18135/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "写る範囲による種類（広角・標準・望遠）",
    "lead": "焦点距離の目安はフルサイズ（ニコンFX）の場合です。",
    "head": [
      "種類",
      "焦点距離の目安",
      "特徴（ニコンの説明）",
      "向いている撮影"
    ],
    "rows": [
      [
        "広角レンズ",
        "35mmくらいまで",
        "広い範囲が写り、近くのものは大きく、遠くのものは小さく写る",
        "風景、室内、建物を背景にした記念写真"
      ],
      [
        "標準レンズ",
        "50mm前後",
        "人間の目で見たイメージに近い範囲と遠近感で写る",
        "スナップ、テーブルフォト"
      ],
      [
        "望遠レンズ",
        "85mm以上",
        "狭い範囲が大きく写り、背景が近づいたように見える（圧縮効果）",
        "離れた被写体、背景を大きくぼかす写真"
      ]
    ],
    "note": "※ 区分の目安は説明によって異なります。ニコンの別の記事では、70mmくらいからを望遠としています。ソニーは、呼び方に厳密な基準はないとしています。"
  },
  {
    "h2": "ズームの有無による種類",
    "lead": "ソニーのサポートページの区分です。",
    "head": [
      "種類",
      "内容",
      "レンズ名の例"
    ],
    "rows": [
      [
        "単焦点レンズ",
        "焦点距離が固定されている。明るいレンズが多い",
        "NIKKOR Z 50mm f/1.8 S"
      ],
      [
        "広角ズームレンズ",
        "広角域が中心のズームレンズ",
        "NIKKOR Z 14-30mm f/4 S"
      ],
      [
        "標準ズームレンズ",
        "標準域が中心のズームレンズ",
        "NIKKOR Z 24-70mm f/4 S"
      ],
      [
        "望遠ズームレンズ",
        "望遠域が中心のズームレンズ",
        "NIKKOR Z 70-200mm f/2.8 VR S II"
      ],
      [
        "高倍率ズームレンズ",
        "広角から望遠まで広い範囲をカバーするズームレンズ",
        "E 18-135mm F3.5-5.6 OSS"
      ]
    ]
  },
  {
    "h2": "特殊な用途のレンズ",
    "lead": "ニコンのレンズレッスンで紹介されている種類です。",
    "head": [
      "種類",
      "できること",
      "補足"
    ],
    "rows": [
      [
        "マクロレンズ（ニコンの名称はマイクロレンズ）",
        "小さな被写体を大きく写すクローズアップ撮影",
        "最大撮影倍率はおおよそ1.00倍（等倍）。NIKKOR Z MC 105mm f/2.8 VR S の仕様表でも1倍"
      ],
      [
        "魚眼レンズ",
        "上下左右180度以上の範囲を写す",
        "中心から離れるほど直線が曲線に歪んで写る"
      ],
      [
        "PCレンズ",
        "建物を見上げたときのパースを補正し、まっすぐに写す",
        "ピントの合う範囲の調整もでき、広告写真や建築写真で使われる"
      ],
      [
        "テレコンバーター（レンズではなく付属品）",
        "カメラとレンズの間に付けて焦点距離を1.4倍・2倍にする",
        "300mmのレンズに2倍を付けると600mmで写せる"
      ]
    ]
  }
];

const SUMMARY = [
  "レンズは、写る範囲によって大きく「広角」「標準」「望遠」の3種類に分けられます（ニコン）。",
  "ニコンの目安では、35mmくらいまでが広角レンズ、50mm前後が標準レンズ、85mm以上が望遠レンズです（フルサイズ用レンズの焦点距離）。",
  "焦点距離を変更できるものが「ズームレンズ」、固定されているものが「単焦点レンズ」です（ソニー）。",
  "特殊な用途のレンズには、被写体を大きく写すマクロ（マイクロ）レンズ、180度以上の範囲を写す魚眼レンズ、建物のパースを補正できるPCレンズがあります（ニコン）。"
];

const STEPS = [
  {
    "t": "焦点距離の表記を確認する",
    "d": "レンズ名の「mm」の前の数字が焦点距離です。数字が1つなら単焦点レンズ、範囲ならズームレンズです（ニコン）。"
  },
  {
    "t": "APS-C用の表記があるか確認する",
    "d": "ニコンのレンズ名に「DX」とある場合は、焦点距離を1.5倍した値を目安にします。18-55mmなら27-82.5mmとなり、標準ズームレンズにあたります（ニコン）。"
  },
  {
    "t": "開放F値を確認する",
    "d": "「f/1.8」「F2.8」などの数字が開放F値です。小さいほど明るいレンズです。"
  },
  {
    "t": "種類を表す名称を確認する",
    "d": "「Micro」「MC」（ニコン）や「Macro」の表記があれば、クローズアップ撮影ができるレンズです。"
  }
];

const LINKS = [
  {
    "href": "/guide/tanshoten-lens/",
    "t": "単焦点レンズとは",
    "d": "ズームレンズとの違いと仕様の比較"
  },
  {
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {
    "href": "/guide/koubairitsu-zoom/",
    "t": "高倍率ズームレンズとは",
    "d": "5本の倍率・質量・開放F値の比較"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いと公式の画角"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "カメラレンズの買取相場",
    "d": "3社の公開価格を同じレンズで比較"
  },
  {
    "href": "/guide/macro-lens/",
    "t": "マクロレンズとは",
    "d": "9本の最大撮影倍率と最短撮影距離"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "収差を補正する仕組みと製法"
  },
  {
    "href": "/guide/stereo-camera/",
    "t": "ステレオカメラとは",
    "d": "立体に写る仕組みと3D撮影レンズ3本の仕様"
  },
  {"href": "/guide/hotaruishi-lens/", "t": "蛍石レンズとは", "d": "EDガラスとの違いと扱い方"},
  {"href": "/guide/tessar/", "t": "テッサーとは", "d": "3群4枚の構成とトリプレットとの違い"},
  {"href": "/guide/triplet-lens/", "t": "トリプレットレンズとは", "d": "3枚構成の仕組みと長所・短所"},
  {"href": "/guide/double-gauss/", "t": "ダブルガウスとは", "d": "絞りをはさんだ対称形の構成"},
  {"href": "/guide/chindoushiki-lens/", "t": "沈胴式レンズとは", "d": "収納の仕組みと動作の確認点"}
];

const FAQS = [
  {
    "q": "カメラのレンズにはどんな種類がありますか？",
    "a": "写る範囲で広角・標準・望遠、ズームの有無で単焦点・ズームに分かれます。このほか、マクロ（マイクロ）レンズ、魚眼レンズ、PCレンズがあります（ニコン・ソニー）。"
  },
  {
    "q": "広角・標準・望遠は何mmで分かれますか？",
    "a": "ニコンは、フルサイズ用レンズの目安として、35mmくらいまでを広角、50mm前後を標準、85mm以上を望遠としています。厳密な基準はなく、説明によって境目は異なります。"
  },
  {
    "q": "マクロレンズとマイクロレンズの違いは何ですか？",
    "a": "どちらも被写体を大きく写せるレンズで、ニコンは自社のレンズをマイクロレンズと呼んでいます。ソニーはマクロレンズと表記しています。"
  },
  {
    "q": "最初に使うレンズはどの種類が向いていますか？",
    "a": "ニコンは、標準レンズを人が見ている視野に近い写り方になる基本のレンズとし、最初の1本にすすめています。1本で写る範囲を変えたい場合は、標準ズームレンズが候補になります。"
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

export default function GuideLensShuruiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラレンズの種類", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LENS TYPES</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラレンズの種類｜広角・標準・望遠、単焦点・ズーム、マクロ・魚眼の違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラの交換レンズの種類を、写る範囲、ズームの有無、特殊な用途の3つに分けて、ニコンとソニーの公式サイトの説明から整理しました。手元のレンズの種類をレンズ名から見分ける方法も掲載しています。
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
          <h2 className="section-title mb-2">手元のレンズの種類を見分ける手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。焦点距離の区分は目安です。最新の仕様は各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
