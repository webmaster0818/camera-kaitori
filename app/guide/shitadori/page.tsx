import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの下取りと買取の違い｜キヤノン・ソニーストア・フジヤカメラの下取り価格を21製品で比較【2026年12月13日確認】";
const DESC =
  "カメラの下取りは、買い替え時に査定額を購入代金へ充てる方法です。キヤノンオンラインショップ、ソニーストア、フジヤカメラの条件を並べ、キヤノン12点・ソニー9機種の下取り価格と買取価格を公式の掲載額で比較しました。下取りと買取の選び方、申し込む前の確認事項もまとめています。";
const PATH = "/guide/shitadori/";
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

const SRC = [{"name": "キヤノン オンライン下取りサービス", "url": "https://personal.canon.jp/service/trade-in"}, {"name": "キヤノンオンラインショップ 下取り対象商品一覧（2026年11月26日更新・PDF）", "url": "https://personal.canon.jp/-/media/Project/Canon/CanonJP/Personal/service/trade-in/pdf/trade-in.pdf"}, {"name": "キヤノンオンラインショップ 下取り額10%増額キャンペーン", "url": "https://store.canon.jp/online/secure/trade_in_campaign_2026winter.aspx"}, {"name": "ソニーストア 下取サービス", "url": "https://www.sony.jp/store/service/trade-in/"}, {"name": "ソニーストア 店頭下取サービス デジタルカメラ（2026年12月1日時点・PDF）", "url": "https://www.sony.jp/store/retail/trade/data/camera.pdf"}, {"name": "フジヤカメラ 買取・下取り", "url": "https://www.fujiya-camera.co.jp/shop/kaitori/pc/0c-kaitor/"}, {"name": "フジヤカメラ カメラ機材を売りたい", "url": "https://www.fujiya-camera.co.jp/shop/kaitori/pg/1c-ck-kaitori/"}, {"name": "フジヤカメラ 高額買取商品一覧（Canon）", "url": "https://www.fujiya-camera.co.jp/shop/e/ec-kkcn/"}, {"name": "フジヤカメラ 高額買取商品一覧（SONY）", "url": "https://www.fujiya-camera.co.jp/shop/e/ec-kksn/"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "下取りの条件：3社の比較",
    "lead": "各社の公式ページに記載された条件です。",
    "head": [
      "項目",
      "キヤノンオンラインショップ",
      "ソニーストア",
      "フジヤカメラ"
    ],
    "rows": [
      [
        "方法",
        "オンライン（購入商品が届いた後に発送）",
        "直営店への持ち込み（当日下取・後日下取）、またはオンライン買取",
        "オンライン・東京都中野の店舗"
      ],
      [
        "下取り額の上乗せ",
        "2027年1月12日まで、対象商品の購入で下取り予定価格を10%増額",
        "後日下取は査定額に5%を加えたお買い物券。αあんしんプログラム加入者は査定額を5%増額",
        "買取金額の10%"
      ],
      [
        "購入の条件",
        "対象のカメラ・RFレンズ・PowerShot V1 の購入。購入商品1点につき下取りは1点",
        "直営店での商品購入時のみ利用可能（買取のみは不可）",
        "購入合計が税込11,000円以上"
      ],
      [
        "他社製品",
        "下取り対象商品一覧はキヤノン製品のみ",
        "下取可（ソニー製品以外は、ボディと対応するレンズを一緒に持参）",
        "複数メーカーの買取金額を掲載"
      ],
      [
        "壊れたカメラ",
        "利用不可。充電器など重要付属品がない場合も不成立",
        "完全動作品で、充電器とバッテリーがあることが条件",
        "「故障している」品は買取対象外。箱や付属品がない品は対象"
      ],
      [
        "本人確認・年齢",
        "本人確認が必要。国内在住の18歳以上で Canon ID を持つ人",
        "運転免許証・パスポート・マイナンバーカードのいずれかを持参。My Sony ID が必要",
        "身分証明書が必要"
      ]
    ],
    "note": "※ キヤノンの支払い方法はクレジットカードの一括払いのみです。購入商品の出荷日から10日以内に下取り品が届かない場合は、購入金額の全額が請求されます。"
  },
  {
    "h2": "キヤノン製品12点の下取り価格と買取価格",
    "lead": "キヤノンオンラインショップの下取り予定価格と、フジヤカメラの「良品」の金額を同じ商品で並べました。キヤノンは、下取りが成立すれば表示価格から減額しないとしています。",
    "head": [
      "商品",
      "キヤノンの下取り予定価格",
      "フジヤカメラの買取金額（良品）",
      "フジヤカメラの下取り（10%UP）"
    ],
    "rows": [
      [
        "EOS R6 Mark II ボディー",
        "144,500円",
        "171,000円",
        "188,100円"
      ],
      [
        "EOS R6 ボディー",
        "68,500円",
        "95,000円",
        "104,500円"
      ],
      [
        "EOS R10 ボディー",
        "57,000円",
        "74,000円",
        "81,400円"
      ],
      [
        "EOS R50 ボディー（ブラック）",
        "52,000円",
        "61,000円",
        "67,100円"
      ],
      [
        "EOS RP ボディー",
        "44,000円",
        "55,000円",
        "60,500円"
      ],
      [
        "EOS 5D Mark IV ボディー",
        "40,500円",
        "66,000円",
        "72,600円"
      ],
      [
        "EOS 7D Mark II ボディー",
        "16,560円",
        "22,000円",
        "24,200円"
      ],
      [
        "RF100-500mm F4.5-7.1 L IS USM",
        "200,500円",
        "266,000円",
        "292,600円"
      ],
      [
        "RF50mm F1.2 L USM",
        "130,000円",
        "179,000円",
        "196,900円"
      ],
      [
        "RF14-35mm F4 L IS USM",
        "110,900円",
        "135,000円",
        "148,500円"
      ],
      [
        "EF100-400mm F4.5-5.6L IS II USM",
        "94,510円",
        "118,000円",
        "129,800円"
      ],
      [
        "EF135mm F2L USM",
        "38,500円",
        "51,000円",
        "56,100円"
      ]
    ],
    "note": "※ 2027年1月12日までのキャンペーン（対象商品の購入時）では、キヤノンの下取り予定価格に10%が加わります。EOS R6 Mark II ボディーの場合は158,950円になります（当サイトの計算）。"
  },
  {
    "h2": "ソニー製カメラ9機種の下取り価格と買取価格",
    "lead": "ソニーストアは上限価格を公表しているため、フジヤカメラは状態が最も良い「新品同様」の金額と並べました。",
    "head": [
      "機種（ボディ）",
      "ソニーストアの店頭下取（上限）",
      "フジヤカメラの買取金額（新品同様）",
      "フジヤカメラの下取り（10%UP）"
    ],
    "rows": [
      [
        "α7R VI（ILCE-7RM6）",
        "428,000円",
        "438,000円",
        "481,800円"
      ],
      [
        "α7 V（ILCE-7M5）",
        "228,000円",
        "237,000円",
        "260,700円"
      ],
      [
        "α9 II（ILCE-9M2）",
        "185,000円",
        "176,000円",
        "193,600円"
      ],
      [
        "α7C II（ILCE-7CM2）",
        "138,000円",
        "144,000円",
        "158,400円"
      ],
      [
        "α7 IV（ILCE-7M4）",
        "135,000円",
        "113,000円",
        "124,300円"
      ],
      [
        "α6700（ILCE-6700）",
        "120,000円",
        "118,000円",
        "129,800円"
      ],
      [
        "α7R III（ILCE-7RM3）",
        "90,000円",
        "79,000円",
        "86,900円"
      ],
      [
        "ZV-E10",
        "43,700円",
        "40,000円",
        "44,000円"
      ],
      [
        "α7 II（ILCE-7M2）",
        "38,000円",
        "44,000円",
        "48,400円"
      ]
    ],
    "note": "※ ソニーストアの価格は2026年12月1日時点の上限で、付属品の有無や状態によって減額されることがあります。店頭での査定価格は当日限り有効です。"
  }
];

