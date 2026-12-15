import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ヤシカ（YASHICA）のカメラ買取｜Mat-124G・エレクトロ35・T4の公開価格を2社で比較【2026年12月】";
const DESC =
  "ヤシカのカメラを売る前に、二眼レフ・エレクトロ35・Tシリーズ・FX/FR の見分け方と、ウリエルの目安12件・カメラ高く売れるドットコムの参考価格5件を2026年12月4日に確認してまとめました。公式の「ヤシカの買取実績」に載っている品の中身も確認しています。";
const PATH = "/maker/yashica/";
const PAGE_DATE = "2026-12-04";
const CHECKED = "2026年12月4日";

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
  {"name": "ウリエル ヤシカ買取ページ", "url": "https://www.uriel-cuore.co.jp/camera/yashica/"},
  {"name": "カメラ高く売れるドットコム ヤシカ買取ページ", "url": "https://www.camera-takakuureru.com/articles/543/"},
  {"name": "高く売れるドットコム ヤシカ買取ページ", "url": "https://www.takakuureru.com/camera/yashica/"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA T4", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA T5", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA T3", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA Mat-124G", "kind": "買取相場（目安・上限側）", "value": "～1.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA 44 LM", "kind": "買取相場（目安・上限側）", "value": "～6,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA-D", "kind": "買取相場（目安・上限側）", "value": "～4,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA Electro 35 GSN", "kind": "買取相場（目安・上限側）", "value": "～8,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA Electro 35 GT/GTN", "kind": "買取相場（目安・上限側）", "value": "～7,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA Lynx 14", "kind": "買取相場（目安・上限側）", "value": "～5,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA FX-3", "kind": "買取相場（目安・上限側）", "value": "～5,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA FX-7", "kind": "買取相場（目安・上限側）", "value": "～4,000円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "YASHICA FR II", "kind": "買取相場（目安・上限側）", "value": "～3,000円", "date": "日付の記載なし"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Yashica Mat-124G（二眼レフ）", "kind": "参考買取価格", "value": "6,000〜16,500円程度", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Yashica エレクトロ35シリーズ", "kind": "参考買取価格", "value": "2,000〜5,500円程度", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Yashica T3 / T4", "kind": "参考買取価格", "value": "16,000〜44,000円程度", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Yashica FX-3 Super 2000", "kind": "参考買取価格", "value": "1,800〜4,950円程度", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Yashica FR / FR II", "kind": "参考買取価格", "value": "1,200〜3,300円程度", "date": "日付の記載なし"},
];

