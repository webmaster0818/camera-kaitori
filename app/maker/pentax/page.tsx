import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ペンタックスのカメラ買取｜K-1・K-3・645・67の公開価格を4社で確認（目安・上限・実績の違い）【2026年12月】";
const DESC =
  "ペンタックス（PENTAX）のカメラ・レンズを売る前に、Kマウントのデジタル一眼レフ、Q、中判の645・67、スポットマチックなどのフィルム機の区分と、ウリエル・大黒屋・カメラ買取アローズ・カメラの買取屋さんが公式サイトに載せている金額・対象品目を2026年12月1日に確認して掲載しています。";
const PATH = "/maker/pentax/";
const PAGE_DATE = "2026-12-01";
const CHECKED = "2026年12月1日";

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
  { name: "ウリエル ペンタックス買取ページ", url: "https://www.uriel-cuore.co.jp/camera/pentax/" },
  { name: "大黒屋 ペンタックス買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/pentax/" },
  { name: "カメラ買取アローズ PENTAX（ペンタックス）ページ", url: "https://camera-arrows.com/pentax%e3%83%9a%e3%83%b3%e3%82%bf%e3%83%83%e3%82%af%e3%82%b9/" },
  { name: "カメラの買取屋さん PENTAX（ペンタックス）の買取実績ページ", url: "https://camerakaitori.jp/maker/pentax" },
];

const DIGITAL_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "K-1 Mark II", kind: "買取相場（目安・上限側）", value: "～13万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "PENTAX K-1 Mark II ボディ（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "98,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ペンタックスK-1（Mark II の表記なし）", kind: "買取上限価格", value: "190,591円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "K-3 Mark III", kind: "買取相場（目安・上限側）", value: "～12万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "PENTAX K-3 Mark III ボディ [シルバー]（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "130,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "K-3 Mark III Monochrome", kind: "買取相場（目安・上限側）", value: "～20万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "PENTAX K-3 Mark III Monochrome ボディ（買取価格表）", kind: "印無価格（新品買取参考価格）", value: "240,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Q-S1", kind: "買取相場（目安・上限側）", value: "～2万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ペンタックス ミラーレス一眼レフカメラ Q-S1 ズームレンズキット(5-15mm) ピュアホワイト 付属品あり 中古品", kind: "買取実績（買取参考価格）", value: "20,000円", date: "2025年7月16日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ペンタックス デジタル一眼カメラ K-70 ダブルレンズセット(18-135mm/55-300mm) 中古品", kind: "買取実績（買取参考価格）", value: "56,000円", date: "2025年12月7日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ペンタックス デジタル一眼レフカメラ K-5 smc PENTAX-DA18-135mmレンズキット 中古品", kind: "買取実績（買取参考価格）", value: "23,100円", date: "2026年7月8日" },
];

const MEDIUM_FILM_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "645Z", kind: "買取相場（目安・上限側）", value: "～28万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "645D", kind: "買取相場（目安・上限側）", value: "～18万円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ペンタックス645D", kind: "買取上限価格", value: "239,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ペンタックス67II", kind: "買取上限価格", value: "128,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ペンタックス645N II", kind: "買取上限価格", value: "97,800円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "PENTAX LX", kind: "買取相場（目安・上限側）", value: "～8万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "PENTAX Spotmatic", kind: "買取相場（目安・上限側）", value: "～2万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "PENTAX MX", kind: "買取相場（目安・上限側）", value: "～1.5万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "HD PENTAX-D FA★85mmF1.4 SDM AW", kind: "買取相場（目安・上限側）", value: "～12万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ペンタックス 望遠ズームレンズ HD PENTAX-D FA 150-450mmF4.5-5.6ED DC AW 中古品", kind: "買取実績（買取参考価格）", value: "40,000円", date: "2025年12月24日" },
];

