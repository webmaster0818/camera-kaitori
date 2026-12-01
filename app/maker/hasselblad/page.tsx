import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ハッセルブラッドの買取｜503CW・500C/M・X2D・H6Dの公開価格を3社で確認（目安・実績・価格表）【2026年12月】";
const DESC =
  "ハッセルブラッド（HASSELBLAD）を売る前に、Vシステム（500C/M・503CW）・Xシステム（X2D・X1D・907X）・Hシステム（H6D など）・SWCの区分と、ウリエル・大黒屋・カメラの買取屋さんが公式サイトに載せている金額・対象機種を2026年12月2日に確認して掲載しています。";
const PATH = "/maker/hasselblad/";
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
  { name: "ウリエル ハッセルブラッド買取ページ", url: "https://www.uriel-cuore.co.jp/camera/hasselblad/" },
  { name: "大黒屋 ハッセルブラッド買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/hasselblad/" },
  { name: "カメラの買取屋さん HASSELBLAD（ハッセルブラッド）ページ", url: "https://camerakaitori.jp/maker/hasselblad" },
];

/** 同じ機種が2社に載っているもの */
const PAIR_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad 503CW", kind: "買取相場（目安・上限側）", value: "～20万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "503CW ボディ（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "175,000円", date: "価格表の更新日 2026年11月28日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ハッセルブラッド 503CW A12-6×6 カメラ / Carl Zeiss Planer 2.8/80 レンズ付 付属品付き 中古品", kind: "買取実績（買取参考価格）", value: "180,000円", date: "2023年3月11日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ハッセルブラッド 503CW A12-6×6 カメラ / Carl Zeiss Planer 2.8/80 レンズ付 中古品", kind: "買取実績（買取参考価格）", value: "150,000円", date: "2023年4月17日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad X2D 100C", kind: "買取相場（目安・上限側）", value: "～70万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "X2D 100C ボディ（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "500,000円", date: "価格表の更新日 2026年11月28日" },
];

const URIEL_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad 500C/M", kind: "買取相場（目安・上限側）", value: "～13万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad 503CX", kind: "買取相場（目安・上限側）", value: "～13万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad 907X & CFV 100C", kind: "買取相場（目安・上限側）", value: "～60万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad X1D II 50C", kind: "買取相場（目安・上限側）", value: "～35万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad H6D-100c", kind: "買取相場（目安・上限側）", value: "～55万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad H5D-50", kind: "買取相場（目安・上限側）", value: "～22万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad H4D-50", kind: "買取相場（目安・上限側）", value: "～15万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad 905 SWC", kind: "買取相場（目安・上限側）", value: "～35万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad SWC/M", kind: "買取相場（目安・上限側）", value: "～15万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Hasselblad Flexbody", kind: "買取相場（目安・上限側）", value: "～15万円", date: "日付の記載なし" },
];