const SUMMARY = [
  "下取りは購入が前提で、買取は売るだけで完了します。フジヤカメラは、下取交換を、購入時に売却した商品の査定額を商品代金の支払いに充てる方法と説明しており、下取りの場合は買取金額が10%上がります（購入合計が税込11,000円未満のときは対象外）。",
  "キヤノンオンラインショップの下取り予定価格（2026年11月26日更新）とフジヤカメラの「良品」の買取金額を12点で比べると、12点すべてでフジヤカメラの買取金額が上回りました。例として EOS R6 Mark II ボディーは、144,500円と171,000円です。",
  "ソニーストアの店頭下取サービスの上限価格（2026年12月1日時点）は、9機種中5機種でフジヤカメラの「新品同様」の買取金額を上回りました。α7 IV は135,000円と113,000円です。",
  "メーカー直営の下取りは、壊れたカメラや充電器のないカメラを受け付けていません。該当する場合は、故障品を対象に含める買取店を検討します。"
];

const STEPS = [
  {
    "t": "次に買う商品と店を決める",
    "d": "下取りは購入する店で申し込みます。買う商品が決まっていない場合や、現金で受け取りたい場合は買取が適しています。"
  },
  {
    "t": "同じ機種の下取り価格と買取価格を調べる",
    "d": "下取りの上乗せ率だけでは比較できません。上乗せ後の金額と、他社の買取金額を同じ機種・同じ状態の区分で見比べます。"
  },
  {
    "t": "購入価格を含めて差額を比べる",
    "d": "下取り価格が高くても、購入する商品の価格が他店より高ければ支払総額は増えます。「購入価格−下取り価格」で比較します。"
  },
  {
    "t": "付属品と動作を確認する",
    "d": "キヤノンは、バッテリーや充電器などの重要付属品と完全動作を条件としています。ソニーストアも充電器とバッテリーを必要とし、膨張したバッテリーや他社製バッテリーは欠品として扱います。"
  },
  {
    "t": "データを消去する",
    "d": "キヤノンは、下取り品に保存されたデータを送付前に消去するよう求めています。送ったメモリーの写真データは返却されません。"
  }
];

