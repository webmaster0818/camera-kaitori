import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ミノルタ（MINOLTA）のカメラ買取｜TC-1・CLE・α・X-700・レンズの実績16件と公開価格【2026年12月】";
const DESC =
  "ミノルタのカメラとレンズを売る前に、TC-1・CLE・αシリーズ・X-700・Aマウントレンズの区分と、買取実績16件の集計、ウリエルの目安15件、カメラ買取アローズの上限価格8件を2026年12月4日に確認してまとめました。";
const PATH = "/maker/minolta/";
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
  {"name": "カメラ高く売れるドットコム MINOLTA（ミノルタ）買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/357/"},
  {"name": "高く売れるドットコム ミノルタ買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/konicaminolta/"},
  {"name": "ウリエル ミノルタカメラ買取ページ", "url": "https://www.uriel-cuore.co.jp/camera/minolta/"},
  {"name": "カメラ買取アローズ MINOLTA（ミノルタ）ページ", "url": "https://camera-arrows.com/minolta%e3%83%9f%e3%83%8e%e3%83%ab%e3%82%bf/"},
  {"name": "カメラの買取屋さん MINOLTA（ミノルタ）ページ", "url": "https://camerakaitori.jp/maker/minolta"},
  {"name": "ソニー・コニカミノルタ「レンズ交換式デジタル一眼レフカメラ関連の一部資産譲渡等について」（2006年1月19日）", "url": "https://www.konicaminolta.com/jp-ja/newsroom/2006/pdf/0119_03.pdf"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA TC-1 G-ROKKOR 28mm F3.5 コンパクト フィルムカメラ ミノルタ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "80,000円", "date": "2026年10月17日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA TC-1 G-ROKKOR 28mm F3.5 コンパクト フィルムカメラ ミノルタ 中古（一般中古・沖縄県）", "kind": "買取実績", "value": "70,000円", "date": "2026年9月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA TC-1 G-ROKKOR 28mm F3.5 コンパクト フィルムカメラ ミノルタ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "100,000円", "date": "2026年8月11日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA ミノルタ TC-1 コンパクト フィルムカメラ G-ROKKOR 28mm F3.5 中古（一般中古・広島県）", "kind": "買取実績", "value": "111,000円", "date": "2026年8月2日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA TC-1 G-ROKKOR コンパクト フィルムカメラ 28mm f3.5 ミノルタ 中古（一般中古・福島県）", "kind": "買取実績", "value": "80,000円", "date": "2026年7月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA TC-1 フィルムカメラ 28mm F3.5（程度良好・兵庫県）", "kind": "買取実績", "value": "70,000円", "date": "2026年6月7日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA ミノルタ CLE レンジファインダー フィルムカメラ M-ROKKOR 40mm 中古 訳あり（一般中古・埼玉県）", "kind": "買取実績", "value": "80,000円", "date": "2026年10月11日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA CLE M-ROKKOR 40mm F2 28mm F2.8 フィルムカメラ（一般中古・千葉県）", "kind": "買取実績", "value": "30,000円", "date": "2026年6月10日"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF AF 35mm 1:1.4 カメラ レンズ ミノルタ 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "40,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF APO TELE 200mm F2.8 カメラレンズ（一般中古・奈良県）", "kind": "買取実績", "value": "10,000円", "date": "2026年5月24日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF REFLEX 500mm F8 ミラー レンズ 望遠 ミノルタ 中古（一般中古・大阪府）", "kind": "買取実績", "value": "3,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF APO TELE ZOOM 100-400mm F4.5-6.7 ミノルタ カメラ レンズ 中古（一般中古・大阪府）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月19日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF FISH-EYE 16mm 1:2.8 カメラ 魚眼 レンズ ミノルタ 中古（一般中古・大阪府）", "kind": "買取実績", "value": "3,000円", "date": "2026年11月19日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF REFLEX 500 F8 ミノルタ ミラーレンズ カメラ 中古（一般中古・茨城県）", "kind": "買取実績", "value": "3,000円", "date": "2026年11月12日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA ミノルタ 単焦点レンズ AF 85mm 1:1.4 φ72mm 中古（一般中古・茨城県）", "kind": "買取実績", "value": "3,000円", "date": "2026年11月12日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "MINOLTA AF APO TELE 300mm F2.8 ミノルタ 単焦点レンズ 中古（一般中古・茨城県）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月12日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ TC-1（シルバー）", "kind": "買取相場の目安（美品／中古品）", "value": "60,000円～90,000円／30,000円～50,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ TC-1（ブラック/限定モデル）", "kind": "買取相場の目安（美品／中古品）", "value": "150,000円～210,000円／100,000円～140,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ CLE（ボディ）", "kind": "買取相場の目安（美品／中古品）", "value": "40,000円～70,000円／20,000円～35,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ α-9（ボディ）", "kind": "買取相場の目安（美品／中古品）", "value": "10,000円～18,000円／3,000円～8,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ X-700（ボディ）", "kind": "買取相場の目安（美品／中古品）", "value": "10,000円～18,000円／3,000円～8,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ミノルタ AF 85mm F1.4 G", "kind": "買取相場の目安（美品／中古品）", "value": "15,000円～25,000円／8,000円～12,000円", "date": "日付の記載なし"},
];

