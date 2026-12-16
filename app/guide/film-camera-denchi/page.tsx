import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "フィルムカメラの電池の種類｜LR44・SR44・CRの違いと、製造中止の水銀電池（MR）の見分け方・捨て方【2026年12月16日確認】";
const DESC = "フィルムカメラの電池は、記号の頭2文字で種類を見分けられます。LRはアルカリ、SRは酸化銀、CRはリチウム、MR・NRは1995年に製造が中止された水銀電池です。電圧の違い、電池がいらない機種、回収に出す方法を環境省と国立科学博物館の資料で確認しました。";
const PATH = "/guide/film-camera-denchi/";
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
    "name": "環境省「家庭から排出される水銀使用廃製品の分別回収ガイドライン」（PDF・平成27年12月1日）",
    "url": "https://www.env.go.jp/content/900537050.pdf"
  },
  {
    "name": "環境省 水俣条約の国内対策",
    "url": "https://www.env.go.jp/chemi/tmms/kokunaitaisaku.html"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.9「一次電池技術発展の系統化調査」p.199〜208・219（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=5025&f=abm00010729.pdf&n=036.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.391〜392・397・402（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.10「デジタル・スチルカメラの技術発展の系統化調査」p.77（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011038.pdf&n=039.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "記号でわかる電池の種類",
    "lead": "平らな面（プラス極）の刻印を確認してください。",
    "head": [
      "記号",
      "種類",
      "電圧の系統",
      "特徴"
    ],
    "rows": [
      [
        "LR",
        "アルカリボタン電池",
        "1.5V系",
        "酸化銀電池より安価。LR44は直径11.6mm・高さ5.4mm"
      ],
      [
        "SR",
        "酸化銀電池",
        "1.5V系",
        "約1.55Vで電圧が安定し、保存中の劣化が少ない"
      ],
      [
        "CR",
        "二酸化マンガンリチウム電池",
        "3V",
        "低温に強く、大きな電流を流せる"
      ],
      [
        "BR",
        "フッ化黒鉛リチウム電池",
        "3V",
        "自己放電が極めて少ない"
      ],
      [
        "PR",
        "空気亜鉛電池",
        "1.5V系",
        "主に補聴器用。空気孔があり長期間の使用に向かない"
      ],
      [
        "MR・NR",
        "水銀電池",
        "—",
        "製造中止。平坦な電圧と大きな容量が特長だった"
      ]
    ],
    "note": "※ 水銀電池の電圧は、今回確認した資料に数値の記載がないため「—」としています。"
  },
  {
    "h2": "露出計・シャッターの方式と電池の要否",
    "lead": "国立科学博物館の報告書に方式が載っている機種を例に、電池の役割を整理しました。",
    "head": [
      "方式",
      "電池",
      "報告書の機種例"
    ],
    "rows": [
      [
        "セレン式の露出計",
        "不要",
        "コニカ F、キヤノン RM"
      ],
      [
        "CdS式の露出計",
        "必要",
        "ミノルタ SR-7（1962年発売）"
      ],
      [
        "電子シャッター・自動露出",
        "必要",
        "ペンタックス ES"
      ],
      [
        "モーターによる自動巻き上げ",
        "必要",
        "コニカ FS-1（単三電池4本）"
      ]
    ],
    "note": "※ 露出計に電池を使う機種でも、シャッター自体は電池なしで切れる場合があります。機種の説明書で確認してください。"
  },
  {
    "h2": "使い終わった電池の出し方",
    "lead": "環境省のガイドラインにある、電池工業会（BAJ）の自主回収の対象を整理しました。",
    "head": [
      "電池",
      "BAJの自主回収",
      "出し方"
    ],
    "rows": [
      [
        "LR・SR・PR",
        "対象",
        "電器店・時計店・カメラ店などの回収缶へ"
      ],
      [
        "MR・NR（水銀電池）",
        "対象外",
        "お住まいの市区町村の案内に従う"
      ],
      [
        "CR・BR（リチウム）",
        "対象外",
        "お住まいの市区町村の案内に従う"
      ],
      [
        "単三などの乾電池",
        "—",
        "お住まいの市区町村の案内に従う"
      ]
    ],
    "note": "※ ガイドラインは平成27年12月のものです。回収協力店と市区町村の分別は、出す前に最新の案内で確認してください。"
  }
];