const LINKS = [
  {
    "href": "/compare/",
    "t": "カメラ買取サービスの比較表",
    "d": "掲載社の査定料・送料・入金"
  },
  {
    "href": "/digital/mirrorless/",
    "t": "ミラーレスカメラ買取前の確認事項",
    "d": "型番・付属品・初期化"
  },
  {
    "href": "/maker/canon/",
    "t": "キヤノンのカメラ買取",
    "d": "マウントの見分け方と準備"
  },
  {
    "href": "/maker/sony/",
    "t": "ソニーのカメラ買取",
    "d": "マウントの見分け方と準備"
  },
  {
    "href": "/broken/",
    "t": "壊れたカメラを売る",
    "d": "故障品の受付を明記する買取サービス"
  }
];

const FAQS = [
  {
    "q": "カメラは下取りと買取のどちらが高いですか？",
    "a": "同じ店では、下取りの方が高く設定されている場合があります。フジヤカメラの下取りは買取金額の10%増しです。店が違うと逆転することもあり、キヤノン製品12点の比較では、キヤノンの下取り予定価格よりフジヤカメラの買取金額の方が高い結果でした（2026年12月13日確認）。"
  },
  {
    "q": "壊れたカメラは下取りに出せますか？",
    "a": "キヤノンオンラインショップは、壊れたカメラの下取りを受け付けていません。ソニーストアの店頭下取も完全動作品が条件です。故障品は、受付を明記している買取店に相談してください。"
  },
  {
    "q": "他社製のカメラも下取りに出せますか？",
    "a": "ソニーストアは他社製品の下取りも受け付けています。査定のため、ボディと対応するレンズを一緒に持参する必要があります。キヤノンオンラインショップの下取り対象商品一覧に載っているのは、キヤノン製品のみです。"
  },
  {
    "q": "フジヤカメラで売った後に買い物をする場合、上乗せはありますか？",
    "a": "ネット買取の成立から1か月以内に使える電子クーポンがあり、買取査定金額の5%相当が注文総額から値引きされます。税込11,000円未満の注文と、下取交換で成立した査定は対象外です。"
  },
  {
    "q": "ソニーストアは買取だけでも利用できますか？",
    "a": "直営店では、製品の買取のみは受け付けていません。売るだけの場合は、ソフマップ（ラクウル）またはデジタルリユースが担当するオンライン買取を利用します。"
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

export default function GuideShitadoriPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの下取り", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TRADE-IN</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの下取りと買取の違い｜キヤノン・ソニーストア・フジヤカメラの下取り価格を21製品で比較
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          下取りは、新しい商品を買うときに手持ちのカメラを売り、その査定額を購入代金に充てる方法です。公式サイトで条件と価格を公開している3社（キヤノンオンラインショップ・ソニーストア・フジヤカメラ）の内容を並べてご説明します。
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
          <h2 className="section-title mb-2">下取りと買取の選び方</h2>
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
          ※ 本ページの金額と条件は{CHECKED}時点の各公式サイトの掲載を書き写したもので、比較は当サイトが行いました。実際の査定額を保証するものではありません。価格は随時変わります。お申し込みの前に、各公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
