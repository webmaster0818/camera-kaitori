import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "非球面レンズとは？カメラのレンズで球面収差・歪みを補正する仕組みと4つの製法（キヤノン・ニコンの公式解説）【2026年12月16日確認】";
const DESC = "非球面レンズとは、球面ではない曲面を持ち、像のぼやけ（球面収差）や歪みを補正するレンズです。交換レンズの中で使われる役割と、研削・ガラスモールド・プラスチックモールド・レプリカの4つの製法、搭載枚数の例をキヤノンとニコンの公式解説で整理しました。";
const PATH = "/guide/hikyumen-lens/";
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
    "name": "キヤノンカメラミュージアム「超精密加工への挑戦が生んだ非球面レンズ」",
    "url": "https://global.canon/ja/c-museum/special/exhibition1.html"
  },
  {
    "name": "キヤノン サイエンスラボ「レンズ」",
    "url": "https://global.canon/ja/technology/s_labo/light/003/02.html"
  },
  {
    "name": "ニコン「ニッコールレンズテクノロジー」",
    "url": "https://nij.nikon.com/products/nikkor/about/technology.html"
  },
  {
    "name": "ニコン NIKKOR Z MC 105mm f/2.8 VR S 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_mc_105mm_f28_vr_s/spec.html"
  },
  {
    "name": "ニコン NIKKOR Z MC 50mm f/2.8 仕様",
    "url": "https://nij.nikon.com/products/lineup/nikkor/zmount/nikkor_z_mc_50mm_f28/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "球面レンズと非球面レンズの違い",
    "lead": "キヤノンカメラミュージアムとニコンの技術解説から整理しました。",
    "head": [
      "項目",
      "球面レンズ",
      "非球面レンズ"
    ],
    "rows": [
      [
        "面の形",
        "球の一部を切り取った形",
        "中心から周辺へ曲率が変わる曲面"
      ],
      [
        "光の集まる位置",
        "周辺を通る光が、中心を通る光より手前に集まる",
        "全体の光の焦点位置がそろう"
      ],
      [
        "像への影響",
        "点がぼやけて写る（球面収差）",
        "球面収差を抑えられる"
      ],
      [
        "広角レンズの歪み",
        "樽型の歪みが出やすい",
        "前側に配置すると樽型の歪みを補正しやすい"
      ],
      [
        "製造",
        "一般的なレンズの形",
        "1万分の1mm単位で曲面を管理する必要がある"
      ]
    ],
    "note": "※ 1枚の非球面レンズですべての収差を補正できるわけではありません。複数のレンズと組み合わせ、配置によって補正する収差を変えます（キヤノン）。"
  },
  {
    "h2": "非球面レンズの4つの製法",
    "lead": "キヤノンが公開している製法です。ニコンは、樹脂を使う方式を複合型非球面レンズと呼んでいます。",
    "head": [
      "製法",
      "作り方",
      "特徴"
    ],
    "rows": [
      [
        "研削非球面",
        "ガラスを1枚ずつ削り、測定と研磨を繰り返す",
        "高精度で大口径に対応。プロ向けのレンズに採用"
      ],
      [
        "ガラスモールド（GMo）",
        "高温で軟らかくしたガラスを金型でプレスする",
        "傷や熱に強く、量産にも適する"
      ],
      [
        "プラスチックモールド（PMo）",
        "金型に樹脂を充填して成形する",
        "量産性に優れ、低価格のレンズの画質向上に使われる"
      ],
      [
        "レプリカ",
        "球面ガラスの表面に紫外線硬化樹脂で非球面の層を作る",
        "RFレンズではEFレンズのものより面精度が向上"
      ]
    ]
  },
  {
    "h2": "非球面レンズを搭載した交換レンズの例",
    "lead": "搭載枚数は、キヤノンが2023年9月現在の一覧、ニコンが各製品の仕様表の記載です。",
    "head": [
      "レンズ",
      "非球面レンズの枚数",
      "発売年・備考"
    ],
    "rows": [
      [
        "キヤノン RF28-70mm F2 L USM",
        "4枚",
        "2018年"
      ],
      [
        "キヤノン RF50mm F1.2 L USM",
        "3枚",
        "2018年"
      ],
      [
        "キヤノン RF28mm F2.8 STM",
        "3枚",
        "2023年。プラスチックモールドの例として紹介"
      ],
      [
        "キヤノン RF50mm F1.8 STM",
        "1枚",
        "2020年"
      ],
      [
        "ニコン NIKKOR Z MC 105mm f/2.8 VR S",
        "1枚",
        "全体は11群16枚"
      ],
      [
        "ニコン NIKKOR Z MC 50mm f/2.8",
        "1枚",
        "全体は7群10枚"
      ]
    ]
  },
  {
    "h2": "カメラ用の非球面レンズの歩み",
    "lead": "両社の技術解説に記載されている年表です。",
    "head": [
      "年",
      "できごと"
    ],
    "rows": [
      [
        "1968年",
        "ニコンが OP Fisheye-Nikkor 10mm F5.6 を発売。35mm一眼レフ用交換レンズで世界初の採用としている"
      ],
      [
        "1971年",
        "キヤノンが大口径の非球面レンズを搭載した FD55mm F1.2AL を発売"
      ],
      [
        "1982年",
        "キヤノン スナッピィ50 を発売。プラスチックモールド非球面レンズを採用"
      ],
      [
        "1985年",
        "キヤノン New FD35-105mm F3.5-4.5 を発売。ガラスモールド非球面レンズを採用"
      ],
      [
        "1990年",
        "キヤノンがレプリカ非球面の技術を確立"
      ]
    ]
  }
];

