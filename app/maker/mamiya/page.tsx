import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "マミヤ（Mamiya）のカメラ買取｜RB67・RZ67・645・Mamiya 7の公開価格を3社で確認（目安・実績・価格表）【2026年12月】";
const DESC =
  "マミヤ（Mamiya）の中判カメラを売る前に、RB67・RZ67・645・Mamiya 6／7・二眼レフCシリーズの区分と、ウリエル・大黒屋・カメラの買取屋さんが公式サイトに載せている金額・受付条件を2026年12月2日に確認して掲載しています。";
const PATH = "/maker/mamiya/";
const PAGE_DATE = "2026-12-02";
const CHECKED = "2026年12月2日";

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
  { name: "ウリエル マミヤカメラ買取ページ", url: "https://www.uriel-cuore.co.jp/camera/mamiya/" },
  { name: "大黒屋 マミヤ買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/mamiya/" },
  { name: "カメラの買取屋さん Mamiya（マミヤ）ページ", url: "https://camerakaitori.jp/maker/mamiya" },
];

/** 同じ機種・系統が2社に載っているもの */
const PAIR_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya 7 II", kind: "買取相場（目安・上限側）", value: "～37万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "マミヤ 中判フィルムカメラ 7 II ボディ ブラック 動作未確認 ジャンク扱い 付属品あり 中古品", kind: "買取実績（買取参考価格）", value: "80,000円", date: "2023年8月3日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya RB67 Pro SD", kind: "買取相場（目安・上限側）", value: "～11万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "マミヤ 中判カメラ フィルムカメラ RB67 Pro S 1:3.8 F=90mm レンズセット ※動作未確認 ジャンク品", kind: "買取実績（買取参考価格）", value: "12,000円", date: "2023年10月22日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya 645 AFD III", kind: "買取相場（目安・上限側）", value: "～16万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "645PRO (AE) +80mm +ワインダー付き（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "25,000円", date: "価格表の更新日 2026年11月28日" },
];

const URIEL_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya 7", kind: "買取相場（目安・上限側）", value: "～20万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya 6", kind: "買取相場（目安・上限側）", value: "～15万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya RZ67 Pro II", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya C330 Professional f", kind: "買取相場（目安・上限側）", value: "～4万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya C220", kind: "買取相場（目安・上限側）", value: "～3万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya C33", kind: "買取相場（目安・上限側）", value: "～2万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya ZE-X", kind: "買取相場（目安・上限側）", value: "～2万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya NC1000", kind: "買取相場（目安・上限側）", value: "～1.5万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Mamiya MSX 1000", kind: "買取相場（目安・上限側）", value: "～1万円", date: "日付の記載なし" },
];

