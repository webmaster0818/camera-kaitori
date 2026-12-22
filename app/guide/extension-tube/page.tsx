import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "エクステンションチューブ（接写リング・中間リング）とは？厚さ別の倍率の計算とテレコンバーターとの違い【2026年12月22日確認】";
const DESC = "エクステンションチューブは、カメラとレンズの間に入れて近くの物を大きく写す付属品で、一般に接写リング・中間リングとも呼ばれます。倍率は「厚さ÷焦点距離」が目安で、50mmレンズに20mmなら0.40倍です。焦点距離別の計算表、ピントの合う範囲、売る前の確認点を特許公報などをもとに整理しました。";
const PATH = "/guide/extension-tube/";
const PAGE_DATE = "2026-12-22";
const CHECKED = "2026年12月22日";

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
    "name": "米国特許第4,003,068号「Extension tube for use in close-up photography」（キヤノン）従来技術の説明（Google Patents・英語）",
    "url": "https://patents.google.com/patent/US4003068A/en"
  },
  {
    "name": "特許第4226291号「二次元コード読取装置」（キーエンス）段落0065・0091〜0092・0099〜0106（Google Patents）",
    "url": "https://patents.google.com/patent/JP4226291B2/ja"
  },
  {
    "name": "特公平6-23821「バヨネットマウント装置とこの装置を用いる光学機器」（ミノルタ）実施例の説明（Google Patents）",
    "url": "https://patents.google.com/patent/JPH0623821B2/ja"
  },
  {
    "name": "特許第2769524号「交換レンズ及びカメラシステム」（ニコン）段落0002〜0003（Google Patents）",
    "url": "https://patents.google.com/patent/JP2769524B2/ja"
  },
  {
    "name": "特開平8-15763「接写用アダプタ」（富士写真フイルム）要約・段落0003〜0007（Google Patents）",
    "url": "https://patents.google.com/patent/JPH0815763A/ja"
  },
  {
    "name": "国立科学博物館 技術の系統化調査報告 Vol.25「35mm小型精密カメラの系統化調査」p.364・367・370（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011059.pdf&n=108.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "呼び方と、資料で確かめた範囲",
    "lead": "エクステンションチューブ・中間リング・接写リングの3つの呼び方について、資料ごとの記載を分けて示します。",
    "head": [
      "呼び方",
      "確認した資料",
      "資料の記載"
    ],
    "rows": [
      [
        "エクステンションチューブ",
        "米国特許4,003,068号（キヤノン・1977年）",
        "一眼レフの近接撮影で、カメラ本体と交換レンズの間に入れる中間の筒を「extension tube」と呼んでいる"
      ],
      [
        "中間リング",
        "特公平6-23821（ミノルタ）",
        "接写撮影の例として、中間リングを介して交換レンズを取り付ける使い方を挙げている"
      ],
      [
        "接写リング",
        "特許第4226291号（キーエンス）",
        "焦点距離×倍率を求める式に、接写リングの厚さを使っている"
      ]
    ],
    "note": "※ 3つを同じ種類の付属品として扱うのは一般的な呼び方によるもので、上の資料に同じ物だと書かれているわけではありません。このページの倍率の表は、「接写リング」の厚さを使う特許の式で計算しています。"
  },
  {
    "h2": "リングの厚さと焦点距離から倍率を求める",
    "lead": "特許第4226291号は、レンズの焦点距離×倍率が、接写リングの厚さとピントリングの調整範囲の合計にあたるとしています。この式を使い、レンズのピントを無限遠に合わせた状態（ピントリングの調整分は0mm）の倍率を当サイトで計算しました。",
    "head": [
      "レンズの焦点距離",
      "厚さ10mm",
      "厚さ20mm",
      "厚さ30mm"
    ],
    "rows": [
      [
        "35mm",
        "0.29倍",
        "0.57倍",
        "0.86倍"
      ],
      [
        "50mm",
        "0.20倍",
        "0.40倍",
        "0.60倍"
      ],
      [
        "85mm",
        "0.12倍",
        "0.24倍",
        "0.35倍"
      ],
      [
        "100mm",
        "0.10倍",
        "0.20倍",
        "0.30倍"
      ],
      [
        "200mm",
        "0.05倍",
        "0.10倍",
        "0.15倍"
      ]
    ],
    "note": "※ 小数第3位を四捨五入した計算値です。1倍は、被写体が実物と同じ大きさでセンサーやフィルムに写る状態を指します。ピントリングを近距離側に回すと、繰り出した分だけ倍率は上がります。レンズによっては焦点距離がピント位置で変わるため、実際の倍率とは差が出ます。"
  },
  {
    "h2": "リングを付けるとピントの合う範囲はどう変わるか",
    "lead": "同じ特許には、焦点距離24.97mmのレンズを使った例が載っています。リングの有無で、ピントを合わせられる範囲を比べました。",
    "head": [
      "項目",
      "リングなし",
      "厚さ6.5mmのリングあり"
    ],
    "rows": [
      [
        "ピントの合う範囲",
        "0.3m〜無限遠",
        "レンズの先端から65〜91mm"
      ],
      [
        "倍率（当サイトの計算）",
        "無限遠では0倍に近づく",
        "約0.26〜0.36倍"
      ],
      [
        "リングの構成",
        "―",
        "0.5mm・1mm・5mmの3枚を重ねる"
      ]
    ],
    "note": "※ 倍率は、リングの厚さ6.5mmとピントリングの調整範囲0〜2.5mmから計算しました。この倍率を特許の距離の式に入れると約65〜92mmとなり、記載の65〜91mmとほぼ一致します。工業用カメラの例のため、数値はそのまま一般のカメラに当てはまるものではありません。"
  },
  {
    "h2": "テレコンバーター・クローズアップレンズ・マクロレンズとの違い",
    "lead": "大きく写すための機材を、取り付ける位置と働きで分けました。",
    "head": [
      "機材",
      "取り付ける位置",
      "働き"
    ],
    "rows": [
      [
        "エクステンションチューブ",
        "カメラ本体と交換レンズの間",
        "レンズを前に出して、近くの被写体にピントが合うようにする"
      ],
      [
        "テレコンバーター",
        "カメラ本体と交換レンズの間",
        "内部のレンズで焦点距離を伸ばす"
      ],
      [
        "クローズアップレンズ",
        "撮影レンズの前面",
        "撮影できる至近距離を短くする（特開平8-15763）"
      ],
      [
        "マクロレンズ",
        "交換レンズとして使う",
        "単体で被写体を大きく写せる"
      ]
    ],
    "note": "※ クローズアップレンズは、レンズを交換できないカメラでも使われてきました。国立科学博物館の報告書は、レンズ固定式の一眼レフ「コンタフレックス」に、プロクサーという接写用の補助レンズが数種用意されていたと記載しています（Vol.25 p.370）。"
  }
];

