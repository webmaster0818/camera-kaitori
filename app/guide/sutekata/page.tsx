import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの捨て方｜小型家電リサイクルの回収ボックス・宅配回収と、捨てる前のデータ消去・電池の外し方【2026年12月確認】";
const DESC =
  "デジタルカメラとフィルムカメラは、小型家電リサイクル法の対象品目です。新宿区と名古屋市の回収ボックスの条件、国の認定事業者リネットジャパンの宅配回収の料金、充電式電池の出し方、データの消し方を公式ページで確認して整理しました。捨てる前に売れるかどうかを確かめる方法もご説明します。";
const PATH = "/guide/sutekata/";
const PUBLISHED = "2026-12-13";
const PAGE_DATE = "2026-12-28";
const CHECKED = "新宿区・名古屋市・JBRCは2026年12月28日、そのほかは2026年12月13日";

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
  datePublished: PUBLISHED,
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [{"name": "e-Gov法令検索 使用済小型電子機器等の再資源化の促進に関する法律施行令", "url": "https://laws.e-gov.go.jp/law/425CO0000000045"}, {"name": "環境省 小型家電リサイクル関連", "url": "https://www.env.go.jp/recycle/recycling/raremetals/index.html"}, {"name": "新宿区 使用済小型電子機器等の出し方", "url": "https://www.city.shinjuku.lg.jp/seikatsu/file09_01_00004.html"}, {"name": "新宿区 小型充電式電池の排出方法について", "url": "https://www.city.shinjuku.lg.jp/kankyo/seiso01_002052.html"}, {"name": "名古屋市 小型家電・充電式家電のリサイクル", "url": "https://www.city.nagoya.jp/kurashi/gomi/1012183/1035058/1012213.html"}, {"name": "JBRC 不要電池の出し方（回収対象／対象外説明）", "url": "https://www.jbrc.com/general/recycle_flow/"}, {"name": "リネットジャパン 回収の流れ・料金", "url": "https://www.renet.jp/flow/"}, {"name": "リネットジャパン 回収品目一覧", "url": "https://www.renet.jp/item/list/"}, {"name": "ソニー ヘルプガイド カメラやカードを貸借/譲渡/廃棄する", "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/221h_precautions_camera_transfer.html"}, {"name": "カメラのキタムラ 買取サービス案内", "url": "https://www.kitamura.jp/used/"}, {"name": "フジヤカメラ 買取・下取り", "url": "https://www.fujiya-camera.co.jp/shop/kaitori/pc/0c-kaitor/"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "カメラの手放し方の比較",
    "lead": "費用と条件が異なる4つの方法です。",
    "head": [
      "方法",
      "費用",
      "向いている場合",
      "注意点"
    ],
    "rows": [
      [
        "自治体の回収ボックス・窓口",
        "新宿区・名古屋市の回収ページに料金の記載なし",
        "壊れていて値段が付かない、少量を出す",
        "電池を外す。出した機器は戻らない"
      ],
      [
        "認定事業者の宅配回収",
        "1箱1,848円（リネットジャパン・パソコンを含まない場合）",
        "回収場所が遠い、機材の量が多い",
        "3辺の合計140cm・20kgを超えるものは出せない"
      ],
      [
        "買取店に売る",
        "査定料や送料は店により異なる",
        "動作する、人気の機種、古いフィルムカメラ",
        "故障品の受付は店により異なる"
      ],
      [
        "下取りに出す",
        "—",
        "買い替えの予定がある",
        "メーカーの下取りは完全動作品が条件"
      ]
    ]
  },
  {
    "h2": "自治体の回収の例：新宿区と名古屋市",
    "lead": "お住まいの自治体の出し方は、自治体の公式サイトでご確認ください。ここでは2つの自治体の例を並べます。",
    "head": [
      "項目",
      "新宿区",
      "名古屋市"
    ],
    "rows": [
      [
        "カメラの扱い",
        "デジタルカメラ、ポータブルビデオカメラを回収",
        "デジタルカメラ、ビデオカメラを回収"
      ],
      [
        "大きさの条件",
        "回収品目に限る（品目外は「金属・陶器・ガラスごみ」または「粗大ごみ」）",
        "縦15cm以下・横40cm以下・奥行25cm以下"
      ],
      [
        "出す場所",
        "区役所本庁舎、特別出張所などの回収ボックス、リサイクル活動センターなどの窓口",
        "総合スーパー・区役所・環境事業所などの回収ボックス。ボックスのない一部の環境事業所は窓口で引き取り"
      ],
      [
        "電池",
        "外せる電池・バッテリーはあらかじめ外す。内蔵の充電式電池を取り外せない小型家電は「金属・陶器・ガラスごみ」に出す",
        "電池類は回収ボックスに入れられない（電池類として別に収集）"
      ],
      [
        "データ",
        "出す人の責任で消去。係員による操作や確認は行わない",
        "個人情報を含むものは、あらかじめデータを削除する"
      ],
      [
        "事業で使ったもの",
        "回収の対象外",
        "—"
      ]
    ],
    "note": "※「—」は、確認したページから該当する条件を書き写していない項目です。"
  },
  {
    "h2": "カメラの電池の捨て方",
    "lead": "リチウムイオン電池などの充電式電池は、ごみに混ざると火災の原因になります。電池の種類によって出し方が変わります。",
    "head": [
      "電池",
      "出し方"
    ],
    "rows": [
      [
        "充電式電池（リチウムイオン・ニッケル水素・ニカド）",
        "JBRCの協力店・協力自治体へ持ち込む。端子は絶縁テープ（透明なビニールテープを推奨。セロテープは不可）でおおう。JBRC会員企業製で、種類が明確、破損・水濡れ・膨張のないものが対象"
      ],
      [
        "膨らんだ・変形した充電式電池",
        "JBRCの回収対象外。新宿区では清掃事務所・清掃センターへ持ち込む"
      ],
      [
        "乾電池、リチウム一次電池（CR・BR）、ボタン電池",
        "JBRCの回収対象外。自治体の区分に従って出す"
      ]
    ],
    "note": "※ 新宿区は令和7年4月から、資源の日に小型充電式電池を集積所で回収しています。"
  }
];

