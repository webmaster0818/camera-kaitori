import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "シグマ（SIGMA）の買取｜レンズ・fp・dp Quattroの公開価格を5社で確認（同じ製品の差を比較）【2026年12月】";
const DESC =
  "シグマ（SIGMA）のレンズ・カメラを売る前に、ウリエル・大黒屋・カメラ買取アローズ・カメラのナニワ・高く売れるドットコムの公開価格を2026年12月3日に確認。同じ製品の差、マウントと表記の見分け方を整理しています。";
const PATH = "/maker/sigma/";
const PAGE_DATE = "2026-12-03";
const CHECKED = "2026年12月3日";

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
  {"name": "ウリエル シグマカメラ買取ページ", "url": "https://www.uriel-cuore.co.jp/camera/sigma/"},
  {"name": "大黒屋 シグマ買取ページ", "url": "https://kaitori.e-daikoku.com/denka/camera/sigma/"},
  {"name": "カメラ買取アローズ SIGMA(シグマ)ページ", "url": "https://camera-arrows.com/sigma%e3%82%b7%e3%82%b0%e3%83%9e/"},
  {"name": "カメラのナニワ レンズ買取ページ", "url": "https://www.cameranonaniwa.co.jp/kaitori/lens/"},
  {"name": "高く売れるドットコム シグマレンズ買取ページ", "url": "https://www.takakuureru.com/camera/lens/sigma-lens/"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "35mm F1.4 DG HSM Art（キヤノンEF）", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "35mm F1.4 DG Canon", "kind": "買取上限価格", "value": "56,000円", "date": "日付の記載なし"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "35mm F1.4 DG HSM [キヤノン用]（買取価格表）", "kind": "中古品価格（中古品買取参考価格）", "value": "38,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "18-35mm F1.8 DC HSM Nikon", "kind": "買取上限価格", "value": "54,000円", "date": "日付の記載なし"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "シグマ カメラレンズ 18-35mm 1:1.8 DC Art ニコンFマウント 中古品", "kind": "買取実績（買取参考価格）", "value": "35,000円", "date": "2026年11月1日"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "シグマ 28-105mm F2.8 DG DN ライカLマウント用", "kind": "参考買取価格（買取上限価格・税込）", "value": "160,600円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "シグマ カメラレンズ 28-105mm F2.8 DG DN Art ソニーEマウント 中古品", "kind": "買取実績（買取参考価格）", "value": "152,000円", "date": "2026年11月9日"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "dp2 Quattro", "kind": "買取相場（目安・上限側）", "value": "～9万円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "DP2 Quattro", "kind": "買取上限価格", "value": "46,000円", "date": "日付の記載なし"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "35mm F1.4 DG DN Art（ソニーE）", "kind": "買取相場（目安・上限側）", "value": "～9万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "24-70mm F2.8 DG DN Art（ソニーE）", "kind": "買取相場（目安・上限側）", "value": "～9万円", "date": "日付の記載なし"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "24-70mm F2.8 DG DN II [ソニーE用]（買取価格表）", "kind": "印無価格／印付価格", "value": "130,000円／117,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "17-40mm F1.8 DC [フジフイルム用]（買取価格表）", "kind": "印無価格／印付価格", "value": "97,000円／87,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "20-200mm F3.5-6.3 DG [ソニーE用]（買取価格表）", "kind": "印無価格／印付価格", "value": "88,000円／79,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "85mm F1.4 DG DN [ソニーE用]（買取価格表）", "kind": "印無価格／印付価格", "value": "79,000円／71,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "16-28mm F2.8 DG DN [ソニーE用]（買取価格表）", "kind": "中古品価格（中古品買取参考価格）", "value": "80,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "18-50mm F2.8 DC DN [ソニーE用・キヤノンRF用とも]（買取価格表）", "kind": "印無価格／印付価格", "value": "51,500円／46,000円", "date": "価格表の更新日 2026年12月3日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "シグマ カメラレンズ 60-600mm Sports F4.5-6.3 DG OS HSM ニコンFマウント 中古品", "kind": "買取実績（買取参考価格）", "value": "150,000円", "date": "2026年11月15日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "シグマ カメラレンズ 50mm 1:1.4 DG キヤノンEF-Sマウント 中古品", "kind": "買取実績（買取参考価格）", "value": "25,000円", "date": "2026年7月17日"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "Art 24-105mm F4 Canon", "kind": "買取上限価格", "value": "56,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "8-16mm F4.5-5.6 DC", "kind": "買取上限価格", "value": "46,000円", "date": "日付の記載なし"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "Sigma 45mm F2.8 DG | Contemporary（Lマウント用・シルバー、Iシリーズ）", "kind": "参考買取価格（買取上限価格・税込）", "value": "35,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "シグマレンズ DG OS HSM 120-300mm F2.8", "kind": "買取実績（買取価格）", "value": "135,000円", "date": "日付の記載なし"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 14mm 1.8 DG HSM Art Canon用", "kind": "買取実績（買取価格）", "value": "110,000円", "date": "日付の記載なし"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 150-600mm F5-6.3 DG OS HSM Contemporary", "kind": "買取実績（買取価格）", "value": "65,000円", "date": "日付の記載なし"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 150-600mm F5-6.3 DG OS HSM Contemporary ニコン用", "kind": "買取実績（買取価格）", "value": "50,000円", "date": "日付の記載なし"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "SIGMA fp L ボディ", "kind": "買取相場（目安・上限側）", "value": "～16万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "SIGMA fp & 45mm F2.8 DG DN キット", "kind": "買取相場（目安・上限側）", "value": "～11万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "SIGMA fp ボディ", "kind": "買取相場（目安・上限側）", "value": "～8万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "dp1 Quattro LCDビューファインダーキット", "kind": "買取相場（目安・上限側）", "value": "～8万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "sd Quattro", "kind": "買取相場（目安・上限側）", "value": "～7万円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "DP1 Merrill", "kind": "買取上限価格", "value": "48,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "SD1 Merrill", "kind": "買取上限価格", "value": "48,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "DP3 Merrill", "kind": "買取上限価格", "value": "40,000円", "date": "日付の記載なし"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "シグマ sd quattro H 24-105mm F4 DG OS HSM KIT レンズキット", "kind": "買取実績（買取価格）", "value": "100,000円", "date": "日付の記載なし"},
];