const SUMMARY = [
  "エクステンションチューブは、カメラ本体と交換レンズの間に入れて、近くの物を大きく写すための筒状の付属品です。一般に、接写リングや中間リングとも呼ばれます。3つの呼び方が同じ物を指すと明記した公的な資料は、確認できていません。",
  "倍率は「リングの厚さ÷焦点距離」が目安です。厚さ20mmなら、50mmレンズで0.40倍、100mmレンズで0.20倍となり、焦点距離が短いレンズほど効果が大きくなります。",
  "装着中は遠くにピントが合わなくなります。特許の例では、無限遠まで合うレンズが、厚さ6.5mmのリングを付けると先端から65〜91mmの範囲だけになります。",
  "ニコンの特許は、中間リングなどのアダプタを付けた場合、本体とレンズの間で伝える情報の一部に補正が必要だと説明しています。売る前には、電気接点の有無も確かめておくと申告に役立ちます。"
];

const STEPS = [
  {
    "t": "対応マウントと厚さを控える",
    "d": "リングに刻まれたマウント名・型番・厚さ（mm）を書き写します。厚さの違うリングを重ねて使う組み合わせ品は、枚数もそろっているかを確認します。"
  },
  {
    "t": "電気接点の有無を見る",
    "d": "両面に金属の接点があるか、接点に汚れやさびがないかを確かめます。接点のない製品は、その旨を申告に書きます。"
  },
  {
    "t": "着脱とがたつきを確かめる",
    "d": "カメラとレンズの両側で、ロックがかかるか、がたつきがないかを見ます。固くて外れないときは、無理に回さず、付いたままの状態を伝えます。"
  },
  {
    "t": "レンズ・カメラとまとめて相談する",
    "d": "リング単体を受け付けるか、付属品として扱うかは買取店によって異なります。申し込む前に各社の公式サイトや窓口で確認してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/macro-lens/",
    "t": "マクロレンズとは",
    "d": "9本の最大撮影倍率と最短撮影距離"
  },
  {
    "href": "/guide/teleconverter/",
    "t": "テレコンバーターとは",
    "d": "6製品の倍率・質量・F値の変化"
  },
  {
    "href": "/guide/mount-adapter/",
    "t": "マウントアダプターとは",
    "d": "純正5製品の対応レンズと仕様"
  },
  {
    "href": "/guide/lens-mount-shurui/",
    "t": "レンズマウントの種類",
    "d": "メーカー別のマウントと対応ボディ"
  },
  {
    "href": "/guide/rangefinder-camera/",
    "t": "レンジファインダーカメラとは",
    "d": "一眼レフとの違いと二重像の合わせ方"
  },
  {
    "href": "/guide/satsuei-kizai/",
    "t": "撮影機材の買取",
    "d": "ストロボ・ジンバルなどの実績と受付"
  }
];

