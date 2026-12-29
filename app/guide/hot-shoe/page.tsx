import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ホットシューとは？コールドシューとの違い・4社の接点の仕様と、古いストロボを付ける前の注意【2026年12月16日確認】";
const DESC = "ホットシューは、カメラ上部にある電気接点付きのアクセサリー取り付け部です。接点のないコールドシューとの違い、ニコン・キヤノン・ソニー・富士フイルムの仕様、変換アダプター、250V以上の電圧がかかる古いフラッシュの注意を公式情報で確認しました。";
const PATH = "/guide/hot-shoe/";
const PAGE_DATE = "2026-12-16";
const MODIFIED = "2026-12-29";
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
  dateModified: MODIFIED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {
    "name": "ニコン Z6III 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/mirrorless/z6_3/spec.html"
  },
  {
    "name": "ニコン Z6III 活用ガイド「別売スピードライトをカメラに装着して撮影する」",
    "url": "https://onlinemanual.nikonimglib.com/z6III/ja/using_an_on-camera_flash_112.html"
  },
  {
    "name": "ニコン Z6III 活用ガイド「使用できるアクセサリー」",
    "url": "https://onlinemanual.nikonimglib.com/z6III/ja/compatible_accessories_391.html"
  },
  {
    "name": "キヤノン EOS R5 Mark II 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/r5mk2/spec"
  },
  {
    "name": "ソニー α7 IV 主な仕様",
    "url": "https://www.sony.jp/ichigan/products/ILCE-7M4/spec.html"
  },
  {
    "name": "ソニー シューアダプター ADP-MAA",
    "url": "https://www.sony.jp/ichigan/products/ADP-MAA/"
  },
  {
    "name": "ソニー HVL-F60RM2 対応商品",
    "url": "https://www.sony.jp/ichigan/products/HVL-F60RM2/compatible.html"
  },
  {
    "name": "富士フイルム X-T5 仕様",
    "url": "https://www.fujifilm-x.com/ja-jp/products/cameras/x-t5/specifications/"
  },
  {
    "name": "リコーイメージング リコーフレックス ホリディ",
    "url": "https://www.ricoh-imaging.co.jp/japan/products/ricoh-filmcamera/cameralist/flexholiday.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "4社のホットシューの仕様",
    "lead": "各社のミラーレスカメラ1機種の仕様表から、取り付け部の表記を抜き出しました。",
    "head": [
      "機種",
      "仕様表の表記",
      "接点・機能"
    ],
    "rows": [
      [
        "ニコン Z6III",
        "ホットシュー（ISO 518）",
        "シンクロ接点、通信接点、ロック穴付きのセーフティーロック機構"
      ],
      [
        "キヤノン EOS R5 Mark II",
        "マルチアクセサリーシュー",
        "21ピンのマルチアクセサリーシュー用接点と、5ピンのX接点・通信用接点"
      ],
      [
        "ソニー α7 IV",
        "マルチインターフェースシュー",
        "デジタルオーディオインターフェース対応。アクセサリーシュー対応のソニー製品も使用可"
      ],
      [
        "富士フイルム X-T5",
        "アクセサリーシュー／ホットシュー",
        "TTLフラッシュ対応。別にシンクロターミナルを装備"
      ]
    ],
    "note": "※ X接点（シンクロ接点）は、シャッターに合わせてストロボを発光させるための接点です。"
  },
  {
    "h2": "シューの形や接点が合わないときのアダプター",
    "lead": "純正品のうち、今回の確認で用途が明記されていたものです。",
    "head": [
      "製品",
      "メーカー",
      "用途"
    ],
    "rows": [
      [
        "ADP-MAA",
        "ソニー",
        "マルチインターフェースシュー搭載カメラで、旧型のオートロックアクセサリーシュー用アクセサリーを使う"
      ],
      [
        "ADP-AMA",
        "ソニー",
        "α65など旧型のシューのカメラに、マルチインターフェースシュー用のフラッシュ（HVL-F60RM2）を付ける"
      ],
      [
        "AD-E1",
        "キヤノン",
        "マルチアクセサリーシューに、取り付け脚に防塵・防滴アダプターを備えた従来のアクセサリーを付ける"
      ],
      [
        "AS-15",
        "ニコン",
        "シューにシンクロターミナルを追加し、スタジオ用フラッシュなどをつなぐ"
      ]
    ],
    "note": "※ ADP-MAA と ADP-AMA は向きが逆の製品です。カメラ側のシューがどちらの型かを先に確認します。"
  }
];