const SUMMARY = [
  "小型家電リサイクル法の施行令は、対象となる品目に「デジタルカメラ、ビデオカメラ」などの映像用機械器具と「フィルムカメラ」を挙げています。新宿区と名古屋市では、デジタルカメラを回収ボックスで受け付けています。出し方は自治体ごとに異なります。",
  "新宿区は区役所や特別出張所などの回収ボックスで、名古屋市は縦15cm・横40cm・奥行25cm以下のものを回収ボックスで受け付けています。どちらも、外せる電池はカメラと分けて出します。",
  "宅配で出す場合、国の認定を受けたリネットジャパンの回収料金は、パソコンを含まない箱で1箱1,848円（税込）です。パソコン本体を含む回収は1回につき1箱が無料になります。",
  "回収に出した機器は返却されません。動作するカメラや古いカメラは、出す前に買取価格を確認する方法もあります。"
];

const STEPS = [
  {
    "t": "フィルムとメモリーカードを取り出す",
    "d": "撮影済みのフィルムは現像に出し、メモリーカードは写真を移してから抜きます。回収に出した機器は返却されません。"
  },
  {
    "t": "カメラの設定と情報を初期化する",
    "d": "カメラによっては、無線の接続先やクラウドサービスの情報が本体に残ります。ソニーは、譲渡や廃棄の前に設定の初期化と、クラウドとの連携の解除を行うよう案内しています。"
  },
  {
    "t": "電池を外して分ける",
    "d": "本体とバッテリーを分け、充電式電池の端子を絶縁テープでおおいます。"
  },
  {
    "t": "売れるかどうかを確かめる",
    "d": "型番で買取価格を調べ、複数の店に問い合わせます。壊れている場合は、故障品の受付を明記している店を選びます。"
  },
  {
    "t": "自治体の品目表で出し方を確認する",
    "d": "「小型家電」「使用済小型電子機器」の項目を確認します。三脚やカメラバッグのように電気を使わない用品は、別の区分になることがあります。"
  }
];

const LINKS = [
  {
    "href": "/broken/",
    "t": "壊れたカメラ・ジャンクを売る",
    "d": "故障品の受付を明記する買取サービス"
  },
  {
    "href": "/situation/ihin/",
    "t": "遺品・実家整理で出てきたカメラを売るには",
    "d": "捨てる前の確認点"
  },
  {
    "href": "/guide/battery/",
    "t": "カメラのバッテリー買取",
    "d": "電池だけの実績と膨張品の扱い"
  },
  {
    "href": "/digital/compact/",
    "t": "古いコンデジの売却前の確認手順",
    "d": "型番・付属品・データ・電池"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッターの耐久回数"
  }
];

const FAQS = [
  {
    "q": "デジカメは何ごみですか？",
    "a": "小型家電リサイクルの対象で、自治体の回収ボックスや窓口に出せる場合があります。新宿区では、回収品目に含まれない機器は「金属・陶器・ガラスごみ」または「粗大ごみ」になります。区分は自治体ごとに異なるため、お住まいの自治体の品目表を確認してください。"
  },
  {
    "q": "フィルムカメラも小型家電として出せますか？",
    "a": "フィルムカメラは、小型家電リサイクル法の施行令で対象品目に定められています。回収する品目は自治体が決めるため、回収ボックスの対象に含まれているかどうかを確認してください。宅配回収のリネットジャパンは、品目一覧にフィルムカメラ・一眼レフカメラ・二眼レフカメラを載せています。"
  },
  {
    "q": "バッテリーを付けたまま捨ててもよいですか？",
    "a": "外せるバッテリーは外して、充電式電池の回収に出します。新宿区は、内蔵の充電式電池を取り外せない小型家電を「金属・陶器・ガラスごみ」に出すよう案内しています。名古屋市は、充電式電池が不燃ごみや粗大ごみに混ざると、収集時や処理時の火災の原因になると案内しています。"
  },
  {
    "q": "電源が入らず、データを消せないカメラはどうすればよいですか？",
    "a": "メモリーカードを抜けば、カードに保存した写真は本体に残りません。本体に内蔵メモリーがある機種は、写真が残っている可能性があります。消去できない場合の扱いは、回収先またはメーカーに問い合わせてください。"
  },
  {
    "q": "壊れたカメラでも売れますか？",
    "a": "故障品を受け付ける店はあります。カメラのキタムラは、動かないカメラについても状態を確認して査定すると案内しています。一方、フジヤカメラは故障している品を買取の対象外としています（2026年12月13日確認）。"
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

export default function GuideSutekataPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの捨て方", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DISPOSAL</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの捨て方｜小型家電リサイクルの回収ボックス・宅配回収と、捨てる前のデータ消去・電池の外し方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          デジタルカメラもフィルムカメラも、使用済小型電子機器として再資源化の対象に定められています。自治体の回収、宅配回収、売却の3つの手放し方と、出す前に必要な作業をご説明します。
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
          <h2 className="section-title mb-2">カメラを捨てる前の手順</h2>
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
          ※ 本ページの回収条件と料金は{CHECKED}に確認した各公式ページの内容を整理したものです。回収の品目・場所・料金は変わることがあります。出す前に、お住まいの自治体と各事業者の公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