const SUMMARY = [
  "使う電池は機種ごとに決まっています。電池室のふたの裏、底面の刻印、使用説明書のいずれかに、型番が書かれていることが多くあります。",
  "電池の記号は、頭の文字が種類を表します。LR はアルカリボタン電池、SR は酸化銀電池、CR・BR はリチウム電池、PR は空気亜鉛電池です。",
  "MR・NR と書かれた電池は水銀電池です。カメラの露出計などに使われていましたが、環境省の資料では1995年に製造が中止されたとされています。",
  "電池を使わないカメラもあります。セレン式の露出計は光で電気を起こすため、電池が要りません。"
];

const STEPS = [
  {
    "t": "入っている電池を取り出す",
    "d": "長く使っていないカメラでは、電池の液が漏れて端子が傷んでいることがあります。白や青緑の粉が付いている場合は、素手で触れずに状態を写真に残します。"
  },
  {
    "t": "刻印と説明書で型番を決める",
    "d": "古い電池の刻印だけで判断せず、電池室の表示や説明書と照らし合わせます。前の持ち主が別の電池を入れている場合があるためです。"
  },
  {
    "t": "プラスとマイナスを確かめて入れる",
    "d": "ボタン電池は、平らな面がプラス極、湾曲した面がマイナス極です。向きを間違えると動作しません。"
  },
  {
    "t": "露出計の針や表示を見る",
    "d": "明るい方と暗い方へ向けて、針や表示が変わるかを確認します。動いた項目と動かない項目を書き分けておくと、査定のときに伝えやすくなります。"
  }
];

const LINKS = [
  {
    "href": "/guide/roshutsukei/",
    "t": "露出計とは",
    "d": "入射光式と反射光式の違い"
  },
  {
    "href": "/guide/film-camera-shuuri/",
    "t": "フィルムカメラの修理",
    "d": "メーカー修理の受付状況"
  },
  {
    "href": "/guide/battery/",
    "t": "カメラのバッテリー買取",
    "d": "充電式電池の実績と膨張品の扱い"
  },
  {
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/guide/focal-plane-shutter/",
    "t": "フォーカルプレーンシャッターとは",
    "d": "布幕と金属羽根の違い"
  },
  {
    "href": "/guide/sutekata/",
    "t": "カメラの捨て方",
    "d": "回収ボックスと電池の外し方"
  }
];

const FAQS = [
  {
    "q": "LR44 の代わりに SR44 を使えますか？",
    "a": "どちらも1.5V系ですが、電圧の安定性が異なります。SR は約1.55Vで安定しているため、露出計のように電圧の変化が影響する機器では SR を指定している機種があります。説明書に両方の記載があるかを確認してください。"
  },
  {
    "q": "水銀電池（MR）を使うカメラには何を入れればよいですか？",
    "a": "水銀電池と同じ特性の電池は、製造が中止されています。別の電池では露出計の示す値がずれる場合があるため、機種名を伝えて修理店や専門店に相談してください。"
  },
  {
    "q": "ボタン電池を捨てるときに注意することは？",
    "a": "両極をセロハンテープなどで覆い、絶縁してください。環境省のガイドラインは、他の電池や金属に触れるとショートし、発熱・破裂・発火するおそれがあると説明しています。"
  },
  {
    "q": "電池を入れたまま保管してもよいですか？",
    "a": "長く使わないときは外しておくことをおすすめします。アルカリ系のボタン電池では、電解液がはい出す漏液が共通の課題とされており、端子の傷みにつながります。"
  },
  {
    "q": "電池が手に入らないカメラでも売却できますか？",
    "a": "受付の可否は買取サービスによって異なります。電池がなく動作を確認していないことを伝えたうえで、未確認品や故障品の扱いを尋ねてください。"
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

export default function GuideFilmCameraDenchiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "フィルムカメラの電池", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FILM CAMERA BATTERY</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          フィルムカメラの電池の種類｜LR・SR・CRの違いと、水銀電池（MR）の見分け方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          古いフィルムカメラから出てきた電池の種類と、動作確認の前に調べることを整理しました。製造が中止された水銀電池は回収の方法が異なるため、見分け方と出し方も掲載しています。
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
          <h2 className="section-title mb-2">電池を交換して動作を確かめる手順</h2>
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
          ※ {CHECKED}に確認した内容です。環境省と国立科学博物館の資料の内容にもとづきます。使用する電池は機種ごとに異なるため、必ず説明書または本体の表示で確認してください。
        </p>
      </article>
    </>
  );
}
