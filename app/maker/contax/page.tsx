import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "コンタックス（CONTAX）のカメラ買取｜T2・T3・G2・645の買取実績15件と2社の目安【2026年12月】";
const DESC =
  "コンタックスのカメラ・レンズを売る前に、T・G・C/Yマウント・645・Nの系統の見分け方と、カメラ高く売れるドットコムの買取実績15件、ウリエルの目安12件を2026年12月4日に確認してまとめました。T2 の実績の幅、T3 の訳ありの実績も整理しています。";
const PATH = "/maker/contax/";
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
  {"name": "カメラ高く売れるドットコム CONTAX 買取ページ", "url": "https://www.camera-takakuureru.com/articles/1214/1281/"},
  {"name": "カメラ高く売れるドットコム Petri 買取ページ（コンパクトフィルムカメラの実績を掲載）", "url": "https://www.camera-takakuureru.com/articles/1214/1279/"},
  {"name": "ウリエル コンタックス買取ページ", "url": "https://www.uriel-cuore.co.jp/camera/contax/"},
  {"name": "デジカメ Watch「京セラ、CONTAX事業を2005年中に終了」（2005年4月12日）", "url": "https://dc.watch.impress.co.jp/cda/other/2005/04/12/1361.html"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX G2 Carl Zeiss Biogon 28mm F2.8 Planar 45mm F2 Sonnar 90mm F2.8 フィルムカメラ ファインダー レンズセット 中古（一般中古・東京都）", "kind": "買取実績", "value": "243,000円", "date": "2026年11月22日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "COMTAX T VS コンパクトフィルムカメラ コンタックス 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "20,000円", "date": "2026年11月22日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T2 Carl Zeiss Sonnar 2.8/38 T コンパクトフィルムカメラ チタンシルバー 中古（一般中古・東京都）", "kind": "買取実績", "value": "35,000円", "date": "2026年11月16日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T3 Carl Zeiss Sonnar 35mm F:2.8 T* コンパクト フィルムカメラ コンタックス 中古（一般中古・東京都）", "kind": "買取実績", "value": "295,000円", "date": "2026年11月14日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX G1 Planar 2/45mm コンパクト フィルムカメラ レンズセット コンタックス 中古（一般中古・福岡県）", "kind": "買取実績", "value": "40,000円", "date": "2026年11月11日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX コンタックス DISTAGON ディスタゴン CARL ZEISS 21mm F2.8 YASHICA MOUNT レンズ 撮影機器 中古（一般中古・群馬県）", "kind": "買取実績", "value": "100,000円", "date": "2026年11月8日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T VS III コンパクト フィルムカメラ コンタックス カメラ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "20,000円", "date": "2026年11月8日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX コンタックス T2 Sonnar 38mm F2.8 T* Carl Zeiss フィルムカメラ 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "100,000円", "date": "2026年11月1日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T3D コンパクトフィルムカメラ レンズバリア 開閉不良 中古 訳あり（一般中古・神奈川県）", "kind": "買取実績", "value": "200,000円", "date": "2026年10月28日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX コンタックス T2 Carl Zeiss Sonnar 2.8/38 T* コンパクトフィルムカメラ 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "58,000円", "date": "2026年10月22日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX コンタックス Carl Zeiss Hologon 8/16 T* レンズ GF-16mm ビューファインダー ケース付 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "110,000円", "date": "2026年10月19日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX 645 BODY KIT フィルムカメラ ボディ コンタックス 中古 良好（程度良好・新潟県）", "kind": "買取実績", "value": "200,000円", "date": "2026年10月5日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T2 Carl Zeiss Sonnar 38mm F2.8 コンパクト フィルムカメラ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "100,000円", "date": "2026年9月28日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T3 チタンシルバー フィルム コンパクトカメラ コンタックス 高級コンパクト 中古 良好（程度良好・京都府）", "kind": "買取実績", "value": "255,000円", "date": "2026年9月23日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX G2 KYOCERA Carl Zeiss コンタックス 一眼レフ フィルム カメラ ボディ 中古 良好（程度良好・三重県）", "kind": "買取実績", "value": "180,000円", "date": "2026年9月21日"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T3", "kind": "参考買取価格", "value": "130,000〜200,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T2", "kind": "参考買取価格", "value": "70,000〜110,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX TVS / TVS II / TVS III", "kind": "参考買取価格", "value": "15,000〜50,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX T", "kind": "参考買取価格", "value": "20,000〜45,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX G2 ボディ", "kind": "参考買取価格", "value": "60,000〜100,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX G1 ボディ", "kind": "参考買取価格", "value": "15,000〜25,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX Aria", "kind": "参考買取価格", "value": "25,000〜45,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX RTS III", "kind": "参考買取価格", "value": "15,000〜35,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX 645 ボディ", "kind": "参考買取価格", "value": "80,000〜130,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Planar T* 80mm F2（645用）", "kind": "参考買取価格", "value": "100,000〜160,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Planar T* 85mm F1.4（C/Y）", "kind": "参考買取価格", "value": "35,000〜55,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX N1", "kind": "参考買取価格", "value": "4,000〜13,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX NX", "kind": "参考買取価格", "value": "2,000〜8,000円", "date": "日付の記載なし"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX T3", "kind": "買取相場（目安・上限側）", "value": "～18万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX T2", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX TVS III", "kind": "買取相場（目安・上限側）", "value": "～10万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX G2", "kind": "買取相場（目安・上限側）", "value": "～15万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX G2 Black", "kind": "買取相場（目安・上限側）", "value": "～22万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX G1", "kind": "買取相場（目安・上限側）", "value": "～7万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX RTS III", "kind": "買取相場（目安・上限側）", "value": "～3万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX Aria", "kind": "買取相場（目安・上限側）", "value": "～4万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "CONTAX S2", "kind": "買取相場（目安・上限側）", "value": "～4万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Planar T* 85mm F1.4 MMJ", "kind": "買取相場（目安・上限側）", "value": "～7万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Planar T* 50mm F1.4 MMJ", "kind": "買取相場（目安・上限側）", "value": "～4万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Distagon T* 35mm F1.4 MMJ", "kind": "買取相場（目安・上限側）", "value": "～11万円", "date": "日付の記載なし"},
];

