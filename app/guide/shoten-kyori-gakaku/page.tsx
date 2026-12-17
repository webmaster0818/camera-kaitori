import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "画角とは？焦点距離との関係｜広角・望遠の違いとNIKKOR Zレンズ5本の公式画角（ニコン・キヤノン・ソニー）【2026年12月15日確認】";
const DESC = "画角とは、撮像素子に写る範囲を角度で表したものです（ニコン）。焦点距離はピントを合わせたときのレンズから撮像素子までの距離で、焦点距離が短いほど画角が広くなります。ニコン・キヤノン・ソニーの公式の説明と、NIKKOR Zレンズ5本の仕様表の画角を整理しました。";
const PATH = "/guide/shoten-kyori-gakaku/";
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
    "name": "ニコン デジタル一眼レフカメラの基礎知識「レンズ - 焦点距離と画角」",
    "url": "https://nij.nikon.com/learn/phototech/manual/19/01.html"
  },
  {
    "name": "ニコン Q&A「レンズの焦点距離と画角について」",
    "url": "https://nij.nikon.com/support/faq/products/article?articleNo=000059477"
  },
  {
    "name": "キヤノン RF LENS WORLD「焦点距離と画角」",
    "url": "https://personal.canon.jp/product/camera/rf/rf-lensworld/knowledge/focus"
  },
  {
    "name": "キヤノン 写真用語集「焦点距離」",
    "url": "https://personal.canon.jp/articles/beginner/glossary/shotenkyori"
  },
  {
    "name": "ソニー サポート「焦点距離」",
    "url": "https://support.sony.jp/electronics/support/articles/00364611"
  },
  {
    "name": "ニコン NIKKOR Z 14-30mm f/4 S 仕様",
    "url": "https://www.nikon-image.com/products/nikkor/zmount/nikkor_z_14-30mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-70mm f/4 S 仕様",
    "url": "https://www.nikon-image.com/products/nikkor/zmount/nikkor_z_24-70mm_f4_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 50mm f/1.8 S 仕様",
    "url": "https://www.nikon-image.com/products/nikkor/zmount/nikkor_z_50mm_f18_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 70-200mm f/2.8 VR S 仕様",
    "url": "https://www.nikon-image.com/products/nikkor/zmount/nikkor_z_70-200mm_f28_vr_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z 24-200mm f/4-6.3 VR 仕様",
    "url": "https://www.nikon-image.com/products/nikkor/zmount/nikkor_z_24-200mm_f4-63_vr/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "画角と焦点距離のメーカーの説明",
    "lead": "各社の公式サイトに書かれている説明です。",
    "head": [
      "メーカー（出典）",
      "記載の内容"
    ],
    "rows": [
      [
        "ニコン（焦点距離と画角）",
        "焦点距離とは、ピントを合わせたときのレンズから撮像素子までの距離です。撮影画角とは、撮像素子に写る範囲を角度で表したものです。焦点距離の短いレンズほど画角が広くなり、焦点距離の長いレンズほど画角が狭くなって被写体が大きくなるとしています。画角が広いレンズを広角レンズ、狭いレンズを望遠レンズと呼ぶとしています。"
      ],
      [
        "ニコン（Q&A）",
        "被写体が写る範囲を角度で示したものが画角（対角線画角）で、フルサイズ（FXフォーマット）のカメラでは焦点距離50mmの標準レンズの画角は46°としています。APS-Cサイズ（DXフォーマット）の画角は、レンズに表記された焦点距離の約1.5倍の焦点距離を持つフルサイズのレンズの画角に相当するとしています。"
      ],
      [
        "キヤノン（RF LENS WORLD・写真用語集）",
        "焦点距離はレンズの中心である主点から撮像素子に結像するまでの距離で、画角は画像として画面上に写る範囲としています。焦点距離50mmの2倍（100mm）の画角では、写る範囲は1/4になるとしています。50mmより数値の小さいレンズを広角レンズ、大きいレンズを望遠レンズと呼ぶとしています。"
      ],
      [
        "ソニー（サポート）",
        "画角とは、写る範囲を角度で示したものとしています。50mm付近の画角が人間の視野に近いことから標準レンズと呼び、それ以下を広角レンズ、それ以上を望遠レンズと呼ぶものの、呼び方に厳密な基準はないとしています。50mmのレンズをAPS-Cサイズのボディに付けると、約75mm相当の画角になるとしています。"
      ]
    ]
  },
  {
    "h2": "NIKKOR Z レンズ5本の焦点距離と画角（仕様表の記載）",
    "lead": "ニコンの製品ページの仕様表に記載された値です。FX は撮像範囲FX（フルサイズ）、DX は撮像範囲DX（APS-Cサイズ）の画角です。",
    "head": [
      "レンズ",
      "焦点距離",
      "画角（FX）",
      "画角（DX）"
    ],
    "rows": [
      [
        "NIKKOR Z 14-30mm f/4 S",
        "14mm-30mm",
        "114°-72°",
        "90°-50°"
      ],
      [
        "NIKKOR Z 24-70mm f/4 S",
        "24mm-70mm",
        "84°-34°20′",
        "61°-22°50′"
      ],
      [
        "NIKKOR Z 50mm f/1.8 S",
        "50mm",
        "47°",
        "31°30′"
      ],
      [
        "NIKKOR Z 70-200mm f/2.8 VR S",
        "70mm-200mm",
        "34°20′-12°20′",
        "22°50′-8°"
      ],
      [
        "NIKKOR Z 24-200mm f/4-6.3 VR",
        "24mm-200mm",
        "84°-12°20′",
        "61°-8°"
      ]
    ],
    "note": "※ 同じレンズでも、撮像範囲 DX（APS-Cサイズ）のほうが画角は狭くなります。"
  }
];

