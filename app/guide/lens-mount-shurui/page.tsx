import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "レンズマウントの種類｜キヤノンRF・ニコンZ・ソニーE・富士フイルムXなど10種をメーカーの仕様表で一覧【2026年12月15日確認】";
const DESC = "レンズマウントの種類を、キヤノン・ニコン・ソニー・富士フイルム・パナソニック・OM SYSTEM・リコーイメージングの公式の仕様表で一覧にしました。各マウントの代表機種とセンサーの大きさ、マウントアダプターで旧マウントのレンズを使えるかもご説明します。";
const PATH = "/guide/lens-mount-shurui/";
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
    "name": "キヤノン EOS R100 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/r100/spec"
  },
  {
    "name": "キヤノン EOS R8 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/r8/spec"
  },
  {
    "name": "キヤノン EOS Kiss X90 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/kissx90/spec"
  },
  {
    "name": "キヤノン レンズ交換式カメラ 一覧",
    "url": "https://personal.canon.jp/product/camera/eos"
  },
  {
    "name": "ニコン Z50II 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/mirrorless/z50_2/spec.html"
  },
  {
    "name": "ニコン Z6III 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/mirrorless/z6_3/spec.html"
  },
  {
    "name": "ニコン D7500 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/slr/d7500/spec.html"
  },
  {
    "name": "ソニー α7 IV 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/ILCE-7M4/spec.html"
  },
  {
    "name": "富士フイルム X-T5 主な仕様",
    "url": "https://www.fujifilm-x.com/ja-jp/products/cameras/x-t5/specifications/"
  },
  {
    "name": "富士フイルム GFX100S II 主な仕様",
    "url": "https://www.fujifilm-x.com/ja-jp/products/cameras/gfx100s-ii/specifications/"
  },
  {
    "name": "パナソニック LUMIX DC-S5M2 仕様",
    "url": "https://panasonic.jp/dc/products/DC-S5M2/spec.html"
  },
  {
    "name": "OM SYSTEM OM-5 Mark II 主な仕様",
    "url": "https://jp.omsystem.com/product/dslr/om-omd/om/om5mk2/spec.html"
  },
  {
    "name": "リコーイメージング PENTAX K-1 Mark II 仕様",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/k-1-2/spec/"
  },
  {
    "name": "シグマ 修理（製品別の修理費用）",
    "url": "https://www.sigma-global.com/jp/support/repair/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "主要メーカーのレンズマウント一覧（各社の仕様表）",
    "lead": "各マウントについて、メーカーの公式サイトに仕様表がある機種を1つずつ挙げました。センサーの大きさは各機種の仕様表の記載です。",
    "head": [
      "マウント",
      "メーカー",
      "仕様表を確認した機種",
      "センサー（仕様表の記載）"
    ],
    "rows": [
      [
        "RF マウント",
        "キヤノン",
        "EOS R100（ミラーレス）・EOS R8（ミラーレス）",
        "R100：約22.3×14.9mm／R8：約36.0×24.0mm"
      ],
      [
        "EF マウント",
        "キヤノン",
        "EOS Kiss X90（一眼レフ）",
        "CMOSセンサー（製品一覧の表示は APS-Cサイズセンサー）"
      ],
      [
        "Z マウント",
        "ニコン",
        "Z50II・Z6III（ミラーレス）",
        "Z50II：23.5×15.7mm（DX）／Z6III：35.9×23.9mm（FX）"
      ],
      [
        "F マウント",
        "ニコン",
        "D7500（一眼レフ）",
        "23.5×15.7mm（DXフォーマット）"
      ],
      [
        "E マウント",
        "ソニー",
        "α7 IV（ミラーレス）",
        "35mmフルサイズ（35.9×23.9mm）"
      ],
      [
        "X マウント",
        "富士フイルム",
        "X-T5（ミラーレス）",
        "23.5mm×15.7mm（APS-Cサイズ）"
      ],
      [
        "G マウント",
        "富士フイルム",
        "GFX100S II（ミラーレス）",
        "43.8mm×32.9mm"
      ],
      [
        "L-Mount",
        "パナソニック（仕様表の表記は「ライカカメラ社L-Mount」）",
        "LUMIX DC-S5M2（ミラーレス）",
        "35mmフルサイズ（35.6mm×23.8mm）"
      ],
      [
        "マイクロフォーサーズマウント",
        "OM SYSTEM",
        "OM-5 Mark II（ミラーレス）",
        "4/3型 Live MOS センサー"
      ],
      [
        "K マウント（KAF2）",
        "リコーイメージング（ペンタックス）",
        "PENTAX K-1 Mark II（一眼レフ）",
        "35.9mm×24.0mm"
      ]
    ],
    "note": "※ 1つのマウントに、センサーの大きさが異なる機種があります（例：キヤノン RF マウントの EOS R100 と EOS R8）。M42・ライカMなどのマウントは、当サイトの各マウントのページでご説明しています。"
  },
  {
    "h2": "旧マウントのレンズを新しいカメラで使う場合",
    "lead": "ミラーレスへの乗り換えでは、一眼レフ用のレンズをマウントアダプターで使えることがあります。各社の仕様表の記載は次のとおりです。",
    "head": [
      "機種",
      "仕様表の「使用レンズ」などの記載"
    ],
    "rows": [
      [
        "キヤノン EOS R100（RF マウント）",
        "キヤノンRFレンズ群、およびEFレンズ群"
      ],
      [
        "キヤノン EOS R8（RF マウント）",
        "キヤノンRFレンズ群（RF-Sレンズを含む）"
      ],
      [
        "ニコン Z50II（Z マウント）",
        "Z マウント用NIKKORレンズ、F マウント用NIKKORレンズ（マウントアダプターが必要、一部機能制限あり）"
      ],
      [
        "PENTAX K-1 Mark II（KAF2 マウント）",
        "KAF4、KAF3、KAF2（パワーズーム対応）、KAF、KAマウントレンズ"
      ]
    ],
    "note": "※ 使える機能や条件はレンズとアダプターの組み合わせによって異なります。各社の対応表でご確認ください。"
  }
];

