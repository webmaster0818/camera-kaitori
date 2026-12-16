import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "蛇腹カメラとは？スプリングカメラとの違い・代表機種の年代と、開くときの注意【2026年12月17日確認】";
const DESC = "蛇腹カメラは、レンズと本体を伸び縮みする蛇腹でつなぎ、使わないときに薄く畳めるカメラです。フォールディングカメラとスプリングカメラの違い、1890年から1940年までの代表機種、蛇腹を傷めない開き方を国立科学博物館の報告書と特許公報で確認しました。";
const PATH = "/guide/jabara-camera/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.326〜331（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "実公昭61-39402 蛇腹折り畳み式カメラに関する実用新案公報（Google Patents）",
    "url": "https://patents.google.com/patent/JPS6139402Y2/ja"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "蛇腹を使うカメラの種類",
    "lead": "呼び方の境目は文献によって異なります。報告書の定義をもとに、外から見分ける点を加えました。",
    "head": [
      "種類",
      "開き方",
      "見分ける点"
    ],
    "rows": [
      [
        "フォールディングカメラ",
        "畳んだ状態から引き出す、または組み立てる",
        "蛇腹で畳めるカメラ全体を含む広い呼び名"
      ],
      [
        "スプリングカメラ",
        "ボタンなどの操作で、ばねの力により開く",
        "前ぶたが開くとレンズが撮影位置に出る"
      ],
      [
        "大判カメラ（ビューカメラなど）",
        "台の上で前後の板を動かす",
        "背面のすりガラスを見てピントを合わせる"
      ]
    ]
  },
  {
    "h2": "代表的な蛇腹カメラと年代",
    "lead": "報告書に発売年が記載されている機種を、年の順に並べました。",
    "head": [
      "発売年",
      "機種",
      "特徴"
    ],
    "rows": [
      [
        "1890年",
        "No.5 フォールディング・コダック",
        "箱型より持ち運びやすい初期の折り畳み式"
      ],
      [
        "1897年",
        "フォールディング・ポケット・コダック",
        "蛇腹を使った折り畳みで小型化"
      ],
      [
        "1912年",
        "ベストポケット・コダック",
        "画面は4×6.5cm。チョッキのポケットに入る大きさ"
      ],
      [
        "1925年",
        "パーレット（小西本店）",
        "日本版といえる機種。20数年売られた"
      ],
      [
        "1929年",
        "イコンタ（ツァイス・イコン）",
        "スプリングカメラの元祖"
      ],
      [
        "1935年",
        "セミミノルタI型",
        "国産で最初のセミ判カメラ"
      ],
      [
        "1940年",
        "マミヤシックス",
        "フィルム側を前後に動かしてピントを合わせる"
      ]
    ]
  },
  {
    "h2": "蛇腹の素材と、開くときに起こること",
    "lead": "折り畳み式カメラの実用新案（実公昭61-39402。1983年出願）に記載された内容です。",
    "head": [
      "項目",
      "記載内容"
    ],
    "rows": [
      [
        "金属の細い線を入れた蛇腹",
        "繰り返しの伸縮に強い。一方で厚くなり、伸び縮みしにくい"
      ],
      [
        "薄い布に樹脂を塗った蛇腹",
        "薄く畳めて伸び縮みしやすい。空気の影響を受けやすい"
      ],
      [
        "速く開いたとき",
        "内部の気圧が下がって蛇腹がへこむ。速すぎると裂ける場合もある"
      ],
      [
        "速く畳んだとき",
        "内部の気圧が上がり、折り目どおりに畳まれない場合がある"
      ]
    ]
  }
];

const SUMMARY = [
  "蛇腹カメラは、蛇腹を縮めて小さく畳めるカメラの総称として使われています。国立科学博物館の報告書は、蛇腹などを使って使用時より容積を小さくできるものを「フォールディングカメラ」と呼んでいます。",
  "そのうち、ばねの力を使い、ワンタッチで撮影できる状態まで開くものが「スプリングカメラ」です。この呼び名は日本特有で、海外では通用しません。",
  "スプリングカメラの元祖とされる機種は、1929年発売の「イコンタ」です。日本では6×6判と、4.5×6cmのセミ判が主流になりました。",
  "蛇腹は、急に開くとへこんだり裂けたりするおそれがあります。ゆっくり開くことが大切です。"
];

