import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "オリンパスのカメラ買取｜OM SYSTEMとの関係・同じ名前の機種の見分け方と各社の公開価格【2026年12月確認】";
const DESC =
  "オリンパス（OLYMPUS）のカメラを売る前に、OMデジタルソリューションズへの事業譲渡、フィルムとデジタルの「OM-1」の区別、マイクロフォーサーズとフォーサーズの違いを確認。ウリエル・アローズ・カメラの買取屋さんの公式掲載を2026年12月1日に確認しました。";
const PATH = "/maker/olympus/";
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

const URIEL = "https://www.uriel-cuore.co.jp/camera/olympus/";
const ARROWS = "https://camera-arrows.com/%e3%82%aa%e3%83%aa%e3%83%b3%e3%83%91%e3%82%b9/";
const YASAN = "https://camerakaitori.jp/maker/olympus";
const OLYMPUS_NR = "https://www.olympus.co.jp/news/2021/contents/nr02009/nr02009_00000.pdf";

const URIEL_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "OM-1 Mark II（「最新ミラーレス」の表）", kind: "買取相場（目安・上限側）", value: "～17万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "OM-1（「最新ミラーレス」の表）", kind: "買取相場（目安・上限側）", value: "～15万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "OM-5", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "E-M1 Mark III", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "E-M1X", kind: "買取相場（目安・上限側）", value: "～7万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "E-M5 Mark III", kind: "買取相場（目安・上限側）", value: "～7万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "E-5（フォーサーズの一眼レフ）", kind: "買取相場（目安・上限側）", value: "～3万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Tough TG-7", kind: "買取相場（目安・上限側）", value: "～3万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "OM-3Ti（「フィルムカメラ」の表）", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "OM-1（「フィルムカメラ」の表）", kind: "買取相場（目安・上限側）", value: "～2万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "M.ZUIKO DIGITAL ED 150-400mm F4.5 TC1.25x IS PRO", kind: "買取相場（目安・上限側）", value: "～55万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "M.ZUIKO DIGITAL ED 40-150mm F2.8 PRO", kind: "買取相場（目安・上限側）", value: "～10万円", date: "日付の記載なし" },
];

const ARROWS_ROWS: PublishedPriceRow[] = [
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "コンパクトデジタルカメラなど計3点", kind: "買取実績（複数点の合計）", value: "39,567円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ミラーレス一眼カメラなど計14点", kind: "買取実績（複数点の合計）", value: "632,847円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "超望遠ズームレンズなど8点", kind: "買取実績（複数点の合計）", value: "223,473円", date: "日付の記載なし" },
];