const SUMMARY = [
  "非球面レンズは、中心から周辺に向かって曲がり方（曲率）を少しずつ変えたレンズです。球面のレンズで起きる、光の集まる位置のずれを抑えます。",
  "補正できる主な収差は、像がぼやける「球面収差」と、直線がゆがむ「歪曲収差」です。特に広角レンズの歪みの補正に効果があります（ニコン）。",
  "1枚で複数枚の球面レンズに相当する補正効果があり、交換レンズの小型化・軽量化につながります。",
  "キヤノンは、研削、ガラスモールド、プラスチックモールド、レプリカの4種類の製法を使い分けています。"
];

const STEPS = [
  {
    "t": "仕様表の「レンズ構成」を見る",
    "d": "ニコンの仕様表には「EDレンズ3枚、非球面レンズ1枚」のように種類と枚数が書かれています。"
  },
  {
    "t": "レンズ構成図を見る",
    "d": "製品ページの構成図では、非球面レンズが色分けで示されていることがあります。"
  },
  {
    "t": "外観では判断しない",
    "d": "球面との差は、肉眼で見分けられるほどの大きさではありません（キヤノン）。前玉を眺めても判別は困難です。"
  },
  {
    "t": "枚数だけで比べない",
    "d": "焦点距離や明るさによって必要な補正が違います。枚数の多さがそのまま画質の順番になるわけではありません。"
  }
];

const LINKS = [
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
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "交換レンズの買取相場",
    "d": "3社の公開価格を同じレンズで比較"
  },
  {"href": "/guide/multi-coat-lens/", "t": "マルチコートとは", "d": "反射を減らす膜の仕組みと歴史"},
  {"href": "/guide/kyumen-shuusa/", "t": "球面収差とは", "d": "光の通る高さでピントがずれる仕組み"},
  {"href": "/guide/waikyoku-shuusa/", "t": "歪曲収差とは", "d": "糸巻き型・たる型の違いと補正"}
];

const FAQS = [
  {
    "q": "非球面レンズとEDレンズの違いは何ですか？",
    "a": "補正する収差が違います。非球面レンズは主に球面収差や歪みを、EDレンズは色のにじみ（色収差）を抑えます。ニコンには、両方の効果を1枚で得るED非球面レンズもあります。"
  },
  {
    "q": "非球面レンズを使うとレンズは軽くなりますか？",
    "a": "軽くしやすくなります。複数枚の球面レンズが担う補正を1枚で行えるため、全体の枚数を減らせます（キヤノン・ニコン）。"
  },
  {
    "q": "古いレンズにも非球面レンズは使われていますか？",
    "a": "1970年前後から採用例があります。ただし、当時は製造が難しく、キヤノンは「夢のレンズ」と言われていたと紹介しています。"
  },
  {
    "q": "非球面レンズの有無は買取価格に影響しますか？",
    "a": "非球面レンズの有無だけで価格が決まるという公式の説明は確認できませんでした。査定では、レンズ名・状態・付属品を正確に伝えることが基本です。"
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

export default function GuideHikyumenLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "非球面レンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ASPHERICAL LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの非球面レンズとは？収差を補正する仕組みと4つの製法、搭載レンズの例
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          交換レンズの仕様表にある「非球面レンズ1枚」といった表記の意味を説明します。眼鏡用ではなく、カメラの交換レンズに使われる非球面レンズを扱います。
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
          <h2 className="section-title mb-2">非球面レンズが入っているか調べる手順</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。製法と搭載枚数の説明は、各社が公開している時点の内容です。個別のレンズの構成は、製品ページの仕様表でご確認ください。
        </p>
      </article>
    </>
  );
}
