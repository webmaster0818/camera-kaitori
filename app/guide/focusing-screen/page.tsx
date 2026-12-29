import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "フォーカシングスクリーンとは？スプリット・マイクロプリズム・全面マットの違いと見分け方【2026年12月17日確認】";
const DESC = "フォーカシングスクリーン（焦点板）は、一眼レフのファインダーの中で像を映す板です。フィルムと同じ距離に置かれ、ピントとボケを撮影前に確かめるために使います。全面マット、スプリット、マイクロプリズムの違いを国立科学博物館の報告書で確認しました。";
const PATH = "/guide/focusing-screen/";
const PAGE_DATE = "2026-12-17";
const MODIFIED = "2026-12-29";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.367・410〜412（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "スクリーンの種類と見え方の比較",
    "lead": "のぞいたときの見え方から、種類を見分けられるように並べました。",
    "head": [
      "種類",
      "ピントが合っていないとき",
      "ピントが合ったとき",
      "注意点"
    ],
    "rows": [
      [
        "全面マット",
        "全体がぼけて見える",
        "像の輪郭がはっきりする",
        "ピントは合わせられるが、細かな判断は目の力に頼る"
      ],
      [
        "スプリット（中央のくさび形プリズム2つ）",
        "中央の像が互いに逆の方向へずれる",
        "ずれがなくなり1つにつながる",
        "暗いレンズでは中央に陰りが出やすい"
      ],
      [
        "マイクロプリズム（細かなピラミッド状の面）",
        "ギラギラして見える",
        "すっきりした像になる",
        "スプリットの周りに輪のように置く例もある"
      ]
    ],
    "note": "※ スプリットは、くさびの角度が大きいほど精度が上がる一方、暗いレンズで陰りやすくなります。"
  },
  {
    "h2": "明るく見やすくするための改良",
    "lead": "つや消しの面は、ざらつくと暗く見え、透明に近づけるとボケがわかりにくくなります。各社がこの両立に取り組みました。",
    "head": [
      "時期・機種",
      "方法",
      "結果"
    ],
    "rows": [
      [
        "初期の一眼レフ",
        "砂などで荒らした金型で成形",
        "ざらつきが残り、暗く見えがち"
      ],
      [
        "ライカフレックス",
        "中央以外を透明にする",
        "すっきり見えるが、ボケを確認できない"
      ],
      [
        "ミノルタ XD",
        "直径約20マイクロメートルの円錐を規則的に並べる（アキュートマット）",
        "明るくボケも見やすい。被写体の縞模様と干渉する場合がある"
      ],
      [
        "キヤノン・ニコンなど",
        "不規則で滑らかな凹凸を金型に作る（レーザーマット、クリアマットなど）",
        "縞模様の干渉を解消"
      ]
    ]
  }
];

const SUMMARY = [
  "フォーカシングスクリーンは、レンズの像を映す板です。一眼レフでは、フィルムの面と同じ条件になる位置に置かれ、撮影される像を先に確認できます。報告書では「スクリーン（焦点板）」と表記されています。",
  "一般的なものは透明なプラスチックの板で、片面がつや消し（マット）になっています。実際の写真に近いボケを映すための加工です。",
  "中央の丸が上下などに分かれて見えるものはスプリット、ピントが合わないときに細かくギラついて見えるものはマイクロプリズムです。どちらもピントの合った位置をわかりやすくする部品です。",
  "スクリーンを交換できる機種もあります。30種類以上の交換用スクリーンを用意した機種もありました。"
];

const STEPS = [
  {
    "t": "明るい壁に向けてのぞく",
    "d": "レンズを付け、白い壁など明るいものを見ます。中央に丸があるか、丸の中が2つに割れて見えるかを確かめます。"
  },
  {
    "t": "ピントを前後に動かす",
    "d": "ピントリングを回し、中央の像のずれ方やギラつきを見ます。どの種類かは、ピントを外した状態のほうがわかりやすくなります。"
  },
  {
    "t": "黒い点や線の位置を調べる",
    "d": "レンズを外しても同じ場所に見える汚れは、スクリーンやファインダー側にあると考えられます。写真そのものに写る汚れとは別のものです。"
  },
  {
    "t": "スクリーンには触れない",
    "d": "表面は細かな凹凸で像を作っています。布や綿棒でこすらず、汚れがある状態のまま申告してください。"
  },
  {
    "t": "交換用の板と箱を探す",
    "d": "交換できる機種では、外したスクリーンが小さなケースに残っている場合があります。型番の文字を控え、本体と一緒に見せます。"
  }
];

const LINKS = [
  {
    "href": "/guide/pentaprism/",
    "t": "ペンタプリズムとは",
    "d": "ペンタミラー・ウエストレベルとの違い"
  },
  {
    "href": "/guide/isousa-af/",
    "t": "位相差AFとは",
    "d": "コントラストAFとの違いと歴史"
  },
  {
    "href": "/guide/quick-return-mirror/",
    "t": "クイックリターンミラーとは",
    "d": "鏡が戻る仕組みと動作の確認"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "二重像でのピント合わせ"
  },
  {
    "href": "/digital/ichigan-refu/",
    "t": "一眼レフの買取価格",
    "d": "公開されている買取実績"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラの売却",
    "d": "状態の申告方法と受付条件"
  }
];

const FAQS = [
  {
    "q": "フォーカシングスクリーンと焦点板は違うものですか？",
    "a": "同じものを指します。国立科学博物館の報告書も、スクリーンを「焦点板のこと」と説明しています。"
  },
  {
    "q": "ファインダーの中のごみは写真に写りますか？",
    "a": "スクリーンに付いたごみは、写真には写りません。フィルムやセンサーへ届く光は、撮影のときにスクリーンを通らないためです。"
  },
  {
    "q": "ミラーレスカメラにもありますか？",
    "a": "一般的なミラーレスカメラにはありません。センサーの映像を画面に表示するため、像を映す板が不要です。"
  },
  {
    "q": "コンデンサーレンズとは何が違いますか？",
    "a": "コンデンサーレンズは、スクリーンの像の周辺が暗くなることを防ぐ凸レンズです。薄いフレネルレンズで代用する機種や、両方を使う機種もあります。"
  },
  {
    "q": "スクリーンを別の種類に交換したカメラは売れますか？",
    "a": "受け付けの可否は買取店によって異なります。交換したことと、元のスクリーンの有無を申し込み時に伝えてください。"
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

export default function GuideFocusingScreenPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "フォーカシングスクリーンとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FOCUSING SCREEN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          フォーカシングスクリーンとは？スプリット・マイクロプリズム・全面マットの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          フォーカシングスクリーン（焦点板）とは、一眼レフのファインダーの中で、レンズの像を映す板です。撮影の前に、ピントとボケを確かめるために使います。種類には、全面マット、中央の像が2つに分かれるスプリット、ピントが外れるとギラついて見えるマイクロプリズムなどがあります。本ページでは、種類の見分け方と、売却前に確認したい傷みを整理しています。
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
          <h2 className="section-title mb-2">スクリーンの種類と傷みを確認する手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書（2018年3月発行）の内容にもとづきます。確認の手順は当サイトが整理したものです。スクリーンの交換の可否は、機種の説明書で確認してください。
        </p>
      </article>
    </>
  );
}