const STEPS = [
  {
    "t": "ふたを手で受けながら開く",
    "d": "開くボタンを押す前に、前ぶたへ手を添えます。一気に開かないように、ゆっくり動かします。固いときは無理に開けないでください。"
  },
  {
    "t": "レンズが固定されたか見る",
    "d": "レンズの板が本体と平行に止まっているかを見ます。ぐらつきや傾きがあれば、写真に撮って伝えます。"
  },
  {
    "t": "蛇腹の角を調べる",
    "d": "フィルムが入っていないことを確かめてから、暗い部屋で内側に小さな明かりを当てます。角や折り目から光が見えれば、穴が開いている可能性があります。"
  },
  {
    "t": "補修の跡を記録する",
    "d": "テープや塗料で穴をふさいだ跡があれば、場所を控えます。売る前に自分で塗ったり貼ったりする必要はありません。"
  },
  {
    "t": "蛇腹を整えてから畳む",
    "d": "折り目が外へふくらんでいないかを見て、ゆっくり畳みます。ピントを遠くに合わせないと畳めない機種もあります。"
  }
];

const LINKS = [
  {
    "href": "/guide/lens-shutter/",
    "t": "レンズシャッターとは",
    "d": "置く位置・長所・搭載カメラ"
  },
  {
    "href": "/guide/oogata-camera/",
    "t": "大判カメラとは",
    "d": "4×5・8×10の画面サイズ"
  },
  {
    "href": "/guide/chuuban-camera/",
    "t": "中判カメラとは",
    "d": "645・67などの画面サイズ"
  },
  {
    "href": "/guide/camera-shurui/",
    "t": "カメラの種類一覧",
    "d": "8種の違いと見分け方"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/guide/kachi-mikata/",
    "t": "フィルムカメラ・オールドレンズの価値の見分け方",
    "d": "売る前に確認する7つのポイント"
  }
];

const FAQS = [
  {
    "q": "蛇腹カメラとスプリングカメラは同じですか？",
    "a": "同じではありません。スプリングカメラは、蛇腹で畳めるカメラのうち、ばねの力で開くものを指します。"
  },
  {
    "q": "なぜスプリングカメラは多くの会社が作ったのですか？",
    "a": "レンズとフィルムの部分が蛇腹だけでつながり、作りやすかったためです。シャッターを専門の会社から買えたことも、参入を後押ししました。"
  },
  {
    "q": "どのようなフィルムを使いますか？",
    "a": "機種によって異なります。ベストポケット・コダックは127というタイプを使いました。裏蓋の内側や説明書の表示を確認してください。"
  },
  {
    "q": "蛇腹に穴があるカメラは売れますか？",
    "a": "受け付けの可否は買取店によって異なります。穴の位置と、ふたやシャッターが動くかどうかを先に伝えてください。"
  },
  {
    "q": "赤い小窓は何のためにありますか？",
    "a": "フィルムの裏紙の印を見て、次の撮影位置まで巻くための窓です。当時のフィルムが赤い光を感じにくい性質を利用しています。"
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

export default function GuideJabaraCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "蛇腹カメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FOLDING CAMERA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          蛇腹カメラとは？スプリングカメラとの違いと代表機種の年代、開くときの注意
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          ふたを開けるとレンズが前に出てくる古いカメラの種類と、年代の手がかりを説明します。長く使っていない蛇腹は傷みやすいため、売る前に開くときの注意も掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">報告書と特許の文書からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">蛇腹カメラを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）と実用新案公報の内容にもとづきます。確認の手順は当サイトが整理したものです。開き方は機種ごとに異なるため、説明書がある場合はその手順に従ってください。
        </p>
      </article>
    </>
  );
}