const SUMMARY = [
  "主要メーカーのマウントは、キヤノンの RF・EF、ニコンの Z・F、ソニーの E、富士フイルムの X・G、パナソニックが採用する L-Mount（仕様表の表記は「ライカカメラ社L-Mount」）、OM SYSTEM のマイクロフォーサーズ、ペンタックスの K（KAF2）などです。",
  "同じメーカーでも、ミラーレスと一眼レフでマウントが異なります。キヤノンはミラーレスの EOS R100 が RF マウント、一眼レフの EOS Kiss X90 が EF マウント、ニコンはミラーレスの Z50II が Z マウント、一眼レフの D7500 が F マウントです。",
  "旧マウントのレンズは、マウントアダプターで使える場合があります。キヤノン EOS R100 の仕様表は使用レンズを「キヤノンRFレンズ群、およびEFレンズ群」、ニコン Z50II の仕様表は「F マウント用NIKKORレンズ（マウントアダプターが必要、一部機能制限あり）」としています。",
  "レンズを売るときは、マウント名を伝えると査定がスムーズです。マウント名はレンズの名称やメーカーの仕様表で確認できます。"
];

const STEPS = [
  {
    "t": "レンズの名称を確かめる",
    "d": "レンズの鏡筒や外箱に書かれている名称を確認します。キヤノンの RF・EF、ソニーの FE・E のように、名称の先頭にマウントを示す記号が入っているレンズがあります。"
  },
  {
    "t": "メーカーの仕様表で確認する",
    "d": "カメラ本体の仕様表の「レンズマウント」の欄で、本体のマウントを確認できます。レンズの仕様表にも対応マウントが記載されています。"
  },
  {
    "t": "社外品のレンズは対応マウントを確認する",
    "d": "レンズメーカーの製品には、同じレンズで複数のマウント向けのものがあります（例：シグマの修理料金のページでは、L・ソニー E・ニコン F・ペンタックス K などのマウントで製品を絞り込めます）。査定を申し込むときは、どのマウント用かを伝えます。"
  },
  {
    "t": "売るときは本体とレンズのマウントをそろえて伝える",
    "d": "マウントアダプターを使っている場合は、アダプターの型番も伝えます。本体・レンズ・アダプターをまとめて査定に出すこともできます。"
  }
];

const LINKS = [
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いとNIKKOR Zレンズの公式画角"
  },
  {
    "href": "/mount/f-mount/",
    "t": "ニコンFマウントのレンズ買取",
    "d": "バヨネットの見分け方"
  },
  {
    "href": "/mount/micro-four-thirds/",
    "t": "マイクロフォーサーズのレンズ買取",
    "d": "フォーサーズとの違い"
  },
  {
    "href": "/mount/m42/",
    "t": "M42マウントのレンズ買取",
    "d": "スクリューマウントの見分け方"
  },
  {
    "href": "/mount/leica-m/",
    "t": "ライカMマウントのレンズ買取",
    "d": "距離計連動バヨネットの見分け方"
  },
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさ・画角・質量"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "交換レンズの買取相場",
    "d": "公開価格を同じレンズで比較"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/koubairitsu-zoom/",
    "t": "高倍率ズームレンズとは",
    "d": "5本の倍率・質量・開放F値の比較"
  },
  {
    "href": "/guide/mount-adapter/",
    "t": "マウントアダプターとは",
    "d": "メーカー純正5製品の対応レンズと仕様"
  }
];

const FAQS = [
  {
    "q": "レンズマウントとは何ですか？",
    "a": "カメラ本体と交換レンズをつなぐ取り付け部の規格です。マウントが違うレンズは、そのままでは取り付けられません。"
  },
  {
    "q": "レンズマウントにはどんな種類がありますか？",
    "a": "主要メーカーでは、キヤノンの RF・EF、ニコンの Z・F、ソニーの E、富士フイルムの X・G、パナソニックが採用する L-Mount、OM SYSTEM のマイクロフォーサーズ、ペンタックスの K などがあります。"
  },
  {
    "q": "キヤノンの EF レンズはミラーレスで使えますか？",
    "a": "キヤノン EOS R100 の仕様表は、使用レンズを「キヤノンRFレンズ群、およびEFレンズ群」としています。EF レンズを RF マウントのカメラで使う場合はマウントアダプターを使います。"
  },
  {
    "q": "ニコンの F マウントレンズは Z マウントのカメラで使えますか？",
    "a": "ニコン Z50II の仕様表は、F マウント用NIKKORレンズはマウントアダプターが必要で、一部機能制限があるとしています。"
  },
  {
    "q": "マウントがわからないレンズも売れますか？",
    "a": "買取店がレンズの名称から確認できる場合があります。査定の申し込み時に、レンズに書かれている名称と、使っていたカメラの機種名を伝えると確認しやすくなります。"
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

export default function GuideLensMountShuruiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "レンズマウントの種類", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LENS MOUNT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          レンズマウントの種類｜主要メーカーの10種をメーカーの仕様表で一覧
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズマウントは、カメラ本体と交換レンズをつなぐ取り付け部の規格です。マウントが違うレンズは、そのままでは取り付けられません。主要メーカーのマウントを、各社の公式サイトの仕様表に載っている機種で整理しました。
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
          <h2 className="section-title mb-2">手持ちのレンズのマウントを確かめる手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。対応レンズや仕様は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
