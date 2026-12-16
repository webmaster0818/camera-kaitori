import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの寿命は何年？シャッター耐久回数・修理対応期間・法定耐用年数から見る目安【2026年12月13日確認】";
const DESC =
  "カメラの寿命の目安を、メーカーが公表するシャッターの耐久回数（10万〜50万回）、キヤノンの機種別の修理対応期間、国税庁の法定耐用年数5年から整理しました。修理対応が2027年中に終わる機種の一覧と、買い替え・売却の時期を決めるときの確認点もご説明します。";
const PATH = "/guide/jumyou/";
const PAGE_DATE = "2026-12-13";
const CHECKED = "2026年12月13日";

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

const SRC = [{"name": "キヤノン 修理対応期間 個人のお客さま向け商品一覧（2026年12月1日現在）", "url": "https://canon.jp/support/repair/period"}, {"name": "キヤノン 修理対応期間終了商品について", "url": "https://canon.jp/support/repair/parts-limit"}, {"name": "キヤノン EOS R1 操作性・信頼性", "url": "https://personal.canon.jp/product/camera/eos/r1/feature/operability"}, {"name": "キヤノン EOS R5 Mark II 操作性・信頼性", "url": "https://personal.canon.jp/product/camera/eos/r5mk2/feature/operability"}, {"name": "キヤノン EOS R8 操作性", "url": "https://personal.canon.jp/product/camera/eos/r8/feature/operability"}, {"name": "ソニー α1 II 特長", "url": "https://www.sony.jp/ichigan/products/ILCE-1M2/feature_4.html"}, {"name": "ソニー α7R V 特長", "url": "https://www.sony.jp/ichigan/products/ILCE-7RM5/feature_4.html"}, {"name": "ソニー ヘルプガイド バッテリー/充電についてのご注意", "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/1001_notes_on_battery.html"}, {"name": "ニコン Z6III 活用ガイド カメラのお手入れについて", "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_393.html"}, {"name": "ニコン Z6III 活用ガイド カメラとバッテリーの使用上のご注意", "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_and_battery_cautions_394.html"}, {"name": "ニコン 修理・メンテナンス", "url": "https://nij.nikon.com/support/repair/"}, {"name": "ニコン 修理サービス規約（第10条 補修用性能部品の保有）", "url": "https://nij.nikon.com/support/repair/legal.html"}, {"name": "国税庁 減価償却資産の耐用年数表（PDF）", "url": "https://www.nta.go.jp/taxes/shiraberu/shinkoku/tebiki/2025/pdf/034.pdf"}, {"name": "キヤノンオンラインショップ 下取り対象商品一覧（PDF）", "url": "https://personal.canon.jp/-/media/Project/Canon/CanonJP/Personal/service/trade-in/pdf/trade-in.pdf"}, {"name": "フジヤカメラ 買取・下取り", "url": "https://www.fujiya-camera.co.jp/shop/kaitori/pc/0c-kaitor/"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "シャッターの耐久回数（メーカー公表値）",
    "lead": "公式の製品ページに耐久回数の記載を確認できた機種です。いずれもメーカー内部の試験条件による数値です。",
    "head": [
      "機種",
      "公表されている回数",
      "1日100回撮影した場合の年数（当サイトの計算）"
    ],
    "rows": [
      [
        "キヤノン EOS R1",
        "50万回（メカシャッター・自社試験）",
        "約13.7年"
      ],
      [
        "キヤノン EOS R5 Mark II",
        "50万回（メカシャッター・自社試験）",
        "約13.7年"
      ],
      [
        "ソニー α1 II",
        "約50万回（ソニー内部の試験条件）",
        "約13.7年"
      ],
      [
        "ソニー α7R V",
        "約50万回",
        "約13.7年"
      ],
      [
        "キヤノン EOS R8",
        "約10万回",
        "約2.7年"
      ]
    ],
    "note": "※ 年数は、毎日100回シャッターを作動させた場合の単純計算です。月に300回の撮影であれば、10万回に達するまで約27.8年かかります。電子シャッターで撮影した分は、メカシャッターの作動回数に含まれません。"
  },
  {
    "h2": "キヤノンの修理対応期間（終了時期が決まっている一眼カメラ）",
    "lead": "キヤノンが公表している「修理対応期間 個人のお客さま向け商品一覧」（2026年12月1日現在）から、終了時期が決まっている主な機種を、早い順に並べました。対応は各月の末日までです。",
    "head": [
      "修理対応の終了時期",
      "一眼レフ",
      "ミラーレス"
    ],
    "rows": [
      [
        "2027年",
        "EOS 7D Mark II（1月）、EOS 5Ds（5月）、EOS 80D（10月）",
        "EOS M6（3月）、EOS Kiss M（11月）"
      ],
      [
        "2028年",
        "EOS 5Ds R（8月）",
        "EOS Ra（1月）、EOS M200 ゴールド（3月）"
      ],
      [
        "2029年",
        "—",
        "EOS M6 Mark II（3月）、EOS R（11月）"
      ],
      [
        "2030年",
        "EOS 6D Mark II（6月）、EOS Kiss X10i（8月）、EOS-1D X Mark III（12月）",
        "EOS R6（5月）、EOS Kiss M2（6月）、EOS M200（10月）"
      ],
      [
        "2031年",
        "EOS Kiss X10（7月）、EOS 90D（7月）",
        "—"
      ],
      [
        "2032年",
        "EOS 5D Mark IV（11月）",
        "—"
      ]
    ],
    "note": "※ EOS R5・EOS R6 Mark II・EOS R7・EOS R8・EOS R10・EOS RP などは「未定」と記載されています。EOS 5D Mark III・EOS 6D・EOS 70D・EOS Kiss X9 などは、修理対応期間が終了した商品の一覧に載っています。"
  },
  {
    "h2": "寿命の目安になる3つの年数・回数",
    "lead": "どの目安を使うかは、調べたい目的によって変わります。",
    "head": [
      "目安",
      "数値",
      "わかること"
    ],
    "rows": [
      [
        "シャッターの耐久回数",
        "約10万〜50万回（上の5機種）",
        "撮影枚数から見た消耗の程度"
      ],
      [
        "修理対応期間",
        "機種ごとに異なる",
        "故障したときにメーカーで直せる期限"
      ],
      [
        "法定耐用年数",
        "5年（カメラ・望遠鏡など）",
        "事業で使うカメラの減価償却の年数"
      ]
    ]
  }
];