const FAQS = [
  {
    "q": "接写リングと中間リングは違うものですか？",
    "a": "一般には、同じ種類の付属品を指す呼び方として使われています。ただし、当サイトが確認した特許公報には、両者が同じ物だと説明した記載はありません。購入や売却の際は、呼び方ではなく、製品名・型番・対応マウントで確認してください。"
  },
  {
    "q": "望遠レンズに付けても大きく写せますか？",
    "a": "効果は小さくなります。レンズのピントを無限遠に合わせた計算では、厚さ20mmのリングで得られる倍率は、50mmレンズで0.40倍、200mmレンズで0.10倍です。"
  },
  {
    "q": "付けたまま風景を撮れますか？",
    "a": "リングの厚さの分だけレンズが前に出るため、遠くにはピントが合いません。風景を撮るときは外します。"
  },
  {
    "q": "リングは重ねて使えますか？",
    "a": "特許第4226291号には、0.5mm・1.0mm・5.0mmの3枚を重ねて6.5mmにする例があります。一般のカメラ用の製品で重ねられる枚数や組み合わせは、製品の説明書で確認してください。"
  },
  {
    "q": "古いカメラでも接写はできたのですか？",
    "a": "国立科学博物館の報告書によると、旧ソ連の一眼レフ「スポルト」には、アクセサリーとして接写リングが用意されていました（Vol.25 p.367）。レンズの像をそのまま見られる一眼レフは、レンジファインダー機より接写に向いていたと説明されています。"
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

export default function GuideExtensionTubePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "エクステンションチューブとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">EXTENSION TUBE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          エクステンションチューブ（接写リング・中間リング）とは？倍率の計算とテレコンバーターとの違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          手持ちのレンズで小さな被写体を大きく写したいときに使う、リング状の付属品について説明します。リングの厚さとレンズの焦点距離から倍率を求める表と、テレコンバーターやクローズアップレンズとの使い分け、機材を整理するときに確かめておきたい点を掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">特許公報と国立科学博物館の報告書からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">エクステンションチューブを売る前の確認手順</h2>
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
          ※ {CHECKED}に確認した特許公報と、国立科学博物館の報告書（2018年3月発行のVol.25）の内容にもとづきます。倍率の表と確認の手順は当サイトが作成したものです。特許公報は発明の内容を示すもので、特定の製品の性能を示すものではありません。対応するカメラやレンズは、製品の説明書で確認してください。
        </p>
      </article>
    </>
  );
}