export default function PentaxPage() {
  const maker = getMaker("pentax");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="PENTAX"
        h1="ペンタックス（PENTAX）のカメラ買取｜Kマウント・Q・645・67・フィルム機の区分と各社の公開価格"
        updated={PAGE_DATE}
        intro={`ペンタックスは、Kマウントのデジタル一眼レフ（K-1・K-3など）、小型ミラーレスのQ、中判の645・67、スポットマチックやLX・MXといったフィルム機まで、同じブランドでも規格の違う製品が並びます。本ページでは、売る前に分けておきたい区分と、掲載社のうちウリエル・大黒屋・カメラ買取アローズ・カメラの買取屋さんが公式サイトに載せているペンタックス製品の金額・対象を${CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。`}
        points={[
          {
            t: "Kマウント・Q・645・67を最初に分ける",
            d: "ウリエルはペンタックスの買取相場を「デジタル一眼レフカメラ」「中判デジタルカメラ」「ミラーレスカメラ」「フィルムカメラ」「レンズ」に分けて載せています（2026年12月1日確認）。中判は645（6×4.5判）と67（6×7判）で別の系統です。本体の機種名の刻印で、どの系統かを先に分けておきます。",
          },
          {
            t: "同じ「K-1」でも Mark II の有無で別の機種",
            d: "公開値でも、ウリエルは「K-1 Mark II」、カメラ買取アローズは「ペンタックスK-1」と書いており、Mark II の有無が違います（2026年12月1日確認）。K-3 も Mark III と Mark III Monochrome は別の機種です。軍艦部や背面の表記をそのまま書き写して申告します。",
          },
          {
            t: "★（スター）・Limitedなどレンズの名前を省略しない",
            d: "ウリエルは、スター（★）レンズやLimitedレンズを評価の高いレンズとして説明し、HD PENTAX-D FA★85mmF1.4 SDM AW を～12万円、D FA★50mmF1.4 SDM AW を～7万円としています（目安、2026年12月1日確認）。「HD」「smc」「★」「Limited」「WR」「AW」などの表記は、そのまま書き写してください。",
          },
          {
            t: "フィルム機は動作と電池室",
            d: "スポットマチック・LX・MXなどのフィルム機は、シャッターが切れるか、露出計が動くかを試せる範囲で確認します。電池を入れたままの機種は電池室の液漏れを目で見て、腐食があればそのまま申告します。動かない場合も、カメラの買取屋さんのように「ジャンク品であっても、修理可能な商品であれば査定可能」と書く社があります（2026年12月1日確認）。",
          },
          {
            t: "中判は付属品とレンズを分けて書き出す",
            d: "645・67は、ボディ・レンズ・フィルムバック（ホルダー）・ファインダーなどが分かれていることがあります。ウリエルは中判用のFA 645・D FA 645レンズと組み合わせて査定に出すと総額が伸びやすいと説明しています（2026年12月1日確認）。点数が多い場合は1点ずつ一覧にしてから申し込みます。",
          },
        ]}
        cautions={[
          {
            t: "掲載社の公式ページで確認できたこと（2026年12月1日）",
            d: "ウリエル・大黒屋・カメラ買取アローズは、公式サイトにペンタックスの買取ページを設けています。大黒屋はK-1・K-3シリーズ、645シリーズ、各種交換レンズの買取とフィルム機の査定を案内し、買取実績と買取価格表（更新日 2026年11月28日）を載せています。カメラ買取アローズは「買取できる主なPENTAX（ペンタックス）」にデジタル一眼レフ・ミラーレス一眼レフ・コンパクトデジタルカメラ・フィルムカメラ・望遠ズームレンズ・単焦点レンズ・ビデオカメラ・アクセサリーを挙げています。カメラの買取屋さんは、アサヒフレックス・アサヒペンタックスSP などの型番の買取リストを載せています。ほかの掲載社のペンタックス製品の扱いは、本ページでは確認していません。",
          },
          {
            t: "目安・上限・実績・価格表は、そのまま比べない",
            d: "ウリエルの「～13万円」は「相場は目安であり、買取価格をお約束するものではございません」と注記された目安、カメラ買取アローズの金額は「買取上限価格」、大黒屋の実績は「買取日時点での…買取実績」、大黒屋の価格表は宅配・出張買取の参考価格（「印無」「印付」は新品、「中古品価格」は中古品）です。K-1 Mark II はウリエルの目安 ～13万円に対して大黒屋の中古品価格が98,000円と載っていますが、値の種類が違うため差をそのまま読まないでください。",
          },
          {
            t: "大黒屋の価格表の減額条件",
            d: "大黒屋の価格表には、動作不良・目立つ傷や破損・レンズ内のカビやくもりは減額対象、バッテリー・充電器など動作に必要な付属品の欠品も減額対象になることがある、と注記されています（2026年12月1日確認）。",
          },
          {
            t: "データの消去と付属品",
            d: "デジタル機はメモリーカードを抜き、設定を初期化してから申し込むのが基本です。バッテリー・充電器・元箱・保証書は揃えておくと、申告の手間が減ります。",
          },
        ]}
        faqs={[
          {
            q: "ペンタックスのカメラの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。公開値の例として、K-1 Mark II はウリエルの目安が～13万円、大黒屋の買取価格表の中古品価格（ボディ）が98,000円、K-3 Mark III はウリエルの目安が～12万円、大黒屋の中古品価格（ボディ・シルバー）が130,000円でした（2026年12月1日確認）。値の種類が違うため、同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "ペンタックスの中判カメラ（645・67）は売れますか？",
            a: "ウリエルは645Z（～28万円）・645D（～18万円）の目安を、カメラ買取アローズはペンタックス645D（239,000円）・67II（128,000円）・645N II（97,800円）の買取上限価格を載せています。大黒屋も645シリーズの買取を案内しています（いずれも2026年12月1日確認）。",
          },
          {
            q: "古いスポットマチックやアサヒペンタックスも売れますか？",
            a: "ウリエルはPENTAX Spotmatic を～2万円の目安で載せ、カメラの買取屋さんはアサヒフレックス・アサヒペンタックスS・SP などの型番を買取リストに載せています（2026年12月1日確認）。スクリューマウントのレンズはM42マウントのレンズ買取ページで確認項目を整理しています。",
          },
          {
            q: "動かないペンタックスのカメラはどうすればよいですか？",
            a: "カメラの買取屋さんは「ジャンク品であっても、修理可能な商品であれば査定可能」と記載しています。一方、大黒屋の価格表では動作不良は減額対象です（いずれも2026年12月1日確認）。状態はそのまま申告して相談してください。",
          },
          {
            q: "防水カメラのWGシリーズも売れますか？",
            a: "大黒屋の買取価格表（更新日 2026年11月28日）には、PENTAX WG-8・WG-90・WG-1000 の新品買取参考価格（印無・印付）が載っています（中古品価格は「お問い合わせ」）。中古品の金額は各社へ確認してください。",
          },
        ]}
        guides={[
          { href: "/mount/m42/", label: "M42マウントのレンズ買取", desc: "ねじ込み式スクリューマウントの見分け方" },
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/broken/", label: "壊れた・ジャンク・カビありを売る", desc: "状態の申告方法と故障品の受付" },
          { href: "/guide/uru-mae/", label: "カメラ・レンズを売る前の準備", desc: "付属品・データ削除・状態申告・梱包の要点" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">
            ペンタックスのカメラ・レンズは、ウリエル・大黒屋・カメラ買取アローズが公式サイトにペンタックスの買取ページを設け、カメラの買取屋さんもペンタックスの型番の買取リストを載せています（{CHECKED}確認）。金額は、ウリエル（目安）・大黒屋（買取実績と買取価格表）・カメラ買取アローズ（買取上限価格）が公開しています。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、Kマウントのデジタル機か・Qか・中判の645／67か・フィルム機かを分け、機種名は Mark II／Mark III などの末尾まで、レンズは★・Limited・HD などの表記まで書き写してから、同じ情報で2〜3社に見積もりを依頼するのが基本です。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">デジタル機で公開されている金額（K-1・K-3・Q・K-70・K-5）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            同じ機種が複数社に載っているものは並べて掲載しました。大黒屋は買取実績と買取価格表で値の種類が違うため、種類の欄で区別しています。
          </p>
          <PublishedPrices rows={DIGITAL_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">中判（645・67）・フィルム機・レンズで公開されている金額</h2>
          <PublishedPrices rows={MEDIUM_FILM_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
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
          <p className="mt-4 text-sm leading-loose text-steel-700">
            スクリューマウントのレンズは
            <Link href="/mount/m42/" className="text-vermilion underline underline-offset-4">M42マウントのレンズ買取</Link>
            、古い機種の受付条件は
            <Link href="/film/" className="text-vermilion underline underline-offset-4">フィルムカメラの買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