export default function OlympusPage() {
  const maker = getMaker("olympus");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="OLYMPUS / OM SYSTEM"
        h1="オリンパス（OLYMPUS）のカメラ買取｜OM SYSTEMへの移行と、同じ名前の機種を取り違えないための確認"
        updated={PAGE_DATE}
        intro={`オリンパスのカメラは、フィルム時代のOMシリーズ、フォーサーズ規格のデジタル一眼レフ（Eシリーズ）、マイクロフォーサーズ規格のミラーレス（OM-D・PEN）、防水のToughシリーズまで幅が広く、2021年からはOMデジタルソリューションズが事業を引き継いで「OM SYSTEM」の名前の製品も出ています。そのため、売るときは「どの時代・どの規格の機種か」を最初に分けておくことが大切です。本ページでは、その見分け方と、掲載社が公式サイトに載せているオリンパス製品の金額・対象品目を${CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。`}
        points={[
          {
            t: "「OLYMPUS」と「OM SYSTEM」は事業の引き継ぎによる名前の違い",
            d: "オリンパス株式会社は2021年1月4日のお知らせで、映像事業の譲渡手続きを2021年1月1日付けで完了し、今後はOMデジタルソリューションズ株式会社が映像事業を引き継ぐこと、オリンパスが製造・販売してきた映像製品のカスタマーサポートはOMデジタルソリューションズが継続することを公表しています（同社ニュースリリースを2026年12月1日に確認）。本体の表記がOLYMPUSかOM SYSTEMかは、そのまま書き写して申告します。",
          },
          {
            t: "フィルムの「OM-1」とデジタルの「OM-1」を区別する",
            d: "「OM-1」という名前は、フィルム一眼レフのOMシリーズにも、OM SYSTEMのデジタルミラーレスにもあります。ウリエルの公式ページでも、「最新ミラーレス」の表のOM-1（～15万円）と「フィルムカメラ」の表のOM-1（～2万円）が別の行として載っています（2026年12月1日確認）。申込では「フィルム機」「デジタル機」の別と、Mark II の有無まで書き分けます。",
          },
          {
            t: "マイクロフォーサーズとフォーサーズは別の規格",
            d: "ミラーレスのOM-D・PENはマイクロフォーサーズ、デジタル一眼レフのEシリーズ（E-5・E-3など）はフォーサーズ規格です。レンズも、マイクロフォーサーズ用はM.ZUIKO DIGITAL、フォーサーズ用はZUIKO DIGITALという名前で区別されています（ウリエルの公式ページの説明、2026年12月1日確認）。レンズは鏡筒の名前をそのまま控えます。規格の違いは、マイクロフォーサーズのレンズ買取ページで詳しく説明しています。",
          },
          {
            t: "PROレンズ・超望遠は1本ずつ控える",
            d: "ウリエルの表では、M.ZUIKO DIGITAL ED 150-400mm F4.5 TC1.25x IS PRO が～55万円、40-150mm F2.8 PRO が～10万円と、同じM.ZUIKOでもレンズによって桁が変わります（2026年12月1日確認）。本数がある場合は「レンズ数本」とまとめず、焦点距離・F値・PROの表記まで1本ずつ書き出しておくと、査定の内訳を確認しやすくなります。",
          },
          {
            t: "防水のToughは付属品と防水パッキンの状態",
            d: "Tough TGシリーズは、ウリエルの表で TG-7・TG-6 とも～3万円となっています（2026年12月1日確認）。防水カメラは電池・カードの蓋のパッキンに砂や傷がないかを見て、気づいた点を申告します。水中で使った後の塩分や砂が残っている場合も、分解はせずそのまま伝えます。",
          },
        ]}
        cautions={[
          {
            t: "掲載社の公式ページで確認できたこと（2026年12月1日）",
            d: "ウリエルはオリンパスの買取ページを設け、種類別（ミラーレス・最新ミラーレス・一眼レフ・コンパクト・フィルム・交換レンズ）に「買取相場」の目安を載せています（「相場は目安であり、買取価格をお約束するものではございません」と注記）。カメラ買取アローズはOLYMPUSのページで「買取できる主なOLYMPUS（オリンパス）」に、デジタル一眼カメラ・コンパクトデジタルカメラ・交換レンズ・オーディオ・双眼鏡・単眼鏡・工事写真用デジタルカメラ・オープンプラットフォームカメラを挙げています。カメラの買取屋さんはOLYMPUSのページに、OM-1〜OM-4Ti などのフィルム機、OM-D E-M1・E-M5・E-M10、PEN E-P1〜E-P5 などの型番の買取リストを載せています。ほかの掲載社のオリンパス製品の扱いは、本ページでは確認していません。",
          },
          {
            t: "目安の「～◯万円」と実績の金額は意味が違う",
            d: "ウリエルの「～17万円」のような値は上限側の目安で、状態や付属品で下がります。カメラ買取アローズの実績は「計14点を632,847円」のように複数点の合計で、1台あたりの額ではありません。どちらも、お手元の個体の買取額を示すものではありません。",
          },
          {
            t: "古い機種は電池室と液晶を確認する",
            d: "長く保管していたデジタル機は、電池を入れたままにして液漏れしていることがあります。電池室を目で見て、腐食があればそのまま申告してください。フィルムのOMシリーズは、シャッターが切れるか・露出計が動くかを試せる範囲で確認し、わからなければ「動作未確認」と伝えれば十分です。",
          },
          {
            t: "データとスマートフォン連携の解除",
            d: "メモリーカードを抜き、本体の設定を初期化してから申し込むのが基本です。スマートフォンのアプリと接続していた機種は、アプリ側の登録カメラからも削除しておきます。",
          },
        ]}
        faqs={[
          {
            q: "オリンパスのカメラは、OM SYSTEMになっても売れますか？",
            a: "オリンパスの映像事業は2021年1月1日付けでOMデジタルソリューションズに譲渡され、同社が映像事業と既存製品のカスタマーサポートを引き継いでいます（オリンパス株式会社 2021年1月4日のお知らせ、2026年12月1日確認）。掲載社のうち、ウリエル・カメラ買取アローズ・カメラの買取屋さんは、オリンパスの買取ページを公式サイトに設けています（2026年12月1日確認）。個別の機種の可否と金額は各社へ確認してください。",
          },
          {
            q: "オリンパスのカメラの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。参考として、ウリエルは公式ページに機種別の「買取相場」の目安（例：OM-1 Mark II ～17万円、E-M1 Mark III ～10万円、フィルムのOM-1 ～2万円）を載せています（2026年12月1日確認）。上限側の目安で、状態・付属品・時期で変わります。同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "フィルムカメラのOM-1とデジタルのOM-1はどう見分けますか？",
            a: "フィルム機は裏蓋を開けるとフィルムを入れる場所があり、デジタル機は背面に液晶モニターがあります。本体の表記（OLYMPUS／OM SYSTEM）と、Mark II などの末尾の表記も控えてください。ウリエルの公式ページでも両者は別の表に載っており、目安の金額も大きく異なります（2026年12月1日確認）。",
          },
          {
            q: "オリンパスの双眼鏡やICレコーダーも一緒に売れますか？",
            a: "カメラ買取アローズは、OLYMPUSのページの「買取できる主なOLYMPUS（オリンパス）」に、オーディオ・双眼鏡・単眼鏡を挙げています（2026年12月1日確認）。ほかの社の扱いは、申込前に各社の対象品目で確認してください。",
          },
          {
            q: "レンズだけでも売れますか？",
            a: "カメラ買取アローズは対象に交換レンズを挙げ、ウリエルも交換レンズの目安を載せています（2026年12月1日確認）。マイクロフォーサーズ用（M.ZUIKO DIGITAL）かフォーサーズ用（ZUIKO DIGITAL）かを鏡筒の表記で確かめて申告してください。",
          },
        ]}
        guides={[
          { href: "/mount/micro-four-thirds/", label: "マイクロフォーサーズのレンズ買取", desc: "フォーサーズとの違いと電子接点" },
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/guide/uru-mae/", label: "カメラ・レンズを売る前の準備", desc: "付属品・データ削除・状態申告・梱包の要点" },
          { href: "/digital/compact/", label: "古いコンパクトデジタルカメラの売却前の確認", desc: "型番・付属品・データ・電池" },
          { href: "/guide/sougankyou-souba/", label: "双眼鏡の買取相場", desc: "買取実績12件の集計と上限価格12件" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">
            オリンパスのカメラ・レンズは、ウリエル・カメラ買取アローズ・カメラの買取屋さんが公式サイトにオリンパスの買取ページを設けています（{CHECKED}確認）。金額を公開しているのはウリエル（機種別の「買取相場」の目安）とカメラ買取アローズ（複数点の買取実績）で、下の表にそのまま書き写しました。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、①OLYMPUSかOM SYSTEMか、②フィルム機かデジタル機か（同じ「OM-1」の名前がある）、③マイクロフォーサーズかフォーサーズか、を分けておくと、申告の取り違えを防げます。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルが公開しているオリンパスの「買取相場」の目安</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ウリエルのオリンパス買取ページの種類別の表から、主な行を抜き出しました。同じ「OM-1」がミラーレスの表とフィルムカメラの表の両方にあり、目安が大きく違う点に注意してください。
          </p>
          <PublishedPrices rows={URIEL_ROWS} checkedLabel={CHECKED} note="ウリエルの表には「相場は目安であり、買取価格をお約束するものではございません。」と注記があります。" />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ買取アローズが公開しているオリンパスの買取実績</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラ買取アローズのOLYMPUSのページの買取実績です。いずれも複数点をまとめて売った合計額で、1台あたりの金額ではありません。
          </p>
          <PublishedPrices rows={ARROWS_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-4">オリンパスの機種を書き出すときの区分</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th className="w-40">区分</th>
                  <th>主なシリーズ・機種の例</th>
                  <th>申告で書き分けること</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>OM SYSTEMのミラーレス</th>
                  <td className="text-[13px]">OM-1 Mark II・OM-1・OM-5</td>
                  <td className="text-[13px]">本体表記（OM SYSTEM）・Mark II の有無</td>
                </tr>
                <tr>
                  <th>OLYMPUSのミラーレス</th>
                  <td className="text-[13px]">OM-D E-M1・E-M5・E-M10、PEN E-P・E-PL</td>
                  <td className="text-[13px]">「E-M」「E-P」「E-PL」と世代（Mark II など）</td>
                </tr>
                <tr>
                  <th>フォーサーズの一眼レフ</th>
                  <td className="text-[13px]">E-5・E-3・E-30</td>
                  <td className="text-[13px]">レンズがZUIKO DIGITAL（フォーサーズ用）か</td>
                </tr>
                <tr>
                  <th>コンパクト</th>
                  <td className="text-[13px]">Tough TG-7・TG-6、STYLUS 1</td>
                  <td className="text-[13px]">防水パッキン・蓋の状態</td>
                </tr>
                <tr>
                  <th>フィルムカメラ</th>
                  <td className="text-[13px]">OM-1・OM-2・OM-3Ti・OM-4Ti など</td>
                  <td className="text-[13px]">「フィルム機」であること・シャッターと露出計の動作</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">
            ※ 機種名は、ウリエル（
            <a href={URIEL} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">オリンパス買取ページ</a>
            ）とカメラの買取屋さん（
            <a href={YASAN} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">OLYMPUSの買取実績ページ</a>
            ）の掲載から例として挙げたものです（{CHECKED}確認）。カメラ買取アローズの対象品目は
            <a href={ARROWS} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">OLYMPUSのページ</a>
            、事業譲渡はオリンパス株式会社の
            <a href={OLYMPUS_NR} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">2021年1月4日のお知らせ</a>
            （いずれも{CHECKED}確認）。
          </p>
          <p className="mt-4 text-sm leading-loose text-steel-700">
            レンズの規格の違いは
            <Link href="/mount/micro-four-thirds/" className="text-vermilion underline underline-offset-4">マイクロフォーサーズのレンズ買取</Link>
            で、フィルムのOMシリーズの確認項目は
            <Link href="/film/" className="text-vermilion underline underline-offset-4">フィルムカメラの買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