export default function SigmaPage() {
  const maker = getMaker("sigma");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="SIGMA"
        h1="シグマ（SIGMA）の買取｜マウント・製品ラインの見分け方と、レンズ・fp・dp Quattroの公開価格"
        updated={PAGE_DATE}
        intro="シグマの製品は、キヤノン・ニコン・ソニー・富士フイルム・Lマウントなど各社のカメラに合わせた交換レンズと、fp・fp L、dp Quattro、sd Quattro、Merrill などのカメラ本体に分かれます。本ページでは、5社が公式サイトに載せている金額を、値の種類と日付を付けて並べ、当サイトが同じ製品どうしの差を確認しました。"
        points={[
          {"t": "同じ名前のレンズでも、マウントで別の商品になる", "d": "大黒屋の価格表では、18-50mm F2.8 DC DN のソニーE用とキヤノンRF用が別の行で、価格はどちらも印無51,500円・印付46,000円でした。一方、28-105mm F2.8 は、大黒屋の実績がソニーE用、カメラのナニワの上限価格がLマウント用です（2026年12月3日確認）。後ろ側のマウント部の形と、箱のマウント表記を書き写します。"},
          {"t": "DG・DC・DN・HSM の表記まで書く", "d": "「35mm F1.4 DG HSM」と「35mm F1.4 DG DN」は別の製品として載っています。ウリエルの目安は、DG DN Art（ソニーE）が～9万円、DG HSM Art（キヤノンEF）が～5万円でした（2026年12月3日確認）。鏡筒に刻まれた「Art」「Sports」「Contemporary」の表記も申告します。"},
          {"t": "ズームは「II」の有無を確認する", "d": "大黒屋の価格表の24-70mm F2.8 DG DN II（ソニーE用）は印無130,000円・印付117,000円です。ウリエルの目安～9万円は24-70mm F2.8 DG DN Art（ソニーE）で、世代の異なる製品です（2026年12月3日確認）。"},
          {"t": "カメラ本体は付属の純正品をそろえる", "d": "ウリエルは、fp・fp L 用のホットシューユニット HU-11 や電子ビューファインダー EVF-11、USB DOCK などの純正アクセサリーも評価の対象と説明しています（2026年12月3日確認）。dp シリーズはレンズ交換ができない一体型のため、レンズの状態も本体と一緒に申告します。"},
        ]}
        cautions={[
          {"t": "同じ製品でも、公開価格には差がある", "d": "35mm F1.4 DG HSM（キヤノン用）は、カメラ買取アローズの上限価格56,000円、ウリエルの目安～5万円に対し、大黒屋の中古品価格は38,000円でした。18-35mm F1.8（ニコン用）は、カメラ買取アローズの上限価格54,000円に対し、大黒屋の2026年11月1日の実績は35,000円です（2026年12月3日確認）。"},
          {"t": "値の種類が違うため、そのまま比べない", "d": "ウリエルは「買取価格をお約束するものではございません」と注記した目安、カメラ買取アローズとカメラのナニワは上限価格、大黒屋の実績は買取日時点の金額です。高く売れるドットコムの金額には日付がなく、現在の金額とは限りません。"},
          {"t": "大黒屋の印無・印付は新品の価格", "d": "大黒屋の価格表の「印無」は保証書に販売店印などの記載がない商品、「印付」は販売店印と購入日の記載がある商品で、いずれも新品の買取参考価格です。中古品は、動作不良、目立つ傷、レンズ内のカビ・くもりがあると減額の対象になります（2026年12月3日確認）。"},
          {"t": "レンズ内部のカビとくもり", "d": "ウリエルは、Artライン の大口径レンズは前玉が大きく、わずかなくもりや拭き傷でも影響すると説明しています（2026年12月3日確認）。明るい方向にかざして確認し、症状はそのまま申告します。"},
        ]}
        faqs={[
          {"q": "シグマのレンズの買取相場はいくらですか？", "a": "当サイトでは相場を算出していません。公開値の例として、35mm F1.4 DG HSM（キヤノン用）は大黒屋の中古品価格38,000円、カメラ買取アローズの上限価格56,000円、18-35mm F1.8（ニコン用）は大黒屋の実績35,000円、カメラ買取アローズの上限価格54,000円です（2026年12月3日確認）。"},
          {"q": "シグマの fp・fp L はいくらで売れますか？", "a": "ウリエルの目安は、fp L ボディが～16万円、fp & 45mm F2.8 DG DN キットが～11万円、fp ボディが～8万円です（2026年12月3日確認）。大黒屋の価格表では Sigma BF ボディ（シルバー）は「お問い合わせ」でした。"},
          {"q": "dp2 Quattro の買取価格は公開されていますか？", "a": "ウリエルの目安は～9万円、カメラ買取アローズの上限価格は46,000円で、約2倍の差があります（2026年12月3日確認）。どちらも日付の記載がないため、申込前に両社に確認してください。"},
          {"q": "古い一眼レフ用のシグマレンズも売れますか？", "a": "大黒屋は50mm 1:1.4 DG（キヤノン用・中古品）を2026年7月17日に25,000円で買い取った実績を載せています。カメラ買取アローズは8-16mm F4.5-5.6 DC を46,000円の上限価格で載せています（2026年12月3日確認）。"},
        ]}
        guides={[
          {"href": "/guide/lens-souba/", "label": "カメラレンズの買取相場", "desc": "3社の公開価格を同じレンズで比較"},
          {"href": "/broken/lens-kabi/", "label": "カビ・くもりのあるレンズの売却", "desc": "症状の見分け方と申告方法"},
          {"href": "/maker/canon/", "label": "キヤノンのカメラ買取", "desc": "EF・RFマウントの見分け方"},
          {"href": "/maker/sony/", "label": "ソニーのカメラ買取", "desc": "Eマウント・Aマウントの見分け方"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"シグマの公開価格は、5社で値の種類が異なります。同じ製品で並べると、35mm F1.4 DG HSM（キヤノン用）は38,000〜56,000円、18-35mm F1.8（ニコン用）は35,000〜54,000円、dp2 Quattro は46,000〜90,000円の開きがありました（2026年12月3日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"売る前に、マウント・DG／DC・HSM／DN・Art などの表記・世代（II）を書き写し、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">同じ製品が2社以上に載っていたもの</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"28-105mm F2.8 はマウントが異なります。35mm F1.4 のカメラ買取アローズの表記には HSM の記載がありません。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">シグマの交換レンズで公開されている金額</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"同じ名前のレンズでも、新品（印無・印付）と中古品の価格は分けて見ます。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">シグマのカメラ本体で公開されている金額</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"fp・dp・sd・Merrill の金額です。"}</p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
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
        </section>
      </CategoryHub>
    </>
  );
}