const SUMMARY = [
  "ホットシューは、ストロボ（フラッシュ）やマイクなどを取り付ける、電気接点の付いた金具です。カメラとアクセサリーが接点で信号をやり取りします。",
  "接点がなく、物を固定するだけの金具は「コールドシュー」と呼ばれます。見分けるには、レールの内側に丸い金属の接点があるかを見ます。",
  "基本の形は共通でも、自動調光などの通信に使う接点はメーカーごとに異なります。ストロボは、カメラのメーカーと機種に対応した製品を選びます。",
  "ニコンは、X接点に250V以上の電圧がかかるフラッシュを使用できないと案内しています。カメラとフラッシュの回路を破損することがあります。"
];

const STEPS = [
  {
    "t": "カメラの説明書で対応製品を調べる",
    "d": "「使用できるフラッシュ」「対応ストロボ」の一覧に型番があるかを確認します。掲載がない製品は、取り付けられる形でも動作が保証されません。"
  },
  {
    "t": "端子にかかる電圧を確認する",
    "d": "年代の古いストロボや大型のストロボには、接点の電圧が高いものがあります。仕様がわからない場合は、カメラに付けずに販売店やメーカーに相談します。"
  },
  {
    "t": "接点の汚れと変形を見る",
    "d": "金属の粉やさびが接点どうしをつなぐと、ショートの原因になります。レールが曲がっている場合は、無理に差し込まないでください。"
  },
  {
    "t": "電源を切って奥まで差し込む",
    "d": "途中で止まっていると接点がずれます。ロック機構がある製品は、固定してから電源を入れます。"
  }
];

const LINKS = [
  {
    "href": "/guide/satsuei-kizai/",
    "t": "撮影機材の買取",
    "d": "ストロボ・ジンバルなどの実績の集計"
  },
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い"
  },
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "衝撃・水・砂などメーカーの注意点"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "メーカーの公式手順"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラの買取",
    "d": "型番・付属品の確認事項"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・状態申告・梱包"
  }
];

const FAQS = [
  {
    "q": "ホットシューカバーは必要ですか？",
    "a": "接点の保護に使います。ニコンはZ6IIIに「BS-1」、富士フイルムはX-T5にホットシューカバーを付属しています。売却時にも付属品として一緒に用意します。"
  },
  {
    "q": "他社のストロボは使えますか？",
    "a": "メーカーが違うと自動調光などの通信は基本的に利用できません。ストロボのメーカーが、使用するカメラへの対応を明記しているかを確認してください。接点の電圧が高い製品は、発光だけの目的でも取り付けられません。"
  },
  {
    "q": "ホットシューにはストロボ以外も付けられますか？",
    "a": "付けられます。ソニーのマルチインターフェースシューは、デジタル音声に対応したマイクなどのアクセサリーにも使います。水準器や外付けファインダーのように、電気を使わない製品もあります。"
  },
  {
    "q": "古いカメラのシューに接点がないのはなぜですか？",
    "a": "以前は、ストロボとカメラをコードでつないでいたためです。リコーは、1956年発売の二眼レフ「リコーフレックス ホリディ」に載せたコードなしの接点付きシューを世界初と紹介しています。"
  },
  {
    "q": "ホットシューが壊れたカメラは売れますか？",
    "a": "故障品として扱われる可能性があります。ストロボが発光しない、レールが曲がっているなどの症状を具体的に申告し、受付の条件を確認してください。"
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

export default function GuideHotShoePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ホットシューとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">HOT SHOE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ホットシューとは？コールドシューとの違いと4社の接点の仕様、古いストロボの注意点
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ホットシューとコールドシューの違いは、電気接点の有無です。ホットシューは、カメラの上にある接点付きの取り付け部で、ストロボやマイクと信号をやり取りします。コールドシューは接点がなく、水準器などのアクセサリーを固定するためだけに使います。本ページでは、取り付けられる製品とメーカーによる接点の違いを、各社の仕様表と取扱説明書で確認しています。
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
          <h2 className="section-title mb-2">古いストロボを取り付ける前の手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。使用できるストロボとアダプターは機種ごとに異なります。取り付ける前に、カメラとストロボの両方の取扱説明書をご確認ください。
        </p>
      </article>
    </>
  );
}
