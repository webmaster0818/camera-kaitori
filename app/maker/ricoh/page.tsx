import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "リコー（RICOH）のカメラ買取｜GR III・GR IIIx・GR IV・THETA・GR1の公開価格を3社で確認【2026年12月】";
const DESC =
  "リコー（RICOH）のカメラを売る前に、GRシリーズ（GR III・GR IIIx・GR IV）、THETA、WG、Caplio・GX などの旧型デジタル機、GR1・GR21 などのフィルム機の区分と、ウリエル・大黒屋・カメラ買取アローズが公式サイトに載せている金額を2026年12月2日に確認して掲載しています。";
const PATH = "/maker/ricoh/";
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
  { name: "ウリエル リコーカメラ買取ページ", url: "https://www.uriel-cuore.co.jp/camera/ricoh/" },
  { name: "大黒屋 リコー買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/ricoh/" },
  { name: "カメラ買取アローズ RICOH(リコー)ページ", url: "https://camera-arrows.com/%e3%83%aa%e3%82%b3%e3%83%bc/" },
];

/** GRシリーズ：同じ機種が2社以上に載っているもの */
const GR_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "GR IIIx", kind: "買取相場（目安・上限側）", value: "～11万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR IIIx（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "110,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー デジタルカメラ GR IIIx 中古品", kind: "買取実績（買取参考価格）", value: "110,000円", date: "2025年10月25日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "GR III", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR III（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "89,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー デジタルカメラ GRIII 中古品", kind: "買取実績（買取参考価格）", value: "15,000円", date: "2026年1月27日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "GR III Diary Edition", kind: "買取相場（目安・上限側）", value: "～12万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR III Diary Edition [メタリックウォームグレー]（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "108,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー コンパクトデジタルカメラ GR III Diary Edition R02010 中古品", kind: "買取実績（買取参考価格）", value: "105,000円", date: "2026年2月5日" },
];

const OTHER_ROWS: PublishedPriceRow[] = [
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR IV（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "180,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR IV Monochrome（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "180,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "RICOH GR IIIx Urban Edition（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "117,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー デジタルカメラ WG-7 ブラック 中古品", kind: "買取実績（買取参考価格）", value: "13,000円", date: "2025年5月20日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー デジタルカメラ 360度カメラ RICOH THETA SC2 ベージュ 中古品", kind: "買取実績（買取参考価格）", value: "12,000円", date: "2024年1月8日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "リコー デジタルカメラ GXR+S10 24-72mm+A12(28mm/50mm)レンズセット 中古品", kind: "買取実績（買取参考価格）", value: "17,000円", date: "2024年7月20日" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "THETA S", kind: "買取上限価格", value: "28,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "RICOH WG-40 イエロー", kind: "買取上限価格", value: "22,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "GXR+S10KIT", kind: "買取上限価格", value: "18,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "WG-M1 オレンジ", kind: "買取上限価格", value: "12,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "GX200", kind: "買取上限価格", value: "10,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "Caplio 500G Wide", kind: "買取上限価格", value: "7,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "CX2 ブラック", kind: "買取上限価格", value: "5,000円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "RICOH GR21（フィルム）", kind: "買取相場（目安・上限側）", value: "～12万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "RICOH GR1v（フィルム）", kind: "買取相場（目安・上限側）", value: "～11万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "RICOH GR1s（フィルム）", kind: "買取相場（目安・上限側）", value: "～6万円", date: "日付の記載なし" },
];