const SUMMARY = [
  "画角とは、撮像素子に写る範囲を角度で表したものです。焦点距離とは、ピントを合わせたときのレンズから撮像素子までの距離です（ニコン）。",
  "焦点距離の短いレンズほど画角が広く写る範囲が広がり、焦点距離の長いレンズほど画角が狭く被写体が大きく写ります。画角が広いレンズを広角レンズ、狭いレンズを望遠レンズと呼びます（ニコン）。",
  "フルサイズのカメラで焦点距離50mmの標準レンズの画角は46°です（ニコン）。ソニーは、50mm付近を標準レンズ、それ以下を広角、それ以上を望遠と呼ぶものの、厳密な基準はないとしています。",
  "APS-Cサイズのカメラでは、同じレンズでも画角が狭くなり、焦点距離の約1.5倍のフルサイズ用レンズの画角に相当します（ニコン）。"
];

const STEPS = [
  {
    "t": "レンズの焦点距離を確認する",
    "d": "焦点距離はほとんどのレンズに記載されています（キヤノン）。ズームレンズは、18-55mmのように焦点距離の両端の数字で表します（ニコン）。"
  },
  {
    "t": "カメラのセンサーサイズを確認する",
    "d": "APS-Cサイズ（DXフォーマット）のカメラでは、同じレンズでも画角が狭くなります。焦点距離の約1.5倍のフルサイズ用レンズの画角に相当します（ニコン）。"
  },
  {
    "t": "仕様表で画角の値を確認する",
    "d": "ニコンの製品ページの仕様表には、撮像範囲 FX と DX のそれぞれの画角が記載されています。"
  }
];

const LINKS = [
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさと画角の換算"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/bouen-lens/",
    "t": "望遠レンズの買取",
    "d": "焦点距離別の実績と公開価格"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "レンズの買取相場",
    "d": "レンズの公開価格の見方"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/tanshoten-lens/",
    "t": "単焦点レンズとは",
    "d": "ズームレンズとの違いと仕様の比較"
  },
  {"href": "/guide/retrofocus/", "t": "レトロフォーカスとは", "d": "一眼レフの広角レンズの構成"}
];

const FAQS = [
  {
    "q": "画角とは何ですか？",
    "a": "撮像素子に写る範囲を角度で表したものです（ニコン）。画角が広いと写る範囲が広くなり、画角が狭いと写る範囲が狭くなります。"
  },
  {
    "q": "焦点距離とは何ですか？",
    "a": "ピントを合わせたときの、レンズから撮像素子までの距離です（ニコン）。キヤノンは、レンズの中心である主点から撮像素子に結像するまでの距離と説明しています。"
  },
  {
    "q": "広角レンズと望遠レンズの違いは？",
    "a": "画角が広いレンズを広角レンズ、狭いレンズを望遠レンズと呼びます（ニコン）。キヤノンは、50mmより数値の小さい焦点距離のレンズを広角レンズ、大きいレンズを望遠レンズと呼ぶとしています。"
  },
  {
    "q": "50mmのレンズの画角は何度ですか？",
    "a": "ニコンは、フルサイズ（FXフォーマット）のカメラで焦点距離50mmの標準レンズの画角は46°としています。NIKKOR Z 50mm f/1.8 S の仕様表では、撮像範囲 FX で47°、DX で31°30′と記載されています。"
  },
  {
    "q": "APS-Cのカメラでは画角は変わりますか？",
    "a": "変わります。ニコンは、APS-Cサイズ（DXフォーマット）の画角は焦点距離の約1.5倍のフルサイズ用レンズの画角に相当するとしています。"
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

export default function GuideShotenKyoriGakakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "焦点距離と画角", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FOCAL LENGTH & ANGLE OF VIEW</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          画角とは？焦点距離との関係と、広角・望遠の違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          画角と焦点距離の意味と関係、広角レンズと望遠レンズの違いを、ニコン・キヤノン・ソニーの公式サイトの説明から整理しました。ニコンの NIKKOR Z レンズ5本の仕様表に記載された画角も一覧にしています。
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
          <h2 className="section-title mb-2">レンズの画角を確認する手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。画角の値は各レンズの仕様表の記載です。お使いのレンズの値は各社の製品ページでご確認ください。
        </p>
      </article>
    </>
  );
}