const SUMMARY = [
  "シャッターの耐久回数は、キヤノンの EOS R1・EOS R5 Mark II が自社試験で50万回、EOS R8 が約10万回、ソニーの α1 II・α7R V が約50万回と公表されています。この回数に達すると必ず故障するという意味ではありません。",
  "メーカーの修理を受けられる期間も、寿命の目安になります。キヤノンの一覧（2026年12月1日現在）では、EOS 7D Mark II が2027年1月、EOS 80D が2027年10月、EOS 5D Mark IV が2032年11月に修理対応を終える予定です。",
  "国税庁の耐用年数表では、カメラの法定耐用年数は5年です。減価償却の計算に使う年数で、実際に使える年数を示すものではありません。",
  "修理対応期間が終わった機種にも、買取価格が付く例があります。キヤノンのオンライン下取りでは、修理対応が終了した EOS 5D Mark III ボディーの下取り予定価格が37,310円です（2026年11月26日更新）。"
];

const STEPS = [
  {
    "t": "修理対応期間を調べる",
    "d": "キヤノンは機種別の終了時期を一覧で公表しています。ニコンも、修理受付可能な製品の一覧を案内しています。ニコンの修理サービス規約では、補修用性能部品の在庫状況によって期間を変更する場合があるとしています。"
  },
  {
    "t": "シャッター回数を確認する",
    "d": "確認できるかどうかと方法は、メーカーや機種によって異なります。確認できた場合は、売却時の申告に使えます。"
  },
  {
    "t": "バッテリーの持ちを確かめる",
    "d": "ソニーは、使用できる時間が大幅に短くなった場合はバッテリーの寿命と思われると案内しています。バッテリーの劣化だけであれば、本体ではなくバッテリーの交換で対応できます。"
  },
  {
    "t": "定期点検の時期を確認する",
    "d": "ニコンは、1〜2年に1度の定期点検と、3〜5年に1度のオーバーホール（いずれも有料）を勧めています。"
  },
  {
    "t": "動くうちに査定額を調べる",
    "d": "フジヤカメラは故障している品を買取の対象外とし、キヤノンのオンライン下取りも完全動作品を条件としています。故障すると申し込める先が減るため、使わなくなった機種は動作するうちに査定額を確認します。"
  }
];

const LINKS = [
  {
    "href": "/guide/shitadori/",
    "t": "カメラの下取りと買取の違い",
    "d": "3社の下取り価格を21製品で比較"
  },
  {
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "シャッター回数の確認と付属品"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている実績と目安"
  },
  {
    "href": "/guide/hokan/",
    "t": "カメラの保管方法",
    "d": "湿度の目安とバッテリーの扱い"
  },
  {"href": "/guide/focal-plane-shutter/", "t": "フォーカルプレーンシャッターとは", "d": "布幕と金属羽根の違い"}
];

const FAQS = [
  {
    "q": "一眼レフの寿命は何年ですか？",
    "a": "一律の年数は公表されていません。目安として、シャッターの耐久回数と修理対応期間を確認します。キヤノンの一眼レフでは、EOS 7D Mark II が2027年1月、EOS 5D Mark IV が2032年11月に修理対応を終える予定です（2026年12月1日現在の一覧）。"
  },
  {
    "q": "シャッターの耐久回数を超えると使えなくなりますか？",
    "a": "耐久回数は、メーカーが試験条件のもとで確認した数値です。超えた時点で必ず故障するものではなく、回数に達する前に故障しないことを保証するものでもありません。"
  },
  {
    "q": "使っていないカメラにも寿命はありますか？",
    "a": "使わない期間にも、カビや故障が起こることがあります。ニコンの Z6III の活用ガイドは、長期間放置するとカビや故障の原因になることがあるとして、月に一度を目安にバッテリーを入れて操作することを勧めています。"
  },
  {
    "q": "修理対応が終わったカメラは売れますか？",
    "a": "買取価格が付く機種はあります。キヤノンのオンライン下取りの対象商品一覧には、修理対応が終了した EOS 5D Mark III（ボディー37,310円）や EOS 6D（ボディー23,200円）が載っています（2026年11月26日更新）。"
  },
  {
    "q": "カメラの買い替え時期はいつがよいですか？",
    "a": "修理対応期間の終了が近い、バッテリー以外の原因で動作が不安定、必要な機能が足りない、のいずれかに当てはまるときが検討の時期です。売却や下取りを考える場合は、正常に動作しているうちに申し込むと選べる店が多くなります。"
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

export default function GuideJumyouPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの寿命", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LIFESPAN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの寿命は何年？シャッター耐久回数・修理対応期間・法定耐用年数から見る目安
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラの寿命は、年数だけでは決まりません。シャッターの作動回数、メーカーが修理を受け付ける期間、バッテリーの劣化の3つを、公式に公表されている数値でご説明します。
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
          <h2 className="section-title mb-2">買い替え・売却の時期を決めるときの確認点</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、年数の換算は当サイトが行いました。個々のカメラの使用可能年数を示すものではありません。修理対応期間は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
