import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ミラーレスと一眼レフの違い｜ミラーの有無・ファインダー・重さ・現行機種数をメーカー公式で比較【2026年12月14日確認】";
const DESC =
  "ミラーレスと一眼レフの違いを、キヤノン・ニコンの公式の用語解説と仕様表から整理しました。同じセンサーサイズの3組の質量の差（約80〜170g）、両社の現行一覧に載る機種数（キヤノンの一眼レフは1機種）、手持ちのレンズをマウントアダプターで使えるかもご説明します。";
const PATH = "/guide/mirrorless-vs-ichigan-refu/";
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

const SRC = [{"name": "キヤノン 写真用語集「ミラーレス」", "url": "https://personal.canon.jp/articles/beginner/glossary/mirrorless"}, {"name": "キヤノン レンズ交換式カメラ 一覧", "url": "https://personal.canon.jp/product/camera/eos"}, {"name": "キヤノン EOS Kiss X90 仕様", "url": "https://personal.canon.jp/product/camera/eos/kissx90/spec"}, {"name": "キヤノン EOS R100 仕様", "url": "https://personal.canon.jp/product/camera/eos/r100/spec"}, {"name": "ニコン 一眼レフカメラ 一覧", "url": "https://www.nikon-image.com/products/slr/"}, {"name": "ニコン ミラーレスカメラ 一覧", "url": "https://www.nikon-image.com/products/mirrorless/"}, {"name": "ニコン D7500 主な仕様", "url": "https://www.nikon-image.com/products/lineup/slr/d7500/spec.html"}, {"name": "ニコン Z50II 主な仕様", "url": "https://www.nikon-image.com/products/lineup/mirrorless/z50_2/spec.html"}, {"name": "ニコン D780 主な仕様", "url": "https://www.nikon-image.com/products/lineup/slr/d780/spec.html"}, {"name": "ニコン Z6III 主な仕様", "url": "https://www.nikon-image.com/products/lineup/mirrorless/z6_3/spec.html"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "仕組みの違い（キヤノンの用語解説と各社の仕様表）",
    "lead": "違いの中心は、レンズの後ろにあるミラーの有無です。ファインダーの方式とレンズの取り付け部（マウント）も、これに合わせて変わります。",
    "head": [
      "項目",
      "一眼レフ",
      "ミラーレス"
    ],
    "rows": [
      [
        "ミラー機構",
        "あり（レフボックス）",
        "なし"
      ],
      [
        "ファインダー",
        "光学ファインダー（ニコン D7500 は「アイレベル式ペンタプリズム使用一眼レフレックス式ファインダー」、キヤノン EOS Kiss X90 は「ペンタダハミラー使用、アイレベル式」）",
        "電子ビューファインダー（ニコン Z50II は約236万ドットの OLED、キヤノン EOS R100 は 0.39型・約236万ドットの OLED）"
      ],
      [
        "マウント（キヤノン）",
        "EF マウント（EOS Kiss X90）",
        "RF マウント（EOS R100）"
      ],
      [
        "マウント（ニコン）",
        "F マウント（D7500・D780）",
        "Z マウント（Z50II・Z6III）"
      ]
    ],
    "note": "※ キヤノンの用語解説は、ミラーレスはペンタプリズムやクイックリターンミラーを持たないため本体を薄くでき、ミラーの跳ね上がりによる振動が起きにくいと説明しています。"
  },
  {
    "h2": "同じセンサーサイズの3組で比べた質量",
    "lead": "各社の仕様表に載っている質量です。差は当サイトが計算しました。発売時期や機能が異なる組み合わせのため、ミラーの有無だけによる差ではありません。",
    "head": [
      "組み合わせ（センサー）",
      "一眼レフ",
      "ミラーレス",
      "差（当サイトの計算）"
    ],
    "rows": [
      [
        "キヤノン（APS-C）",
        "EOS Kiss X90：約475g（CIPAガイドラインによる）",
        "EOS R100：約356g（バッテリー・メモリーカードを含む）",
        "約119g軽い"
      ],
      [
        "ニコン（APS-C）",
        "D7500：約720g（バッテリー・SDメモリーカードを含む）",
        "Z50II：約550g（バッテリー・メモリーカードを含む）",
        "約170g軽い"
      ],
      [
        "ニコン（フルサイズ）",
        "D780：約840g（バッテリー・SDメモリーカードを含む）",
        "Z6III：約760g（バッテリー・メモリーカードを含む）",
        "約80g軽い"
      ]
    ],
    "note": "※ 本体のみの質量は、EOS Kiss X90 が約427g、EOS R100 が約309g、D7500 が約640g、Z50II が約495g、D780 が約755g、Z6III が約670gです。"
  },
  {
    "h2": "現行の一覧に載っている機種数（2026年12月14日確認）",
    "lead": "両社の公式サイトの製品一覧に載っている機種を、当サイトが数えました。キヤノンはシネマカメラを除いています。",
    "head": [
      "メーカー",
      "一眼レフ",
      "ミラーレス"
    ],
    "rows": [
      [
        "キヤノン",
        "1機種（EOS Kiss X90）",
        "14機種（うち EOS R3・EOS RP の2機種は「販売終了」と表示）"
      ],
      [
        "ニコン",
        "3機種（D850・D780・D7500）",
        "13機種（Z9・Z8・Z7II・Z6III・Z6II・Z5II・Z5IIC・Z5・Zf・Z70・Z50II・Z30・Zfc）"
      ]
    ],
    "note": "※ 一覧の掲載は変わることがあります。一覧に載っていない機種も、中古品として売買されています。"
  }
];