export default function RicohPage() {
  const maker = getMaker("ricoh");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="RICOH"
        h1="リコー（RICOH）のカメラ買取｜GRシリーズ・THETA・WG・フィルムのGR1の区分と各社の公開価格"
        updated={PAGE_DATE}
        intro={`リコーのカメラは、APS-Cセンサーの単焦点コンパクト「GR」シリーズ（GR III・GR IIIx・GR IV など）、360度カメラのTHETA、防水のWG、Caplio・GX・GXR などの旧型デジタル機、GR1・GR21 などのフィルムのコンパクト機に分かれます。本ページでは、売る前に分けておきたい区分と、掲載社のうちウリエル・大黒屋・カメラ買取アローズが公式サイトに載せているリコー製品の金額を${CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。ペンタックスブランドの一眼レフは、ペンタックスのページで扱っています。`}
        points={[
          {
            t: "GRは世代と限定版の名前まで書き写す",
            d: "大黒屋の買取価格表（更新日 2026年11月28日）では、GR IIIx・GR IIIx Urban Edition・GR III・GR III Diary Edition・GR IV・GR IV Monochrome が別の行で、中古品価格も 89,000円〜180,000円に分かれています（2026年12月2日確認）。底面や背面の表記で「x」「Diary Edition」「Urban Edition」「Monochrome」の有無を確かめてから申告します。",
          },
          {
            t: "同じGR IIIでも、実績は状態で大きく変わる",
            d: "大黒屋では GR III の中古品価格（価格表）が89,000円の一方、2026年1月27日の買取実績には「リコー デジタルカメラ GRIII 中古品」15,000円が載っています（2026年12月2日確認）。実績の個体の状態は書かれていないため理由はわかりませんが、同じ機種でも実績と価格表の差は大きく開くことがあります。",
          },
          {
            t: "沈胴レンズとセンサーのゴミを確かめる",
            d: "ウリエルは、GRシリーズは沈胴式レンズのため、長く使わずに置いたカメラはレンズ内部にカビやホコリが出やすいと説明し、レンズ繰り出し機構の動作やセンサーへのホコリ混入を査定のポイントに挙げています（2026年12月2日確認）。電源を入れてレンズが出入りするかを確かめ、写真に黒い点が写る場合はそのまま申告します。",
          },
          {
            t: "THETA・WG・旧型機は付属品と動作",
            d: "カメラ買取アローズは THETA S（28,000円）・RICOH WG-40（22,000円）・GX200（10,000円）などの買取上限価格を載せ、大黒屋も THETA SC2・WG-7 の買取実績を載せています（2026年12月2日確認）。専用バッテリー・充電器・ケーブルを揃え、電源が入るかを確かめてから申し込みます。",
          },
        ]}
        cautions={[
          {
            t: "掲載社の公式ページで確認できたこと（2026年12月2日）",
            d: "ウリエル・大黒屋・カメラ買取アローズは、公式サイトにリコーの買取ページを設けています。ウリエルはデジタルカメラ（GR IIIx・GR III Diary Edition・GR III）とフィルムカメラ（GR1v・GR1s・GR21）の目安を載せています。大黒屋はGRシリーズやGR DIGITALなどコンパクトデジタルカメラを中心に買い取ると案内し、買取実績と買取価格表を載せています。カメラ買取アローズは「高価買取中のRICOH(リコー)」として8機種の買取上限価格を載せています。ほかの掲載社のリコー製品の扱いは、本ページでは確認していません。",
          },
          {
            t: "目安・上限・実績・価格表は、そのまま比べない",
            d: "ウリエルの金額は「相場は目安であり、買取価格をお約束するものではございません」と注記された目安、カメラ買取アローズの金額は「買取上限価格」、大黒屋の実績は「買取日時点での…買取実績」、大黒屋の価格表は宅配・出張買取の参考価格（「印無」「印付」は新品、「中古品価格」は中古品）です。値の種類と日付を確かめて読んでください。",
          },
          {
            t: "大黒屋の価格表の新品価格と減額条件",
            d: "大黒屋の価格表では、GR IV と GR IV Monochrome は印無価格200,000円・印付価格184,000円、GR IIIx は印無価格170,000円・印付価格153,000円と、新品の参考価格も載っています。印付価格は購入日から1か月以内のみ適用、中古品は動作不良・目立つ傷・レンズ内のカビやくもりが減額対象と注記されています（2026年12月2日確認）。",
          },
          {
            t: "データの消去",
            d: "メモリーカードを抜き、設定を初期化してから申し込むのが基本です。本体の内蔵メモリーに画像が残っていないかも、本体の初期化とあわせて確かめます。",
          },
        ]}
        faqs={[
          {
            q: "リコーGRの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。公開値の例として、GR IIIx はウリエルの目安が～11万円、大黒屋の中古品価格が110,000円、GR III はウリエルの目安が～10万円、大黒屋の中古品価格が89,000円、GR IV は大黒屋の中古品価格が180,000円でした（いずれも2026年12月2日確認）。値の種類が違うため、同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "GR IV の買取価格は公開されていますか？",
            a: "大黒屋の買取価格表（更新日 2026年11月28日）に、GR IV と GR IV Monochrome がいずれも印無価格200,000円・印付価格184,000円・中古品価格180,000円で載っていました。GR IV 30th Anniversary Edition Kit は「お問い合わせ」です。ウリエルとカメラ買取アローズの一覧には GR IV の行は見当たりませんでした（2026年12月2日確認）。",
          },
          {
            q: "フィルムのGR1やGR21も売れますか？",
            a: "ウリエルはフィルムカメラの目安として GR21 を～12万円、GR1v を～11万円、GR1s を～6万円と載せています（2026年12月2日確認）。液晶表示が出るか、レンズが出入りするかを確かめ、電池室の液漏れの有無も申告します。",
          },
          {
            q: "古い Caplio や GX シリーズにも値段は付きますか？",
            a: "カメラ買取アローズは GX200 を10,000円、Caplio 500G Wide を7,000円、CX2 ブラックを5,000円の買取上限価格で載せています。大黒屋の買取実績には GXR+S10 とレンズユニットのセットが17,000円（2024年7月20日）と載っています（いずれも2026年12月2日確認）。上限価格は状態が良い個体を前提にした値です。",
          },
        ]}
        guides={[
          { href: "/digital/compact/", label: "コンパクトデジタルカメラの買取", desc: "レンズ一体型機の申告項目" },
          { href: "/maker/pentax/", label: "ペンタックスのカメラ買取", desc: "K・Q・645・67・フィルム機の区分と公開価格" },
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/guide/neagari/", label: "カメラの値上がり", desc: "GR シリーズを含む2026年のメーカー価格改定7件" },
          { href: "/guide/uru-mae/", label: "カメラ・レンズを売る前の準備", desc: "付属品・データ削除・状態申告・梱包の要点" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">
            リコーのカメラは、ウリエル（目安）・大黒屋（買取実績と買取価格表）・カメラ買取アローズ（買取上限価格）が公式サイトに金額を載せています（{CHECKED}確認）。GR IIIx は、ウリエルの目安～11万円、大黒屋の価格表の中古品価格110,000円、大黒屋の実績110,000円（2025年10月25日）がそろって並びました。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、GR・THETA・WG・旧型機・フィルム機のどれかを分け、GRは「x」や限定版の名前まで書き写し、沈胴レンズの動作とセンサーのゴミを確かめてから、同じ情報で2〜3社に見積もりを依頼するのが基本です。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">GRシリーズで同じ機種が2社に載っていたもの</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ウリエルの目安と、大黒屋の買取価格表・買取実績を、GR IIIx・GR III・GR III Diary Edition で並べました。大黒屋は実績と価格表で値の種類が違うため、種類の欄で区別しています。
          </p>
          <PublishedPrices rows={GR_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">GR IV・THETA・WG・旧型デジタル機・フィルム機で公開されている金額</h2>
          <PublishedPrices rows={OTHER_ROWS} checkedLabel={CHECKED} />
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
            レンズ一体型機の申告項目は
            <Link href="/digital/compact/" className="text-vermilion underline underline-offset-4">コンパクトデジタルカメラの買取</Link>
            、ペンタックスブランドの一眼レフは
            <Link href="/maker/pentax/" className="text-vermilion underline underline-offset-4">ペンタックスのカメラ買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
