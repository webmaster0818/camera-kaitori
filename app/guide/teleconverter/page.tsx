import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "テレコンバーターとは？1.4倍・2倍でF値はどう変わる？ニコン・ソニー・キヤノン6製品の質量と対応レンズ【2026年12月16日確認】";
const DESC = "テレコンバーターとは、カメラとレンズの間に付けて焦点距離を1.4倍や2倍に伸ばす付属品です。1.4倍は1段、2倍は2段暗くなります。ニコン・ソニー・キヤノンの6製品の質量・長さと、装着後の焦点距離・開放F値を公式の記載で整理しました。";
const PATH = "/guide/teleconverter/";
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
    "name": "ニコン Z TELECONVERTER TC-1.4x 概要",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/z_teleconverter_tc-14x/"
  },
  {
    "name": "ニコン Z TELECONVERTER TC-1.4x 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/z_teleconverter_tc-14x/spec.html"
  },
  {
    "name": "ニコン Z TELECONVERTER TC-2.0x 概要",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/z_teleconverter_tc-20x/"
  },
  {
    "name": "ニコン Z TELECONVERTER TC-2.0x 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/z_teleconverter_tc-20x/spec.html"
  },
  {
    "name": "ソニー SEL14TC 特長",
    "url": "https://www.sony.jp/ichigan/products/SEL14TC/feature_1.html"
  },
  {
    "name": "ソニー SEL14TC 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL14TC/spec.html"
  },
  {
    "name": "ソニー SEL20TC 特長",
    "url": "https://www.sony.jp/ichigan/products/SEL20TC/feature_1.html"
  },
  {
    "name": "ソニー SEL20TC 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/SEL20TC/spec.html"
  },
  {
    "name": "ソニー LA-EA5 特長",
    "url": "https://www.sony.jp/ichigan/products/LA-EA5/feature_1.html"
  },
  {
    "name": "キヤノン EXTENDER RF1.4x 製品情報",
    "url": "https://personal.canon.jp/product/camera/rf/extender-rf14"
  },
  {
    "name": "キヤノン EXTENDER RF1.4x 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/extender-rf14/spec"
  },
  {
    "name": "キヤノン EXTENDER RF2x 製品情報",
    "url": "https://personal.canon.jp/product/camera/rf/extender-rf2"
  },
  {
    "name": "キヤノン EXTENDER RF2x 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/extender-rf2/spec"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "3社のテレコンバーター6製品の仕様",
    "lead": "ミラーレスカメラ用の製品です。長さは、ニコンとソニーがマウント基準面からの寸法、キヤノンが仕様表の長さです。",
    "head": [
      "製品",
      "倍率",
      "レンズ構成",
      "長さ",
      "質量"
    ],
    "rows": [
      [
        "ニコン Z TELECONVERTER TC-1.4x",
        "1.4倍",
        "4群6枚",
        "18.5mm",
        "約220g"
      ],
      [
        "ニコン Z TELECONVERTER TC-2.0x",
        "2倍",
        "5群8枚",
        "32.5mm",
        "約270g"
      ],
      [
        "ソニー SEL14TC",
        "1.4倍",
        "5群6枚",
        "17.2mm",
        "約167g"
      ],
      [
        "ソニー SEL20TC",
        "2倍",
        "5群8枚",
        "27.2mm",
        "約207g"
      ],
      [
        "キヤノン EXTENDER RF1.4x",
        "1.4倍",
        "4群7枚",
        "20.3mm",
        "約225g"
      ],
      [
        "キヤノン EXTENDER RF2x",
        "2倍",
        "5群9枚",
        "39.3mm",
        "約340g"
      ]
    ],
    "note": "※ 3社とも2倍のほうが長く重く、1.4倍との質量差はニコン約50g、ソニー約40g、キヤノン約115gです（当サイトの計算）。"
  },
  {
    "h2": "装着後の焦点距離と開放F値",
    "lead": "キヤノンの製品ページにある対応レンズ一覧から6本を抜き出しました。",
    "head": [
      "レンズ",
      "装着前",
      "RF1.4x 装着時",
      "RF2x 装着時"
    ],
    "rows": [
      [
        "RF70-200mm F2.8 L IS USM Z",
        "70-200mm／F2.8",
        "98-280mm／F4",
        "140-400mm／F5.6"
      ],
      [
        "RF100-300mm F2.8 L IS USM",
        "100-300mm／F2.8",
        "140-420mm／F4",
        "200-600mm／F5.6"
      ],
      [
        "RF400mm F2.8 L IS USM",
        "400mm／F2.8",
        "560mm／F4",
        "800mm／F5.6"
      ],
      [
        "RF600mm F4 L IS USM",
        "600mm／F4",
        "840mm／F5.6",
        "1,200mm／F8"
      ],
      [
        "RF800mm F11 IS STM",
        "800mm／F11",
        "1,120mm／F16",
        "1,600mm／F22"
      ],
      [
        "RF100-400mm F5.6-8 IS USM",
        "100-400mm／F5.6-8",
        "140-560mm／F8-F11",
        "200-800mm／F11-F16"
      ]
    ],
    "note": "※ RF100-500mm F4.5-7.1 L IS USM も対応していますが、使えるズーム範囲は300mm〜500mmに限られます。"
  },
  {
    "h2": "取り付けるときの注意点",
    "lead": "ニコンとソニーの製品ページに記載されている内容です。",
    "head": [
      "項目",
      "内容"
    ],
    "rows": [
      [
        "対応レンズ（ニコン）",
        "NIKKOR Z 70-180mm f/2.8、70-200mm f/2.8 VR S、100-400mm f/4.5-5.6 VR S、180-600mm f/5.6-6.3 VR、400mm f/4.5 VR S など、製品ページに載っているZマウントレンズのみ"
      ],
      [
        "重ね付け（ニコン）",
        "複数のテレコンバーターを重ねて取り付けることはできない"
      ],
      [
        "アダプターとの併用（ニコン）",
        "マウントアダプター FTZ などに取り付けると破損するおそれがある"
      ],
      [
        "取り付けの順番（ニコン）",
        "レンズにテレコンバーターを付けてから、電源を切ったカメラに取り付ける"
      ],
      [
        "使用できないレンズ（ソニー）",
        "SEL70200G や LA-EA4 などは接触して破損するおそれがある。互換性のないレンズではAE・AFが機能しない"
      ]
    ]
  }
];