const SUMMARY = [
  "キヤノンの写真用語集は「ミラーレスカメラとは、一眼レフカメラのようなレフボックス（ミラー機構）のないカメラのことです。」と説明しています。一眼レフは光学ファインダー、ミラーレスは電子ビューファインダーでのぞきます。",
  "同じセンサーサイズの3組を各社の仕様表で比べると、ミラーレスのほうが約80〜170g軽くなっています（例：ニコン D7500 約720g、Z50II 約550g）。",
  "2026年12月14日時点の公式の製品一覧に載っている一眼レフは、キヤノンが EOS Kiss X90 の1機種、ニコンが D850・D780・D7500 の3機種です。ミラーレスはキヤノン14機種、ニコン13機種です。",
  "一眼レフ用のレンズは、マウントアダプターを使えば同じメーカーのミラーレスで使えます。キヤノン EOS R100 の仕様表は EF／EF-S レンズが使用可能（EF-M レンズを除く）、ニコン Z50II の仕様表は F マウント用 NIKKOR レンズが使用可能（一部機能制限あり）としています。"
];

const STEPS = [
  {
    "t": "使っているカメラのマウントを確かめる",
    "d": "キヤノンの一眼レフは EF マウント、ミラーレスは RF マウントです。ニコンの一眼レフは F マウント、ミラーレスは Z マウントです。マウントがわかると、乗り換え後もレンズを使えるかを判断できます。"
  },
  {
    "t": "手持ちのレンズを残すか決める",
    "d": "キヤノン・ニコンとも、マウントアダプターを使えば一眼レフ用のレンズをミラーレスで使えると仕様表に記載しています。ニコンは一部機能に制限があるとしているため、使う機能を各社の対応表でご確認ください。"
  },
  {
    "t": "ボディーだけを売るか、まとめて売るか決める",
    "d": "レンズを残す場合はボディーだけを売ります。レンズも手放す場合は、まとめて査定を申し込むと手間を減らせます。"
  },
  {
    "t": "下取りと買取の金額を比べる",
    "d": "メーカーや販売店の下取りは、新しいカメラの購入が条件になることがあります。乗り換えの際は、下取りと買取の両方の金額を確認してから決めます。"
  }
];

const LINKS = [
  {
    "href": "/guide/fullsize-apsc-chigai/",
    "t": "フルサイズとAPS-Cの違い",
    "d": "センサーの大きさ・画角・質量"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている買取実績"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラ買取前の確認事項",
    "d": "型番・マウント・付属品"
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
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  },
  {
    "href": "/guide/mount-adapter/",
    "t": "マウントアダプターとは",
    "d": "メーカー純正5製品の対応レンズと仕様"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせとキヤノン5機種の仕様"
  },
  {"href": "/guide/pentaprism/", "t": "ペンタプリズムとは", "d": "ペンタミラー・ウエストレベルとの違い"},
  {"href": "/guide/camera-shurui/", "t": "カメラの種類一覧", "d": "8種の違いと見分け方"},
  {"href": "/guide/quick-return-mirror/", "t": "クイックリターンミラーとは", "d": "鏡が戻る仕組みと動作の確認"},
  {"href": "/guide/isousa-af/", "t": "位相差AFとは", "d": "コントラストAFとの違いと歴史"},
  {"href": "/guide/kougaku-finder/", "t": "光学ファインダーとは", "d": "視野率・倍率・アイポイントの見方"}
];

const FAQS = [
  {
    "q": "ミラーレスと一眼レフの一番の違いは何ですか？",
    "a": "ミラー機構の有無です。一眼レフはレンズを通った光をミラーで光学ファインダーに導き、ミラーレスはミラーを持たず、電子ビューファインダーや背面の液晶モニターに映像を表示します。"
  },
  {
    "q": "ミラーレスは一眼レフより軽いですか？",
    "a": "当サイトが同じセンサーサイズで比べた3組では、いずれもミラーレスのほうが軽くなっています。各社の仕様表では、ニコン D7500 が約720g、Z50II が約550g、キヤノン EOS Kiss X90 が約475g、EOS R100 が約356gです。"
  },
  {
    "q": "一眼レフはまだ新品で売られていますか？",
    "a": "2026年12月14日時点の公式の製品一覧には、キヤノンの EOS Kiss X90、ニコンの D850・D780・D7500 が載っています。"
  },
  {
    "q": "一眼レフのレンズはミラーレスで使えますか？",
    "a": "同じメーカーのマウントアダプターを使えば使えます。キヤノンは RF マウントのカメラで EF／EF-S レンズ（EF-M レンズを除く）、ニコンは Z マウントのカメラで F マウント用 NIKKOR レンズ（一部機能制限あり）が使えると仕様表に記載しています。"
  },
  {
    "q": "ミラーレスに乗り換えるとき、一眼レフは売れますか？",
    "a": "一眼レフにも買取価格は付きます。当サイトでは、公開されている一眼レフの買取実績を「一眼レフの買取価格」のページにまとめています。金額は機種・状態・時期によって異なります。"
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

export default function GuideMirrorlessVsIchiganRefuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ミラーレスと一眼レフの違い", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MIRRORLESS / DSLR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ミラーレスと一眼レフの違い｜ミラーの有無・ファインダー・重さ・現行機種数
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ミラーレスと一眼レフの違いを、キヤノン・ニコンの公式の用語解説と仕様表、製品一覧から整理しました。一眼レフからミラーレスへ乗り換える際に、手持ちの機材を残すか売るかを決めるための確認点もご説明します。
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
          <h2 className="section-title mb-2">一眼レフからミラーレスへ乗り換えるときの確認点</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、質量の差と機種数の集計は当サイトが行いました。製品一覧や仕様は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