const ROWS_3: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "MINOLTA TC-1", "kind": "買取相場（目安・上限側）", "value": "～13万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "MINOLTA TC-1 Limited", "kind": "買取相場（目安・上限側）", "value": "～18万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Hi-MATIC F", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "α-9", "kind": "買取相場（目安・上限側）", "value": "～3万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "α-7", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "X-700", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "MINOLTA CLE", "kind": "買取相場（目安・上限側）", "value": "～6万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "MINOLTA CL", "kind": "買取相場（目安・上限側）", "value": "～4万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "α-9 Limited", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "AF 35mm F1.4 G", "kind": "買取相場（目安・上限側）", "value": "～10万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "AF 85mm F1.4 G", "kind": "買取相場（目安・上限側）", "value": "～8万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "AF 100mm F2.8 Macro", "kind": "買取相場（目安・上限側）", "value": "～1万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "α-7 DIGITAL", "kind": "買取相場（目安・上限側）", "value": "～0.8万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "α Sweet DIGITAL", "kind": "買取相場（目安・上限側）", "value": "～0.3万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "DiMAGE A2", "kind": "買取相場（目安・上限側）", "value": "～1万円", "date": "日付の記載なし"},
];

const ROWS_4: PublishedPriceRow[] = [
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "HIGH SPEED AF APO 600mm F4", "kind": "買取上限価格", "value": "297,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "HIGH SPEED AF APO 300mm F2.8G", "kind": "買取上限価格", "value": "146,123円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "HIGH SPEED AF APO 80-200mm", "kind": "買取上限価格", "value": "65,500円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "TC-1 Limited", "kind": "買取上限価格", "value": "100,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "STF 135mm F2.8", "kind": "買取上限価格", "value": "82,999円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "AF 85mm F1.4G", "kind": "買取上限価格", "value": "79,980円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "AF ZOOM 17-35mm F3.5", "kind": "買取上限価格", "value": "63,500円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "TC-1", "kind": "買取上限価格", "value": "66,866円", "date": "日付の記載なし"},
];

const TABLE: string[][] = [["TC-1", "6件", "70,000〜111,000円", "80,000円"], ["CLE（レンズ付き）", "2件", "30,000〜80,000円", "55,000円"], ["Aマウントのレンズ", "8件", "2,000〜40,000円", "3,000円"]];

