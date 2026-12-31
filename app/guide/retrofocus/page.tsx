import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "レトロフォーカスとは？一眼レフの広角レンズに使われる逆望遠型の仕組みと歴史【2026年12月17日確認】";
const DESC = "レトロフォーカスは、前に凹レンズを置いて、レンズの後端からフィルム面までの距離（バックフォーカス）を長くした広角レンズの構成です。逆望遠とも呼ばれます。一眼レフに必要な理由、1951年の実用化、国産初とされるレンズを、国立科学博物館の報告書で確認しました。";
const PATH = "/guide/retrofocus/";
const PAGE_DATE = "2026-12-17";
const MODIFIED = "2026-12-31";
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
  dateModified: MODIFIED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.365・374〜375・380〜381・431（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "対称型の広角レンズとレトロフォーカスの違い",
    "lead": "報告書の説明を、一眼レフで使えるかどうかの観点で比べました。",
    "head": [
      "項目",
      "対称型（トポゴンタイプなど）",
      "レトロフォーカス"
    ],
    "rows": [
      [
        "レンズの並び",
        "レンズの主点を境に、ほぼ対称に配置",
        "前方に凹レンズ、後方に凸レンズ群"
      ],
      [
        "レンズ後端とフィルム面の距離",
        "短い",
        "長くとれる"
      ],
      [
        "一眼レフでの使用",
        "鏡があるため採用できない",
        "鏡の場所を空けられるため適している"
      ],
      [
        "大きさ",
        "—",
        "設計技術が発達した現在でも、レンジファインダー機の広角レンズに比べて大きくなる"
      ]
    ],
    "note": "※ レンジファインダー機では、撮影レンズとフィルム面の間に薄いフォーカルプレーンシャッターしかないため、対称型の広角レンズを使えます。"
  },
  {
    "h2": "レトロフォーカスにかかわる出来事",
    "lead": "報告書に記載された出来事を、年の順に並べました。",
    "head": [
      "年",
      "出来事"
    ],
    "rows": [
      [
        "1930年代",
        "レトロフォーカスの光学系が発明される"
      ],
      [
        "1951年",
        "アンジェニュー社（フランス）が、エキザクタマウント用の28mm F3.5として実用化"
      ],
      [
        "1957年11月",
        "東京光学がトプコン R を発売。同時発表の交換レンズ8本のうち35mm F2.8は、国産ではおそらく初めてのレトロフォーカスの採用とされる"
      ],
      [
        "1959年",
        "ニコン F が、レトロフォーカスを採用しない魚眼レンズや超広角レンズのために、鏡を上げたままにするミラーアップ機構を搭載"
      ],
      [
        "1963年",
        "トプコン RE スーパー。報告書の資料一覧で、レトロフォーカスの広角レンズを製品化するなどのシステム性が評価されている"
      ]
    ]
  }
];

const SUMMARY = [
  "レトロフォーカスは「焦点を後ろにずらす」という意味の名前で、逆望遠とも呼ばれる光学系です。1930年代に発明されました。",
  "前方に凹レンズを置いて光を広げることで、後ろの凸レンズ群を前に移すことができ、レンズの後端からフィルム面までの距離（バックフォーカス）を長くとれます。",
  "一眼レフはレンズとフィルムの間に鏡があるため、レンズの後端をフィルム面に近づけられません。レトロフォーカスは、広角レンズでもこの鏡の場所を空けられる構成です。",
  "1951年にフランスのアンジェニュー社が、エキザクタマウント用の28mm F3.5で実用化しました。国産では、1957年発売のトプコン R 用の35mm F2.8が、おそらく初めての採用と報告書に記載されています。"
];

const STEPS = [
  {
    "t": "マウントと焦点距離を控える",
    "d": "銘板の焦点距離・F値・名称を書き写し、どのカメラ用のマウントかを確かめます。古いレンズでは、エキザクタマウントのように、カメラ側のマウントの確認が必要なものもあります。"
  },
  {
    "t": "ミラーアップが必要なレンズかを確かめる",
    "d": "後ろが長く突き出した超広角レンズの中には、カメラの鏡を上げてから付けるものがあります。付属の説明書が残っていれば一緒に用意します。"
  },
  {
    "t": "前玉の傷・くもりを記録する",
    "d": "広角レンズは前玉が大きく張り出したものがあります。傷やくもりの位置がわかる写真を撮っておきます。"
  },
  {
    "t": "受付条件を確かめる",
    "d": "古いマウントのレンズやレンズ単体の受け付けは、買取店によって異なります。各社の公式サイトで確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/quick-return-mirror/",
    "t": "クイックリターンミラーとは",
    "d": "鏡が戻る仕組みと動作の確認"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "焦点距離と画角",
    "d": "数字の読み方と画面サイズ"
  },
  {
    "href": "/guide/mount-adapter/",
    "t": "マウントアダプターとは",
    "d": "レンズを別のカメラに付ける部品"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせ"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "マウント・明るさ・状態の見方"
  },
  {
    "href": "/old-lens/",
    "t": "オールドレンズの買取",
    "d": "レンズ単体・カビありの受付条件"
  }
];

const FAQS = [
  {
    "q": "レトロフォーカスと逆望遠は同じものですか？",
    "a": "同じものを指します。報告書は、レトロフォーカスを「焦点を後ろにずらす」という意味で、逆望遠とも呼ばれると説明しています。"
  },
  {
    "q": "なぜ一眼レフの広角レンズに使われるのですか？",
    "a": "一眼レフはレンズとフィルムの間に鏡があり、レンズの後端をフィルム面に近づけられないためです。レトロフォーカスはバックフォーカスを長くとれるため、鏡の場所を空けられます。"
  },
  {
    "q": "レンジファインダー用の広角レンズとは何が違いますか？",
    "a": "レンジファインダー機では、レンズの後端をフィルム面に近づけられるため、ほぼ対称に配置した広角レンズを使えます。報告書は、レトロフォーカスはレンジファインダー機用に比べて大きくなると説明しています。"
  },
  {
    "q": "最初に実用化したのはどこですか？",
    "a": "報告書によると、1951年にフランスのアンジェニュー社がエキザクタマウント用の28mm F3.5として実用化しました。"
  },
  {
    "q": "ミラーアップとはどう関係しますか？",
    "a": "ニコン F では、レトロフォーカスを採用しない魚眼レンズや超広角レンズはレンズの後端がフィルム面に近づくため、鏡を先に上げておくミラーアップ機構が設けられました。"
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

export default function GuideRetrofocusPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "レトロフォーカスとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">RETROFOCUS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          レトロフォーカスとは？一眼レフの広角レンズに使われる逆望遠型の仕組みと歴史
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          レトロフォーカスとは、前方に凹レンズを置き、レンズの後端からフィルム面までの距離（バックフォーカス）を長くとれるようにした光学系です。「焦点を後ろにずらす」という意味の名前で、逆望遠とも呼ばれます。鏡の場所を空けられるため、一眼レフの広角レンズに適しています。本ページでは、対称型の広角レンズとの違いと、古い広角レンズを売る前の確認点を整理しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">国立科学博物館の報告書からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">古い広角レンズを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。個別のレンズの構成は、各メーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
