import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "マルチコートのレンズとは？単層コートとの違いと反射を減らす仕組み・歴史【2026年12月17日確認】";
const DESC = "マルチコート（多層膜コーティング）は、レンズの表面に種類の異なる薄い膜を重ね、広い範囲の色の反射を減らす加工です。コートのないガラスは1面で約4〜7%の光を反射します。仕組みと歴史、透過率の計算例を国立科学博物館の資料で確認しました。";
const PATH = "/guide/multi-coat-lens/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.24「光学顕微鏡の技術系統化調査」p.312〜313（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011058.pdf&n=101.pdf"
  },
  {
    "name": "国立科学博物館研究報告E類 第31巻「わが国の双眼鏡製造技術の発達史」p.40・46（PDF）",
    "url": "https://www.kahaku.go.jp/albums/abm.php?d=1446&f=abm00002828.pdf&n=BNMNS_E3104.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "コートの有無による光の通り方の計算例",
    "lead": "空気とガラスの境目の数ごとに、通り抜ける光の割合を当サイトが計算しました。ガラスの内部での吸収は含めていません。",
    "head": [
      "まとまりの数（群）",
      "空気に触れる面",
      "コートなし（1面4%反射）",
      "1面の反射を1%と仮定"
    ],
    "rows": [
      [
        "1群",
        "2面",
        "92.2%",
        "98.0%"
      ],
      [
        "3群",
        "6面",
        "78.3%",
        "94.1%"
      ],
      [
        "4群",
        "8面",
        "72.1%",
        "92.3%"
      ],
      [
        "6群",
        "12面",
        "61.3%",
        "88.6%"
      ],
      [
        "10群",
        "20面",
        "44.2%",
        "81.8%"
      ]
    ],
    "note": "※ 4%は国立科学博物館の報告書にある「4〜7%程度」の下限です。1%は比較のための仮定で、特定の製品の性能ではありません。"
  },
  {
    "h2": "コーティングなし・単層・マルチコートの違い",
    "lead": "報告書と論文の説明をもとに整理しました。",
    "head": [
      "種類",
      "膜",
      "特徴"
    ],
    "rows": [
      [
        "コーティングなし",
        "なし",
        "1面で約4〜7%を反射する"
      ],
      [
        "単層コート",
        "1層",
        "膜とガラスの反射の山と谷を重ねて打ち消す。膜の厚さに合う色で効果が大きい"
      ],
      [
        "マルチコート",
        "材質の異なる複数の層",
        "層を増やし、広い波長域の反射を減らす"
      ]
    ]
  },
  {
    "h2": "日本の光学製品とコーティングの歴史",
    "lead": "国立科学博物館の研究報告（双眼鏡製造技術の発達史）の記載です。",
    "head": [
      "時期",
      "出来事"
    ],
    "rows": [
      [
        "戦時中",
        "国内でもコーティングを実施。真空ポンプの性能の限界などから、付着力と膜の強度が弱かった"
      ],
      [
        "1948年",
        "日本光学工業が双眼鏡にコーティングを実施"
      ],
      [
        "1950年9月",
        "日本光学がカメラ用レンズにハードコーティングを開始。双眼鏡も続く"
      ],
      [
        "昭和40年代中期以降",
        "多層膜コーティングが実用化。カメラ用レンズから高級双眼鏡、中級機へ広まる"
      ]
    ]
  }
];

const SUMMARY = [
  "マルチコートは、材質の異なる膜をレンズの表面に何層も蒸着し、広い波長域（いろいろな色）の反射を減らす加工です。",
  "コーティングのないガラス面は、1面あたり約4〜7%の光を反射します。膜の表面の反射と、ガラスの表面の反射を打ち消し合わせることで、反射を減らします。",
  "日本では、昭和40年代中期にカメラの技術が欧米に並ぶ水準へ進み、レンズ構成が複雑になったことを背景に実用化されました。カメラ用レンズから始まり、双眼鏡へ広まりました。",
  "戦時中のコーティングは付着力と表面の強度が弱いものでした。古いレンズの表面は、強く拭かずに査定へ出してください。"
];

const STEPS = [
  {
    "t": "蛍光灯の映り込みを見る",
    "d": "レンズを斜めにし、照明の映り込みの色を見ます。一部だけ色が違う、まだらに見える場合は、膜がはがれたり薄くなったりしている可能性があります。"
  },
  {
    "t": "ブロアーでほこりを飛ばすまでにする",
    "d": "乾いた布やティッシュでこすると、膜に細い傷が入る場合があります。指紋が残っていても、無理に落とさずに申告します。"
  },
  {
    "t": "前枠の文字を控える",
    "d": "メーカーによっては、コーティングを示す記号や名称を前枠に記しています。意味が分からない文字も、そのまま書き写します。"
  },
  {
    "t": "前玉と後玉を分けて撮影する",
    "d": "前と後ろの面を別々に撮ります。光を反射させた写真と、反射を避けた写真の2枚があると、膜の状態が伝わりやすくなります。"
  }
];

const LINKS = [
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "メーカーの公式手順"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  },
  {
    "href": "/guide/double-gauss/",
    "t": "ダブルガウスとは",
    "d": "絞りをはさんだ対称形の構成"
  },
  {
    "href": "/guide/sougankyou-souba/",
    "t": "双眼鏡の買取相場",
    "d": "買取実績の集計"
  },
  {
    "href": "/guide/hotaruishi-lens/",
    "t": "蛍石レンズとは",
    "d": "EDガラスとの違いと扱い方"
  }
];

const FAQS = [
  {
    "q": "マルチコートとモノコートの違いは何ですか？",
    "a": "モノコートは1層、マルチコートは複数の層です。1層では効果の大きい色が限られますが、層を増やすと広い波長域で反射を減らせます。"
  },
  {
    "q": "コーティングの色で種類を見分けられますか？",
    "a": "映り込みの色だけでは断定できません。膜の材質や厚さで色が変わるためです。前枠の文字や説明書の記載と合わせて確認してください。"
  },
  {
    "q": "コーティングの役割は何ですか？",
    "a": "光の反射を減らし、通り抜ける光を増やすことです。レンズの中で反射した光が画面に写り込むことも抑えられます。"
  },
  {
    "q": "コーティングがはがれたレンズは売れますか？",
    "a": "受け付けの可否は買取店によって異なります。傷やカビと同じように、状態を写真と文章で先に伝えてください。"
  },
  {
    "q": "古いレンズにはコーティングがないのですか？",
    "a": "時代と製品によります。国内では1950年にカメラ用レンズの硬いコーティングが始まりました。それ以前のレンズは、コーティングがないか、膜が弱い可能性があります。"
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

export default function GuideMultiCoatLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "マルチコートとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">MULTI-COATING</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          マルチコートのレンズとは？単層コートとの違いと、反射を減らす仕組み・歴史
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レンズの表面が緑や紫に見えるのは、反射を減らす膜の影響です。膜を重ねる理由と、カメラ用レンズに広まった時期を、国立科学博物館の報告書と論文から説明します。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公的資料からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">コーティングのあるレンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。双眼鏡と顕微鏡の資料の記述を含みます。個別の製品のコーティングの種類は、メーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
