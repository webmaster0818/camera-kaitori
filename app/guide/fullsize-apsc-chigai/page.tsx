import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "フルサイズとAPS-Cの違い｜センサーの大きさ・画角（約1.5〜1.6倍）・質量をキヤノン・ニコンの仕様表で比較【2026年12月15日確認】";
const DESC = "フルサイズとAPS-Cの違いを、キヤノン・ニコンの公式の仕様表で比べました。センサーの面積はAPS-Cがフルサイズの約4割（当サイトの計算）、APS-C機の画角はキヤノンが約1.6倍、ニコンが約1.5倍の焦点距離に相当すると仕様表に記載されています。同じメーカーの2組の質量の差と、レンズの互換性もご説明します。";
const PATH = "/guide/fullsize-apsc-chigai/";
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
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "センサーの大きさの比較（各社の仕様表）",
    "lead": "同じメーカー・同じマウントの機種で比べました。対角線の比と面積の比は、仕様表の寸法から当サイトが計算しました。",
    "head": [
      "メーカー",
      "APS-C",
      "フルサイズ",
      "対角線の比・面積の比（当サイトの計算）"
    ],
    "rows": [
      [
        "キヤノン（RFマウント）",
        "EOS R100：約22.3×14.9mm、最大約2410万画素",
        "EOS R8：約36.0×24.0mm、最大約2420万画素",
        "約1.61倍・APS-Cはフルサイズの約38.5％"
      ],
      [
        "ニコン（Zマウント）",
        "Z50II：23.5×15.7mm（APS-Cサイズ/DXフォーマット）、2088万画素",
        "Z6III：35.9×23.9mm（フルサイズ/FXフォーマット）、2450万画素",
        "約1.53倍・APS-Cはフルサイズの約43.0％"
      ]
    ],
    "note": "※ 画素数は各仕様表の有効画素数です。キヤノンの EOS R100 は製品一覧で「APS-Cサイズセンサー」、EOS R8 は「フルサイズセンサー」と表示されています。"
  },
  {
    "h2": "画角とレンズの使い分け",
    "lead": "APS-C機では、同じ焦点距離のレンズでも写る範囲が狭くなります。各社の仕様表の記載は次のとおりです。",
    "head": [
      "項目",
      "仕様表の記載"
    ],
    "rows": [
      [
        "キヤノン EOS R100（APS-C）",
        "有効撮影画角：レンズ表記焦点距離の約1.6倍に相当"
      ],
      [
        "キヤノン EOS R8（フルサイズ）",
        "RF／EFレンズ使用時：レンズ表記焦点距離と同じ。RF-S／EF-Sレンズ使用時：表記焦点距離の約1.6倍に相当"
      ],
      [
        "キヤノン EOS R8 の記録画面",
        "3：2（フルサイズ）のほか、約1.6倍（クロップ）を選べます（約1.6倍焦点距離相当の画角）"
      ],
      [
        "ニコン Z6III の記録画素数",
        "撮像範囲 FX（36×24）のサイズLは6048×4032ピクセル（24.4M）、DX（24×16）のサイズLは3984×2656ピクセル（10.6M）"
      ],
      [
        "ニコン D7500（APS-C／DXフォーマットの一眼レフ）",
        "撮像素子：ニコンDXフォーマット（焦点距離が約1.5倍のレンズのFXフォーマット（35mm判相当）での画角に相当）"
      ]
    ],
    "note": "※ キヤノン EOS R8 では、RF-S／EF-S レンズの使用時も、約1.6倍（クロップ）の設定時と同じく約1.6倍に相当する画角になります。"
  },
  {
    "h2": "本体の大きさと質量",
    "lead": "各社の仕様表に載っている大きさと質量です。差は当サイトが計算しました。発売時期や機能が異なるため、センサーの大きさだけによる差ではありません。",
    "head": [
      "組み合わせ",
      "APS-C",
      "フルサイズ",
      "差（当サイトの計算）"
    ],
    "rows": [
      [
        "キヤノン",
        "EOS R100：約356g（バッテリー・メモリーカードを含む）／幅116.3×高さ85.5×奥行68.8mm",
        "EOS R8：約461g（バッテリー・カードを含む）／約132.5×86.1×70.0mm",
        "約105g"
      ],
      [
        "ニコン",
        "Z50II：約550g（バッテリーおよびメモリーカードを含む）／約127×96.8×66.5mm",
        "Z6III：約760g（バッテリーおよびメモリーカードを含む）／約138.5×101.5×74mm",
        "約210g"
      ]
    ],
    "note": "※ 本体のみの質量は、EOS R100 が約309g、EOS R8 が約414g、Z50II が約495g、Z6III が約670gです。"
  }
];

const SUMMARY = [
  "フルサイズとAPS-Cの違いは、撮像素子（センサー）の大きさです。キヤノンの仕様表では、フルサイズの EOS R8 が約36.0×24.0mm、APS-Cサイズセンサーの EOS R100 が約22.3×14.9mmです。ニコンでは、フルサイズ/FXフォーマットの Z6III が35.9×23.9mm、APS-Cサイズ/DXフォーマットの Z50II が23.5×15.7mmです。",
  "面積で比べると、APS-Cはフルサイズの約39％（キヤノンの2機種）、約43％（ニコンの2機種）です（当サイトの計算）。",
  "キヤノン EOS R100 の仕様表は有効撮影画角を「レンズ表記焦点距離の約1.6倍に相当」、ニコン D7500 の仕様表は DX フォーマットの画角を「焦点距離が約1.5倍のレンズのFXフォーマット（35mm判相当）での画角に相当」としています。同じレンズでも、APS-C機では写る範囲が狭くなります。",
  "本体の質量（バッテリー・カードを含む）は、キヤノンが EOS R100 約356g・EOS R8 約461g、ニコンが Z50II 約550g・Z6III 約760gで、いずれもAPS-C機のほうが軽くなっています。"
];

