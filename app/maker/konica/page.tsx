import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "コニカ（Konica）のカメラ買取｜HEXAR RF・ピッカリコニカ・現場監督の公開価格と実績9件【2026年12月】";
const DESC =
  "コニカ（Konica）のカメラを売る前に、HEXAR RF・HEXAR・BIG mini・C35 EF（ピッカリコニカ）・現場監督・ARマウント一眼レフの区分と、カメラ高く売れるドットコムの買取実績9件・ウリエルの目安15件を2026年12月3日に確認してまとめました。同じ機種の実績と目安の違いも整理しています。";
const PATH = "/maker/konica/";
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
  {"name": "カメラ高く売れるドットコム Konica 買取ページ", "url": "https://www.camera-takakuureru.com/articles/2340/"},
  {"name": "カメラ高く売れるドットコム Konica(コニカ)カメラ 買取ページ", "url": "https://www.camera-takakuureru.com/articles/2598/"},
  {"name": "ウリエル コニカカメラ買取ページ", "url": "https://www.uriel-cuore.co.jp/camera/konica/"},
  {"name": "ソニー・コニカミノルタ「レンズ交換式デジタル一眼レフカメラ関連の一部資産譲渡等について」（2006年1月19日）", "url": "https://www.konicaminolta.com/jp-ja/newsroom/2006/pdf/0119_03.pdf"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica HEXAR RF コニカ レンジファインダー フィルムカメラ ボディ（一般中古・沖縄県）", "kind": "買取実績", "value": "90,000円", "date": "2026年9月22日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica HEXAR RF レンジファインダーカメラ（一般中古・東京都）", "kind": "買取実績", "value": "90,000円", "date": "2026年9月20日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KONICA HEXAR RF フィルムカメラ（美品・静岡県）", "kind": "買取実績", "value": "100,000円", "date": "2026年4月10日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KONICA HEXAR RF フィルムカメラ（一般中古・秋田県）", "kind": "買取実績", "value": "70,000円", "date": "2025年12月7日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KONICA HEXAR RF M-HEXANON 28mm F2.8 フィルムカメラ（一般中古・東京都）", "kind": "買取実績", "value": "90,000円", "date": "2025年12月21日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica HEXAR RF フィルムカメラ AVENON L28mm F3.5 レンズセット（一般中古・和歌山県）", "kind": "買取実績", "value": "20,000円", "date": "2026年11月12日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KONICA HEXAR RF Limited フィルムカメラ 50mm F1.2（程度良好・東京都）", "kind": "買取実績", "value": "350,000円", "date": "2026年2月18日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KONICA HEXAR フィルムコンパクトカメラ（一般中古・東京都）", "kind": "買取実績", "value": "30,000円", "date": "2026年5月21日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica HEXAR 35mm F2.0 カメラ（一般中古・東京都）", "kind": "買取実績", "value": "16,000円", "date": "2026年2月11日"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica Hexar RF ボディ", "kind": "買取相場の目安（美品／中古品）", "value": "110,000〜140,000円／65,000〜95,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica Hexar (Black/Silver)", "kind": "買取相場の目安（美品／中古品）", "value": "45,000〜70,000円／30,000〜42,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica Big Mini F (BM-302)", "kind": "買取相場の目安（美品／中古品）", "value": "32,000〜55,000円／20,000〜30,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Konica Big Mini HG (BM-300)", "kind": "買取相場の目安（美品／中古品）", "value": "18,000〜30,000円／10,000〜16,000円", "date": "日付の記載なし"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "HEXAR RF", "kind": "買取相場（目安・上限側）", "value": "～12万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "HEXAR Silver", "kind": "買取相場（目安・上限側）", "value": "～4万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Bigmini F", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "C35 EF（ピッカリコニカ）", "kind": "買取相場（目安・上限側）", "value": "～1万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "C35", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Auto S3", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Autoreflex T3", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "Autoreflex TC", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "FTA", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "現場監督DG-2", "kind": "買取相場（目安・上限側）", "value": "～0.8万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "現場監督28HG", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "現場監督28WB", "kind": "買取相場（目安・上限側）", "value": "～0.5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "HEXANON AR 57mm F1.2", "kind": "買取相場（目安・上限側）", "value": "～5万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "HEXANON AR 35mm F2.0", "kind": "買取相場（目安・上限側）", "value": "～2万円", "date": "日付の記載なし"},
  {"company": "ウリエル", "href": "/kaitori/uriel/", "item": "HEXANON AR 85mm F1.8", "kind": "買取相場（目安・上限側）", "value": "～1.5万円", "date": "日付の記載なし"},
];