export default function MinoltaPage() {
  const maker = getMaker("minolta");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="MINOLTA"
        h1="ミノルタ（MINOLTA）のカメラ買取｜TC-1・CLE・α・X-700・レンズの区分と買取実績16件"
        updated={PAGE_DATE}
        intro="ミノルタのカメラは、高級コンパクトの TC-1、ライカMマウントの CLE、Aマウントの一眼レフ（α）、MD・MCマウントの X-700 や SR-T、ハイマチックなどのコンパクトに分かれます。本ページでは、公式サイトに載っている実績・目安・上限価格を、値の種類と日付を付けて並べます。"
        points={[
          {"t": "TC-1 は6件が70,000〜111,000円", "d": "カメラ高く売れるドットコムと高く売れるドットコムの TC-1 の実績6件は70,000〜111,000円で、中央値は80,000円でした（2026年6月7日〜10月17日）。ウリエルの目安は～13万円、アローズの上限価格は66,866円です（2026年12月4日確認）。"},
          {"t": "Aマウントのレンズは「G」の有無を見る", "d": "AF 85mm F1.4 の実績1件は3,000円でした。一方、AF 85mm F1.4 G のウリエルの目安は～8万円、アローズの上限価格は79,980円です。商品名に G の記載がない実績と G の目安は比べられないため、銘板の表記をそのまま伝えます（2026年12月4日確認）。"},
          {"t": "ロッコール・STF は単体で申告する", "d": "カメラ高く売れるドットコムは、MC ROKKOR や 58mm F1.2、APO G レンズ、135mm STF は、ボディが動かなくてもレンズ単体で評価するとしています（2026年12月4日確認）。"},
          {"t": "露出計やスキャナーも一緒に探す", "d": "カメラ高く売れるドットコムは、単体露出計やフィルムスキャナーの DiMAGE Scan もあわせて査定するとしています。高く売れるドットコムの実績では、MINOLTA SPOTMETER F が500円でした（2026年11月22日）。"},
        ]}
        cautions={[
          {"t": "同じ会社の目安より実績が高い例がある", "d": "カメラ高く売れるドットコムの TC-1（シルバー）の目安は中古品30,000〜50,000円、美品60,000〜90,000円です。一般中古の実績5件は70,000〜111,000円で、中古品の目安を上回っています（2026年12月4日確認）。"},
          {"t": "CLE は付属レンズと状態で差が出る", "d": "CLE の実績は、M-ROKKOR 40mm 付き（訳あり）が80,000円、40mm F2 と 28mm F2.8 付きが30,000円でした。理由は公式に書かれていないため、レンズのくもりや露出計の動作を分けて申告します（2026年12月4日確認）。"},
          {"t": "経年の不具合を確認する", "d": "カメラ高く売れるドットコムは、TC-1 の液晶不良やフレキシブル基板の断線、α-7・α-9 のグリップの劣化を挙げ、メーカー修理は終了していると説明しています（2026年12月4日確認）。"},
          {"t": "カメラ事業は2006年3月31日に終了している", "d": "ソニーとコニカミノルタの2006年1月19日の発表では、コニカミノルタは2006年3月31日でカメラ事業を終了し、ミノルタブランドのフィルムカメラや交換レンズなどのアフターサービスは2006年4月1日以降ソニーに業務委託するとしています。現在の修理の受付は、依頼する前に各社へ確認してください。"},
        ]}
        faqs={[
          {"q": "ミノルタ TC-1 の買取価格はいくらですか？", "a": "実績6件は70,000〜111,000円で、中央値は80,000円です。ウリエルの目安は TC-1 が～13万円、TC-1 Limited が～18万円、アローズの上限価格は TC-1 が66,866円、TC-1 Limited が100,000円です（2026年12月4日確認）。"},
          {"q": "ミノルタのαシリーズ（フィルム）は売れますか？", "a": "ウリエルの目安は α-9 が～3万円、α-7 が～2万円です。カメラ高く売れるドットコムは α-9（ボディ）の中古品を3,000〜8,000円、美品を10,000〜18,000円としています（2026年12月4日確認）。"},
          {"q": "ミノルタの古いレンズだけでも売れますか？", "a": "Aマウントレンズの実績8件は2,000〜40,000円で、中央値は3,000円でした。AF 35mm F1.4 が40,000円、AF REFLEX 500mm F8 は2件とも3,000円です（2026年12月4日確認）。"},
          {"q": "壊れたミノルタのカメラも売れますか？", "a": "カメラ高く売れるドットコムは、壊れたフィルムカメラも修理パーツなどの価値があるため買取可能な場合があるとしています。カメラ買取アローズはジャンク品を買取できないと案内し、一部に例外を設けています（2026年12月4日確認）。"},
          {"q": "コニカミノルタのデジタル一眼レフはいくらですか？", "a": "ウリエルの目安は α-7 DIGITAL が～0.8万円、α Sweet DIGITAL が～0.3万円、DiMAGE A2 が～1万円です（2026年12月4日確認）。"},
        ]}
        guides={[
          {"href": "/maker/sony/", "label": "ソニーのカメラ買取", "desc": "Eマウント・Aマウントの見分け方"},
          {"href": "/maker/konica/", "label": "コニカのカメラ買取", "desc": "HEXAR RF・C35・現場監督の区分と公開価格"},
          {"href": "/film/", "label": "フィルムカメラの買取", "desc": "動かない・古い機種の受付条件"},
          {"href": "/old-lens/", "label": "オールドレンズの買取", "desc": "レンズ単体・カビありの受付条件"},
          {"href": "/guide/bouen-lens/", "label": "望遠レンズの買取", "desc": "焦点距離別の買取実績と3社の公開価格"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"ミノルタの買取実績16件は、TC-1 の6件が70,000〜111,000円（中央値80,000円）、CLE の2件が30,000円と80,000円、Aマウントレンズの8件が2,000〜40,000円（中央値3,000円）でした（2026年12月4日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"機種と、レンズの G・APO・STF などの表記で金額が大きく変わります。銘板の文字をそのまま書き写し、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">当サイトの集計：ミノルタの買取実績16件</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">株式会社マーケットエンタープライズが運営する2サイトの実績から重複4件を除き、シグマ製レンズと露出計の各1件を対象外としました。</p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>件数</th><th>買取実績の範囲</th><th>中央値（当サイト集計）</th></tr>
              </thead>
              <tbody>
                {TABLE.map((r) => (
                  <tr key={r[0]}>
                    <th className="text-[13px]">{r[0]}</th>
                    {r.slice(1).map((v, i) => (
                      <td key={i} className="text-[13px]">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"TC-1・CLE の買取実績（8件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域（または拠点）です。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"Aマウントレンズの買取実績（8件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"商品名の表記は公式のとおりです。「G」の記載がないものは、Gレンズかどうかを確認できません。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの買取相場の目安"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「一般的な中古市場における参考価格」と注記されています。"}</p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"ウリエルのミノルタの買取相場の目安（15件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「相場は目安であり、買取価格をお約束するものではございません」と注記されています。"}</p>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"カメラ買取アローズの買取上限価格（8件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「高価買取中のMINOLTA」として載っている上限価格です。日付の記載はありません。"}</p>
          <PublishedPrices rows={ROWS_4} checkedLabel={CHECKED} />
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