const STEPS = [
  {
    "t": "今のカメラのセンサーサイズを確かめる",
    "d": "メーカーの仕様表の「撮像素子」の欄で確認できます。ニコンは「APS-Cサイズ/DXフォーマット」「フルサイズ/FXフォーマット」、キヤノンは製品一覧で「APS-Cサイズセンサー」「フルサイズセンサー」と表示しています。"
  },
  {
    "t": "手持ちのレンズがどちら用かを確かめる",
    "d": "キヤノンの RF-S／EF-S レンズは APS-C 用です。EOS R8 の仕様表は、RF-S／EF-S レンズを使うと表記焦点距離の約1.6倍に相当する画角になるとしています。"
  },
  {
    "t": "残す機材と売る機材を分ける",
    "d": "APS-C からフルサイズへ移る場合、APS-C 用のレンズは約1.6倍に相当する画角での撮影になります（キヤノン EOS R8 の仕様表）。使い続けるかどうかを決めてから、売る機材をまとめます。"
  },
  {
    "t": "下取りと買取の金額を比べる",
    "d": "メーカーや販売店の下取りと、買取店の買取では金額や条件が異なります。乗り換えの際は両方を確認してから決めます。"
  }
];

const LINKS = [
  {
    "href": "/guide/lowpass-filter/",
    "t": "ローパスフィルターとは",
    "d": "センサーの前に置かれる光学フィルター"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは？焦点距離との関係",
    "d": "広角・望遠の違いとNIKKOR Zレンズの公式画角"
  },
  {
    "href": "/guide/f-chi/",
    "t": "F値（絞り値）とは",
    "d": "明るさ・ボケ・被写界深度との関係"
  },
  {
    "href": "/guide/mirrorless-vs-ichigan-refu/",
    "t": "ミラーレスと一眼レフの違い",
    "d": "ミラーの有無・ファインダー・重さ"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラ買取前の確認事項",
    "d": "型番・マウント・付属品・センサー"
  },
  {
    "href": "/guide/shitadori/",
    "t": "カメラの下取りと買取の違い",
    "d": "3社の下取り価格を比較"
  },
  {
    "href": "/maker/canon/",
    "t": "キヤノンのカメラ買取",
    "d": "FD・EF・RF マウントの見分け方"
  },
  {
    "href": "/maker/nikon/",
    "t": "ニコンのカメラ買取",
    "d": "F・Z マウントの見分け方"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "交換レンズの買取相場",
    "d": "公開価格を同じレンズで比較"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "主要メーカーの10種を仕様表で一覧"
  },
  {
    "href": "/guide/chuuban-camera/",
    "t": "中判カメラとは",
    "d": "センサーと画面サイズの比較"
  }
];

const FAQS = [
  {
    "q": "フルサイズとAPS-Cの一番の違いは何ですか？",
    "a": "センサーの大きさです。キヤノンの仕様表では、フルサイズの EOS R8 が約36.0×24.0mm、APS-C の EOS R100 が約22.3×14.9mmです。面積で比べると、APS-C はフルサイズの約4割です（当サイトの計算）。"
  },
  {
    "q": "APS-Cは焦点距離が何倍になりますか？",
    "a": "キヤノンの EOS R100 の仕様表は、有効撮影画角を「レンズ表記焦点距離の約1.6倍に相当」としています。ニコンの D7500 の仕様表は、DXフォーマットの画角を「焦点距離が約1.5倍のレンズのFXフォーマット（35mm判相当）での画角に相当」としています。"
  },
  {
    "q": "APS-Cのほうが軽いですか？",
    "a": "当サイトが同じメーカーで比べた2組では、APS-C 機のほうが軽くなっています。キヤノンは EOS R100 が約356g、EOS R8 が約461g、ニコンは Z50II が約550g、Z6III が約760gです（いずれもバッテリー・カードを含む）。"
  },
  {
    "q": "フルサイズのカメラで APS-C 用のレンズは使えますか？",
    "a": "キヤノンの EOS R8 の仕様表は、RF-S／EF-S レンズを使用でき、その場合は表記焦点距離の約1.6倍に相当する画角になるとしています。ニコンの Z6III は撮像範囲を DX（24×16）にでき、その場合の記録画素数はサイズLで3984×2656ピクセルです。"
  },
  {
    "q": "APS-C のカメラも売れますか？",
    "a": "APS-C のカメラにも買取価格は付きます。金額は機種・状態・付属品・時期によって異なります。当サイトの「ミラーレスカメラ買取前の確認事項」で、売る前に確認する点をまとめています。"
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

export default function GuideFullsizeApscChigaiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "フルサイズとAPS-Cの違い", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FULL FRAME / APS-C</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          フルサイズとAPS-Cの違い｜センサーの大きさ・画角・質量
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          フルサイズとAPS-Cの違いを、キヤノン・ニコンの公式サイトの仕様表と製品一覧から整理しました。センサーの大きさ、写る範囲（画角）、本体の質量、レンズの使い分けを比べ、買い替えや売却の際に確認する点もご説明します。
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
          <h2 className="section-title mb-2">フルサイズとAPS-Cを買い替えるときの確認点</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、対角線の比・面積の比・質量の差は当サイトが計算しました。仕様は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