export default function YashicaPage() {
  const maker = getMaker("yashica");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="YASHICA"
        h1="ヤシカ（YASHICA）のカメラ買取｜二眼レフ・エレクトロ35・Tシリーズ・FX/FRの区分と公開価格"
        updated={PAGE_DATE}
        intro="ヤシカのカメラは、Mat-124G などの二眼レフ、エレクトロ35 などのレンジファインダー、T3・T4・T5 のコンパクト、FX・FR のC/Yマウント一眼レフに分かれます。ヤシカは後に京セラに吸収されました。本ページでは、2社が公式サイトに載せている金額を、値の種類を付けて並べます。"
        points={[
          {"t": "Tシリーズと普及機では金額の桁が違う", "d": "ウリエルの目安は T4・T5 が～5万円、T3 が～2万円で、一眼レフの FX-3 は～5,000円、FR II は～3,000円です（2026年12月4日確認）。上面と前面の表記で機種を確かめます。"},
          {"t": "Mat-124G とほかの二眼レフを分ける", "d": "ウリエルの目安は Mat-124G が～1.5万円、44 LM が～6,000円、YASHICA-D が～4,000円です（2026年12月4日確認）。Mat-124G は露出計を内蔵しているため、その動作も確認します。"},
          {"t": "エレクトロ35は派生型まで書き写す", "d": "GSN・GT・GTN・CC・MC などの種類があります。ウリエルの目安は GSN が～8,000円、GT/GTN が～7,000円、カメラ高く売れるドットコムの参考価格はシリーズで2,000〜5,500円程度です（2026年12月4日確認）。"},
          {"t": "一眼レフは付いているレンズを確認する", "d": "FX・FR はC/Yマウントで、カール・ツァイスのレンズが付いていることがあります。ウリエルはレンズの光学状態が査定額を大きく左右すると説明しています（2026年12月4日確認）。レンズ名を別に書き出します。"},
        ]}
        cautions={[
          {"t": "「ヤシカの買取実績」の中身を確認する", "d": "高く売れるドットコムの「ヤシカカメラの買取実績」に載っているのは、CONTAX Planar T* 55mm F1.2 の320,000円の1件です（2026年9月6日・C/Yマウントのレンズ）。カメラ高く売れるドットコムのヤシカのページの実績10件にも、ヤシカのカメラはありませんでした（2026年12月4日確認）。ヤシカ本体の金額の根拠にはなりません。"},
          {"t": "2社の目安の示し方が違う", "d": "ウリエルは上限側（～○円）、カメラ高く売れるドットコムは幅（○〜○円程度）で示しています。Mat-124G は～1.5万円と6,000〜16,500円程度、T4 は～5万円と、T3 とまとめて16,000〜44,000円程度です（2026年12月4日確認）。"},
          {"t": "レンズのカビは両方のレンズで見る", "d": "ウリエルは、二眼レフは撮影用だけでなくファインダー用のレンズにもカビが移りやすいと説明しています（2026年12月4日確認）。明るい光にかざして、上下のレンズを確認します。"},
          {"t": "動かない場合も症状を申告する", "d": "カメラ高く売れるドットコムは、動作不良やジャンク状態でも査定対象とし、部品の需要で買取できる場合があるとしています（2026年12月4日確認）。電池室の液漏れ、シャッター、巻き上げの状態を伝えます。"},
        ]}
        faqs={[
          {"q": "ヤシカのカメラの買取相場はいくらですか？", "a": "ウリエルの目安は、T4・T5 が～5万円、T3 が～2万円、Mat-124G が～1.5万円、エレクトロ35 GSN が～8,000円、FX-3 が～5,000円です（2026年12月4日確認）。"},
          {"q": "ヤシカ エレクトロ35はいくらで売れますか？", "a": "カメラ高く売れるドットコムの参考価格はシリーズで2,000〜5,500円程度、ウリエルの目安は GSN が～8,000円、GT/GTN が～7,000円です（2026年12月4日確認）。"},
          {"q": "ヤシカの二眼レフは売れますか？", "a": "ウリエルの目安は Mat-124G が～1.5万円、44 LM が～6,000円、YASHICA-D が～4,000円です。カメラ高く売れるドットコムは Yashicaflex・D・A も対象の例に挙げています（2026年12月4日確認）。"},
          {"q": "壊れたヤシカのカメラでも売れますか？", "a": "カメラ高く売れるドットコムは、動作不良やジャンク状態でも査定対象で、部品の需要により買取できる場合があるとしています（2026年12月4日確認）。"},
          {"q": "ヤシカとコンタックスのレンズは同じですか？", "a": "ヤシカの FX・FR とコンタックスの RTS・Aria などは、どちらもC/Yマウントのレンズを使います。金額はレンズの名前で大きく変わるため、ヤシノン系かカール・ツァイスかを表記で確認してください。"},
        ]}
        guides={[
          {"href": "/maker/contax/", "label": "コンタックスのカメラ買取", "desc": "C/Yマウントのレンズと T・G シリーズの公開価格"},
          {"href": "/film/", "label": "フィルムカメラの買取", "desc": "動かない・古い機種の受付条件"},
          {"href": "/guide/nigan-reflex/", "label": "二眼レフカメラとは", "desc": "レンズが2つある理由とリコーフレックス5機種の仕様"},
          {"href": "/maker/konica/", "label": "コニカのカメラ買取", "desc": "HEXAR RF・C35・現場監督の区分と公開価格"},
          {"href": "/guide/kachi-mikata/", "label": "フィルムカメラ・オールドレンズの価値の見分け方", "desc": "機種・状態・付属品の確認ポイント"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"ヤシカの公開価格は、ウリエル（目安12件）とカメラ高く売れるドットコム（参考価格5件）で確認できます。T4・T5 はウリエルの目安が～5万円、エレクトロ35 は2社とも1万円未満です（2026年12月4日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"売る前に、二眼レフ・エレクトロ35・Tシリーズ・一眼レフのどれかを分け、派生型の表記と動作を確かめてから、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルのヤシカの買取相場の目安（12件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"一眼レフ・二眼レフ・コンパクト・レンジファインダーの区分ごとに載っている金額です。「相場は目安であり、買取価格をお約束するものではございません」と注記されています。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムの参考買取価格（5件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"状態や付属品により変動すると注記されています。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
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