export default function MamiyaPage() {
  const maker = getMaker("mamiya");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="MAMIYA"
        h1="マミヤ（Mamiya）のカメラ買取｜RB67・RZ67・645・Mamiya 6／7・二眼レフの区分と各社の公開価格"
        updated={PAGE_DATE}
        intro={`マミヤの中古カメラは、6×7判の一眼レフ（RB67・RZ67）、6×4.5判の645シリーズ、レンジファインダーのMamiya 6・7、交換レンズ式の二眼レフCシリーズ、35mm判の一眼レフ（ZE-X・NC1000など）に分かれます。本ページでは、売る前に分けておきたい系統と、掲載社のうちウリエル・大黒屋・カメラの買取屋さんが公式サイトに載せているマミヤ製品の金額・受付条件を${CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。`}
        points={[
          {
            t: "6×7・6×4.5・レンジファインダー・二眼レフを最初に分ける",
            d: "ウリエルはマミヤの買取相場を「レンジファインダー」「一眼レフ」「中判一眼」「二眼レフ」の4つに分けて載せています（2026年12月2日確認）。RB67とRZ67は名前が似ていますが別の機種で、645も AF・AFD・PRO などの世代に分かれます。軍艦部や前面の刻印をそのまま書き写してから申し込みます。",
          },
          {
            t: "ボディ・レンズ・フィルムバック・ファインダーを1点ずつ書き出す",
            d: "ウリエルは、中判一眼や二眼レフは「フィルムバックや交換レンズ、ウエストレベルファインダーなどシステム全体で価値が決まる」と説明しています（2026年12月2日確認）。RB67・RZ67・645はボディから部品を外せるため、届いた側で欠品と判断されないよう、点数と組み合わせを一覧にしておきます。",
          },
          {
            t: "レンズは SEKOR の表記まで控える",
            d: "ウリエルは RB67・RZ67用の SEKOR Z、645用の SEKOR C、二眼レフCシリーズ用の交換レンズを、査定で価値を持つ要素として挙げています（2026年12月2日確認）。マウントが系統ごとに違うため、レンズ単体で売る場合も、どの系統のレンズかを先に確かめます。",
          },
          {
            t: "動かない中判機も、そのまま申告して相談する",
            d: "大黒屋は「動作がわからない古い中判カメラやレンズのみのお品物もご相談ください」と案内し、カメラの買取屋さんは「ジャンク品であっても、修理可能な商品であれば査定可能」と記載しています（いずれも2026年12月2日確認）。シャッターが切れるか、巻き上げができるかを試せる範囲で確かめ、結果をそのまま伝えます。",
          },
        ]}
        cautions={[
          {
            t: "掲載社の公式ページで確認できたこと（2026年12月2日）",
            d: "ウリエル・大黒屋・カメラの買取屋さんは、公式サイトにマミヤの買取ページを設けています。ウリエルは中判一眼のRB67・RZ67・645シリーズ、レンジファインダーのMamiya 6・7、二眼レフのCシリーズまで対応すると記載しています。大黒屋はRB67・RZ67・645・Mamiya 7などの中判フィルムカメラと交換レンズの買取を案内し、買取実績2件と買取価格表（更新日 2026年11月28日）を載せています。ほかの掲載社のマミヤ製品の扱いは、本ページでは確認していません。",
          },
          {
            t: "目安・実績・価格表は、そのまま比べない",
            d: "ウリエルの金額は「相場は目安であり、買取価格をお約束するものではございません」と注記された目安、大黒屋の実績は「買取日時点での…買取実績」、大黒屋の価格表は宅配・出張買取の参考価格です。大黒屋の実績2件はいずれも「動作未確認」「ジャンク」と書かれた個体で、買取日も2023年です。ウリエルの目安と差が大きく見えても、状態と時期が違うため差をそのまま読まないでください。",
          },
          {
            t: "大黒屋の価格表の減額条件",
            d: "大黒屋の価格表には、動作不良・目立つ傷や破損・レンズ内のカビやくもりは減額対象、動作確認ができない商品は買取できない場合がある、と注記されています（2026年12月2日確認）。実績のジャンク品の扱いとは別の条件として読みます。",
          },
          {
            t: "フィルムの残りと遮光",
            d: "フィルムバックにフィルムが入ったままになっていないか、引き蓋（遮光板）が付いているかを確かめます。蛇腹のある機種は、ピンホール（光漏れ）が気になる場合も、その旨を申告に書き添えます。",
          },
        ]}
        faqs={[
          {
            q: "マミヤのカメラの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。公開値の例として、ウリエルの目安は Mamiya 7 II が～37万円、Mamiya 645 AFD III が～16万円、RB67 Pro SD が～11万円、RZ67 Pro II が～10万円でした。大黒屋の買取価格表では 645PRO (AE) +80mm +ワインダー付きの中古品価格が25,000円です（いずれも2026年12月2日確認）。値の種類が違うため、同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "動作がわからないRB67やMamiya 7でも売れますか？",
            a: "大黒屋の買取実績には、動作未確認・ジャンク扱いの「7 II ボディ」が80,000円（2023年8月3日）、「RB67 Pro S 90mm レンズセット」が12,000円（2023年10月22日）と載っています（2026年12月2日確認）。いずれも過去の個体の金額で、現在の買取額を示すものではありません。",
          },
          {
            q: "二眼レフのマミヤCシリーズも売れますか？",
            a: "ウリエルは二眼レフの目安として C330 Professional f を～4万円、C220 を～3万円、C33 を～2万円と載せ、Cシリーズを交換レンズ式の二眼レフとして説明しています（2026年12月2日確認）。交換レンズがある場合は、ボディと一緒に申告します。",
          },
          {
            q: "マミヤのレンズだけでも売れますか？",
            a: "大黒屋は「レンズのみのお品物もご相談ください」と案内しています（2026年12月2日確認）。RB67・RZ67用、645用、二眼レフ用で規格が違うため、レンズの刻印とどの系統用かを控えてから問い合わせます。",
          },
        ]}
        guides={[
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/guide/chuuban-camera/", label: "中判カメラとは", desc: "センサーと画面サイズの比較" },
          { href: "/maker/pentax/", label: "ペンタックスのカメラ買取", desc: "645・67を含む中判の区分と公開価格" },
          { href: "/broken/", label: "壊れた・ジャンク・カビありを売る", desc: "状態の申告方法と故障品の受付" },
          { href: "/situation/tairyou/", label: "カメラ・レンズを大量に売る場合の進め方", desc: "リスト化と出張・宅配の使い分け" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">
            マミヤの中判カメラは、ウリエル（目安）と大黒屋（買取実績と買取価格表）が公式サイトに金額を載せ、カメラの買取屋さんもマミヤの買取ページを設けています（{CHECKED}確認）。同じ系統の機種で比べると、ウリエルの目安は状態の良い個体を前提にした上限側、大黒屋の実績は動作未確認・ジャンクの個体の金額で、幅が大きく開いています。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、6×7（RB67・RZ67）・6×4.5（645）・レンジファインダー（Mamiya 6・7）・二眼レフ（Cシリーズ）のどれかを分け、ボディ・レンズ・フィルムバック・ファインダーを1点ずつ書き出してから、同じ情報で2〜3社に見積もりを依頼するのが基本です。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">同じ系統の機種が2社に載っていたもの</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ウリエルの目安と、大黒屋の買取実績・買取価格表を、同じ機種または同じ系統（RB67・645）で並べました。RB67 は Pro SD と Pro S、645 は AFD III と PRO で世代が異なります。
          </p>
          <PublishedPrices rows={PAIR_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルが公開しているそのほかの目安（レンジファインダー・中判一眼・二眼レフ・35mm一眼レフ）</h2>
          <PublishedPrices rows={URIEL_ROWS} checkedLabel={CHECKED} />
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
            動かない機種の受付条件は
            <Link href="/film/" className="text-vermilion underline underline-offset-4">フィルムカメラの買取</Link>
            、同じ中判のハッセルブラッドは
            <Link href="/maker/hasselblad/" className="text-vermilion underline underline-offset-4">ハッセルブラッドのカメラ買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