const SUMMARY = [
  "テレコンバーターは、カメラとレンズの間に装着して焦点距離を伸ばすアタッチメントレンズです。1.4倍と2倍の2種類が、ニコン・ソニー・キヤノンにそろっています。",
  "1.4倍を付けると1段分、2倍を付けると2段分暗くなります。開放F2.8のレンズは、それぞれF4、F5.6になります。",
  "最短撮影距離はほとんど変わらないため、撮影倍率も1.4倍・2倍になります（ニコン）。",
  "使えるレンズは決まっています。対応していないレンズに付けると、レンズやカメラの内部が破損するおそれがあります。"
];

const STEPS = [
  {
    "t": "手持ちのレンズが対応しているか確認する",
    "d": "同じ焦点距離でも世代や型式で対応が分かれます。型名まで照合します。"
  },
  {
    "t": "装着後の開放F値を計算する",
    "d": "1.4倍は1段、2倍は2段暗くなります。開放F4なら、F5.6またはF8です。"
  },
  {
    "t": "撮影する場所の明るさで決める",
    "d": "夕方や室内の競技では、シャッター速度を保つためにISO感度を上げる場面が増えます。暗くなる量が小さい1.4倍のほうが使える場面は広くなります。"
  },
  {
    "t": "合計の質量を確認する",
    "d": "レンズの質量に約167gから約340gが加わります。手持ちで撮影する場合は、三脚や一脚の利用も検討します。"
  }
];

const LINKS = [
  {
    "href": "/guide/extension-tube/",
    "t": "エクステンションチューブとは",
    "d": "レンズを使わず近くを写すリング"
  },
  {
    "href": "/guide/bouen-lens/",
    "t": "望遠レンズの買取",
    "d": "焦点距離別の実績と公開価格"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いと公式の画角"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/macro-lens/",
    "t": "マクロレンズとは",
    "d": "9本の最大撮影倍率と最短撮影距離"
  },
  {
    "href": "/guide/mount-adapter/",
    "t": "マウントアダプターとは",
    "d": "メーカー純正5製品の対応レンズと仕様"
  }
];

const FAQS = [
  {
    "q": "テレコンバーターとトリミングの違いは何ですか？",
    "a": "テレコンバーターは光学的に像を拡大するため、記録画素数は減りません。トリミングは撮影後に一部を切り出す処理で、画素数が減る一方、F値は変わりません。"
  },
  {
    "q": "エクステンダーはテレコンバーターと同じものですか？",
    "a": "同じ役割の製品です。キヤノンは「エクステンダー（EXTENDER）」、ニコンとソニーは「テレコンバーター」の名称を使っています。"
  },
  {
    "q": "一眼レフ用のテレコンバーターをミラーレスで使えますか？",
    "a": "組み合わせによります。ニコンは、Fマウントレンズ用のテレコンバーターにZマウント用を重ねて付けないよう案内しています。ソニーの LA-EA5 は、Aマウント用のテレコンバーターに対応していません。"
  },
  {
    "q": "付けたままにしておくとよくないですか？",
    "a": "使わないときは外し、付属のキャップを両側に付けて保管します。前側のレンズが出っ張っている製品があり、ニコンは飛び出した部分の接触に注意するよう案内しています。"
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

export default function GuideTeleconverterPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "テレコンバーターとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TELECONVERTER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          テレコンバーターとは？1.4倍・2倍の違いとF値の変化、3社6製品の仕様
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          テレコンバーター（キヤノンの製品名はエクステンダー）は、手持ちの望遠レンズをさらに長い焦点距離で使うための付属品です。倍率ごとの明るさの変化と、3社の現行6製品の仕様を公式サイトで確認しました。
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
          <h2 className="section-title mb-2">1.4倍と2倍を選ぶときの手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。対応レンズは追加されることがあります。購入や装着の前に、各製品ページの対応表で型名をご確認ください。
        </p>
      </article>
    </>
  );
}