export default function KonicaPage() {
  const maker = getMaker("konica");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="KONICA"
        h1="コニカ（Konica）のカメラ買取｜HEXAR・ピッカリコニカ・現場監督・ARマウントの区分と公開価格"
        updated={PAGE_DATE}
        intro="コニカのカメラは、HEXAR RF・HEXAR などのレンジファインダー／高級コンパクト、BIG mini・C35 などのコンパクト、工事現場向けの現場監督、Autoreflex などのARマウント一眼レフに分かれます。コニカミノルタは2006年3月31日でカメラ事業を終了しており、いずれも古い製品です。本ページでは、2社が公式サイトに載せている金額を値の種類と日付を付けて並べます。"
        points={[
          {"t": "「HEXAR」と「HEXAR RF」は別の機種", "d": "カメラ高く売れるドットコムの実績では、HEXAR RF（ボディ表記またはレンズの記載がないもの）4件が70,000〜100,000円、RF の付かない HEXAR 2件が16,000円と30,000円でした（2026年12月3日確認）。前面と上面の表記を確認します。"},
          {"t": "一緒に売るレンズの名前を書き写す", "d": "HEXAR RF Limited と 50mm F1.2 の組み合わせは350,000円、M-HEXANON 28mm F2.8 付きは90,000円、AVENON L28mm F3.5 付きは20,000円の実績があります（2026年12月3日確認）。20,000円の実績の理由は公式に書かれていないため、レンズと本体の状態を分けて申告します。"},
          {"t": "コンパクト機は名前と色を確認する", "d": "ウリエルは、C35 EF（ピッカリコニカ）にはレッド・イエロー・ブルーなどの色があり、通常のモデルより高く評価される場合があると説明しています（2026年12月3日確認）。色、ストラップ、ケースの有無を申告します。"},
          {"t": "動作と光学系を確認する", "d": "ウリエルは、シャッター・巻き上げ・露出計の動作、レンズやファインダーのカビ・くもり、貼り革の傷みを査定のポイントに挙げています。カメラ高く売れるドットコムは、価格が動く要因に液晶の欠けとフレキシブル基板の状態も挙げています（2026年12月3日確認）。"},
        ]}
        cautions={[
          {"t": "同じ会社の中でも目安と実績が異なる", "d": "カメラ高く売れるドットコムは、Konica の FAQ で HEXAR RF を「30,000円〜80,000円前後」、別のページの価格表で中古品65,000〜95,000円・美品110,000〜140,000円としています。同社の実績4件の中央値は90,000円でした（2026年12月3日確認）。1つの数字だけで判断せず、現物で見積もりを依頼します。"},
          {"t": "ウリエルの金額は上限側の目安", "d": "ウリエルの金額は「相場は目安であり、買取価格をお約束するものではございません」と注記されています。HEXAR RF は～12万円、C35・現場監督28HG などは～0.5万円です（2026年12月3日確認）。"},
          {"t": "アフターサービスはソニーに委託された", "d": "ソニーとコニカミノルタの2006年1月19日の発表では、コニカミノルタ・コニカ・ミノルタのフィルムカメラ、交換レンズなどのアフターサービスを、2006年4月1日以降ソニーに業務委託するとしています。現在の修理の受付は、依頼する前に各社へ確認してください。修理してから売るかどうかは、見積もりを取った後に判断します。"},
          {"t": "フィルムと電池の確認", "d": "撮影済みのフィルムが残っていないかを確かめ、電池を抜いて液漏れの跡を見ます。動かない機種の受付条件はフィルムカメラのページで整理しています。"},
        ]}
        faqs={[
          {"q": "コニカの HEXAR RF の買取相場はいくらですか？", "a": "カメラ高く売れるドットコムの実績では、ボディ表記またはレンズの記載がない4件が70,000〜100,000円（中央値90,000円・2025年12月7日〜2026年9月22日）です。ウリエルの目安は～12万円です（2026年12月3日確認）。"},
          {"q": "ピッカリコニカ（C35 EF）は売れますか？", "a": "ウリエルの目安は C35 EF（ピッカリコニカ）が～1万円、C35 が～0.5万円です（2026年12月3日確認）。色の違いや付属品で評価が変わると説明されているため、写真を添えて見積もりを依頼してください。"},
          {"q": "現場監督シリーズも買い取ってもらえますか？", "a": "ウリエルの目安は、現場監督DG-2 が～0.8万円、28HG と 28WB が～0.5万円です。カメラ高く売れるドットコムも現場監督シリーズを買取対象の例に挙げています（2026年12月3日確認）。"},
          {"q": "コニカのレンズだけでも売れますか？", "a": "カメラ高く売れるドットコムは、M-HEXANON などのヘキサノンレンズ単体も査定するとしています。ウリエルの目安は、HEXANON AR 57mm F1.2 が～5万円、AR 35mm F2.0 が～2万円、AR 85mm F1.8 が～1.5万円です（2026年12月3日確認）。"},
          {"q": "コニカミノルタのデジタル一眼レフもこのページの対象ですか？", "a": "本ページはコニカのブランドのフィルムカメラとレンズが対象です。コニカミノルタの「αマウントシステム」に関する資産は2006年3月31日付でソニーが取得したと発表されています。Aマウントの機材はソニーのページをご覧ください。"},
        ]}
        guides={[
          {"href": "/film/", "label": "フィルムカメラの買取", "desc": "動かない・古い機種の受付条件"},
          {"href": "/old-lens/", "label": "オールドレンズの買取", "desc": "レンズ単体・カビありの受付条件"},
          {"href": "/maker/sony/", "label": "ソニーのカメラ買取", "desc": "Eマウント・Aマウントの見分け方"},
          {"href": "/mount/leica-m/", "label": "ライカMマウントのレンズ買取", "desc": "距離計連動バヨネットの見分け方"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"コニカの公開価格は、カメラ高く売れるドットコム（買取実績9件と目安）とウリエル（目安15件）で確認できます。HEXAR RF はウリエルの目安～12万円、カメラ高く売れるドットコムの実績（ボディ表記またはレンズの記載がないもの4件）は70,000〜100,000円でした（2026年12月3日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"売る前に、HEXAR RF・HEXAR・BIG mini・C35・現場監督・一眼レフのどれかを分け、付いているレンズの名前と動作を確かめてから、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムのコニカの買取実績（9件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムの買取相場の目安</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「一般的な買取相場の目安」とされ、外観の傷・レンズの曇りやカビ・液晶の欠け・フレキシブル基板の状態で変動すると注記されています。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">ウリエルのコニカの買取相場の目安（15件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"コンパクト・レンジファインダー・一眼レフ・現場監督・交換レンズの区分ごとに載っている金額です。"}</p>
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