export default function HasselbladPage() {
  const maker = getMaker("hasselblad");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="HASSELBLAD"
        h1="ハッセルブラッド（HASSELBLAD）の買取｜V・X・Hシステムの区分と、503CW・X2Dなど各社の公開価格"
        updated={PAGE_DATE}
        intro={`ハッセルブラッドは、6×6判の機械式中判一眼レフ（Vシステム：500C/M・503CWなど）、中判センサーのミラーレス（Xシステム：X2D・X1D・907X）、オートフォーカスの中判一眼レフ（Hシステム：H6D・H5Dなど）、超広角のSWCに分かれ、同じブランドでも金額の桁が変わります。本ページでは、売る前に分けておきたい系統と、掲載社のうちウリエル・大黒屋・カメラの買取屋さんが公式サイトに載せているハッセルブラッド製品の金額・対象機種を${CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。`}
        points={[
          {
            t: "V・X・H・SWCのどれかを最初に分ける",
            d: "ウリエルはハッセルブラッドの買取相場を「Vシステム（機械式中判）」「Xシステム（ミラーレス中判）」「Hシステム（デジタル一眼）」「特殊・限定モデル」に分けて載せています（2026年12月2日確認）。本体の型番（503CW・X2D 100C・H6D-100c など）を末尾の数字・アルファベットまで書き写します。",
          },
          {
            t: "Vシステムは4点の組み合わせと製造番号を控える",
            d: "ウリエルは、Vシステムを「ボディ・フィルムマガジン・レンズ・ファインダー」の4点で構成されると説明し、ボディとフィルムマガジンの製造番号が一致しているかを査定のポイントに挙げています（2026年12月2日確認）。マガジン（A12 など）・レンズ（Planar 80mm など）・ファインダーを1点ずつ書き出し、ボディとマガジンの製造番号も控えておきます。",
          },
          {
            t: "デジタル機は初期化とメディアの取り外し",
            d: "ウリエルは、X2D・X1D II・907X・H6D などのデジタル機は本体メニューから初期化し、内蔵SSDやCFexpressカード、SDカードはフォーマットしてから取り外すことを案内しています（2026年12月2日確認）。CFVなどのデジタルバックも同じように扱います。",
          },
          {
            t: "整備の記録は残しておく",
            d: "ウリエルは、CLA（清掃・注油・調整）やオーバーホールの整備記録・領収書を保管しておくと整備履歴を伝えられると説明しています（2026年12月2日確認）。レンズシャッターのCFi・CFEレンズは、シャッターが切れるかを試せる範囲で確かめ、結果をそのまま申告します。",
          },
        ]}
        cautions={[
          {
            t: "掲載社の公式ページで確認できたこと（2026年12月2日）",
            d: "ウリエル・大黒屋・カメラの買取屋さんは、公式サイトにハッセルブラッドの買取ページを設けています。ウリエルは500CM・503CWの機械式中判からX2D・X1D、H6D・H5D、SWCなどの特殊モデルまで対応すると記載しています。大黒屋は買取実績と買取価格表（更新日 2026年11月28日）を載せていますが、価格表のうち X2D II 100C・907X & CFV 100C・X1D II 50C などは「お問い合わせ」でした。カメラの買取屋さんは、500C/M・503CW・2000FC/M・SWC など中判の型番の買取リストを載せています。ほかの掲載社の扱いは、本ページでは確認していません。",
          },
          {
            t: "目安・実績・価格表は、そのまま比べない",
            d: "ウリエルの金額は「相場は目安であり、買取価格をお約束するものではございません」と注記された目安、大黒屋の実績は「買取日時点での…買取実績」、大黒屋の価格表は宅配・出張買取の参考価格です。503CW は、ウリエルの目安が～20万円、大黒屋の価格表（ボディ）が175,000円、大黒屋の実績（レンズ・マガジン付き、2023年）が150,000円と180,000円でした。ボディ単体か一式かでも条件が違う点に注意してください。",
          },
          {
            t: "大黒屋の価格表の減額条件",
            d: "大黒屋の価格表には、動作不良・目立つ傷や破損・レンズ内のカビやくもりは減額対象、バッテリー・充電器など動作に必要な付属品の欠品も減額対象になることがある、と注記されています（2026年12月2日確認）。",
          },
          {
            t: "高額になる場合の本人確認",
            d: "ウリエルは、200万円を超える取引では身分証に加えて発行日から3か月以内の公共料金領収書（請求書）または住民票が必要と案内しています（2026年12月2日確認）。機材一式をまとめて売る場合は、申込前に必要書類を確かめておきます。",
          },
        ]}
        faqs={[
          {
            q: "ハッセルブラッドの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。公開値の例として、ウリエルの目安は X2D 100C が～70万円、907X & CFV 100C が～60万円、H6D-100c が～55万円、503CW が～20万円、500C/M が～13万円でした。大黒屋の買取価格表では X2D 100C ボディの中古品価格が500,000円、503CW ボディが175,000円です（いずれも2026年12月2日確認）。値の種類が違うため、同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "503CW や 500C/M は、ボディだけでも売れますか？",
            a: "大黒屋の買取価格表には「503CW ボディ」の中古品価格（175,000円）が載っており、ボディ単体の行があります（2026年12月2日確認）。一方でウリエルは、4点がそろった状態のほうが総額が伸びやすいと説明しています。手元にあるものを分けて書き出し、セットと単体の両方で見積もりを依頼すると比べやすくなります。",
          },
          {
            q: "X2D II 100C の買取価格は載っていますか？",
            a: "大黒屋の買取価格表（更新日 2026年11月28日）には X2D II 100C ボディの行がありますが、金額は印無・印付・中古品とも「お問い合わせ」でした（2026年12月2日確認）。ウリエルの目安一覧には X2D II 100C の行は見当たりませんでした。各社へ型番を伝えて確認してください。",
          },
          {
            q: "SWC やフレックスボディも売れますか？",
            a: "ウリエルは特殊・限定モデルの目安として 905 SWC を～35万円、SWC/M と Flexbody を～15万円と載せ、カメラの買取屋さんも SWC・903SWC・905SWC・Flex Body・Arc Body を買取リストに載せています（2026年12月2日確認）。",
          },
        ]}
        guides={[
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/maker/mamiya/", label: "マミヤのカメラ買取", desc: "RB67・RZ67・645・Mamiya 7 の区分と公開価格" },
          { href: "/digital/mirrorless/", label: "ミラーレス一眼の買取", desc: "ボディ・レンズの申告項目" },
          { href: "/situation/tairyou/", label: "カメラ・レンズを大量に売る場合の進め方", desc: "リスト化と出張・宅配の使い分け" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">
            ハッセルブラッドは、ウリエル（目安）と大黒屋（買取実績と買取価格表）が公式サイトに金額を載せ、カメラの買取屋さんも中判の型番の買取リストを載せています（{CHECKED}確認）。同じ 503CW では、ウリエルの目安～20万円、大黒屋の価格表175,000円（ボディ）、大黒屋の実績150,000円・180,000円（レンズ・マガジン付き、2023年）が並びます。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、V・X・H・SWCのどれかを分け、Vシステムはボディ・マガジン・レンズ・ファインダーと製造番号、デジタル機は初期化の有無まで書き出してから、同じ情報で2〜3社に見積もりを依頼するのが基本です。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">同じ機種が2社に載っていたもの（503CW・X2D 100C）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ウリエルの目安と、大黒屋の買取価格表・買取実績を同じ機種で並べました。大黒屋の 503CW の実績はレンズ（Planar 80mm）とマガジン（A12）付きの個体で、価格表はボディの行です。
          </p>
          <PublishedPrices rows={PAIR_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルが公開しているそのほかの目安（V・X・H・特殊モデル）</h2>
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
            古い機種の受付条件は
            <Link href="/film/" className="text-vermilion underline underline-offset-4">フィルムカメラの買取</Link>
            、同じ中判のマミヤは
            <Link href="/maker/mamiya/" className="text-vermilion underline underline-offset-4">マミヤのカメラ買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