export default function ContaxPage() {
  const maker = getMaker("contax");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="CONTAX"
        h1="コンタックス（CONTAX）のカメラ買取｜T・G・C/Yマウント・645・Nの区分と公開価格"
        updated={PAGE_DATE}
        intro="コンタックスのカメラは、T2・T3 などのコンパクト、G1・G2 のレンジファインダー、RTS・Aria などのC/Yマウント一眼レフ、中判の645、AF一眼レフのNに分かれます。京セラは2005年に CONTAX ブランドのカメラ事業の終了を発表しました。本ページでは、2社が公式サイトに載せている金額を、値の種類と日付を付けて並べます。"
        points={[
          {"t": "系統ごとにレンズの互換性が違う", "d": "C/Yマウント、Gマウント、645、N は別の規格です。カメラ高く売れるドットコムも、T・G・C/Y・645・N に分けて価格表を載せています（2026年12月4日確認）。本体の型番とレンズの表記を両方書き写します。"},
          {"t": "T2 は同じ機種でも実績の幅が大きい", "d": "カメラ高く売れるドットコムの T2 の実績4件は35,000〜100,000円です。いずれも「一般中古」で、金額の差の理由は公式に書かれていません（2026年12月4日確認）。液晶、シャッター、レンズの繰り出し、外装の状態を具体的に伝えます。"},
          {"t": "不具合があっても金額が付くことがある", "d": "レンズバリアの開閉不良と書かれた T3D（訳あり）の実績は200,000円です（2026年12月4日確認）。直してから売るのではなく、症状をそのまま申告して見積もりを取ります。"},
          {"t": "データバック・フード・元箱をそろえる", "d": "カメラ高く売れるドットコムは、T3 のデータバック、Gシリーズの純正フード、645 の予備フィルムバックなどの専用品は、セットであれば大幅なプラス査定になるとしています（2026年12月4日確認）。"},
        ]}
        cautions={[
          {"t": "2社の目安が食い違う機種がある", "d": "T2 の目安は、カメラ高く売れるドットコムが70,000〜110,000円、ウリエルが～5万円です。TVS III は前者が TVS・TVS II とまとめて15,000〜50,000円、後者が～10万円です（2026年12月4日確認）。1社の数字だけで判断しないようにします。"},
          {"t": "G2 は目安を上回る実績がある", "d": "カメラ高く売れるドットコムの価格表では G2 ボディが60,000〜100,000円ですが、同社の「G2 ボディ（程度良好）」の実績は180,000円でした（2026年12月4日確認）。価格表は参考値で、状態や時期で大きく変わると注記されています。"},
          {"t": "メーカーの対応期間は過ぎている", "d": "2005年4月の発表では、アフターサービスを機種ごとの期限に従い最長10年まで継続するとされていました。現在の修理は、依頼先ごとに可否を確認する必要があります。"},
          {"t": "液晶とAFの動作を確認する", "d": "T3 などは背面液晶の漏れや表示欠け、Gシリーズは AF の精度が確認の対象です。Gシリーズの電子的な AF 機構や T3 の電子シャッターは、経年で不具合が起きやすいとウリエルが説明しています（2026年12月4日確認）。"},
        ]}
        faqs={[
          {"q": "コンタックス T2 の買取相場はいくらですか？", "a": "カメラ高く売れるドットコムの実績4件は35,000〜100,000円（2026年9月28日〜11月16日）、価格表は70,000〜110,000円です。ウリエルの目安は～5万円です（2026年12月4日確認）。"},
          {"q": "コンタックス T3 はいくらで売れますか？", "a": "カメラ高く売れるドットコムの実績は、T3 が255,000円と295,000円、T3D（訳あり）が200,000円です。価格表は130,000〜200,000円、ウリエルの目安は～18万円です（2026年12月4日確認）。"},
          {"q": "コンタックスのレンズだけでも売れますか？", "a": "カメラ高く売れるドットコムは Carl Zeiss レンズも対象とし、Distagon 21mm F2.8 の100,000円、Hologon 16mm F8 の110,000円の実績を載せています。ウリエルの目安は Distagon T* 35mm F1.4 MMJ が～11万円です（2026年12月4日確認）。"},
          {"q": "モデル名がわからないコンタックスでも査定できますか？", "a": "カメラ高く売れるドットコムは、本体やレンズの刻印から査定士が型番を調べるとしています（2026年12月4日確認）。刻印の写真を添えると確認が早く進みます。"},
          {"q": "キズやクモリがあっても売れますか？", "a": "カメラ高く売れるドットコムは、キズやクモリがある状態でも値段が付く場合があるとしています（2026年12月4日確認）。"},
        ]}
        guides={[
          {"href": "/film/", "label": "フィルムカメラの買取", "desc": "動かない・古い機種の受付条件"},
          {"href": "/maker/yashica/", "label": "ヤシカのカメラ買取", "desc": "C/Yマウントの一眼レフと二眼レフの区分"},
          {"href": "/old-lens/", "label": "オールドレンズの買取", "desc": "レンズ単体・カビありの受付条件"},
          {"href": "/broken/", "label": "壊れた・カビのあるカメラの売却", "desc": "申告のしかたと受付条件"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"コンタックスの公開価格は、カメラ高く売れるドットコム（買取実績15件と価格表）とウリエル（目安12件）で確認できます。T2 の実績は35,000〜100,000円、T3・T3D の実績は200,000〜295,000円でした（2026年12月4日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"売る前に、T・G・C/Y・645・N のどれかを分け、レンズの表記と動作を書き出してから、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムのコンタックスの買取実績（15件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"CONTAX のページの10件に、ほかのページに載っているコンタックスのコンパクト・レンジファインダーの実績を重複を除いて加えました。括弧内は公式の状態区分と地域です。「COMTAX」は公式の表記のままです。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムの価格表</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「参考買取価格」とされ、状態・付属品・市場動向で大きく変動する場合があると注記されています。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルのコンタックスの買取相場の目安（12件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「相場は目安であり、買取価格をお約束するものではございません」と注記されています。"}</p>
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
