import type { Metadata } from "next";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "シュナイダー（Schneider Kreuznach）のレンズ買取｜アポジンマー・スーパーアンギュロン・LSの実績10件【2026年12月】";
const DESC =
  "シュナイダー・クロイツナッハのレンズを売る前に、大判用のアポジンマー・スーパーアンギュロン・テレクセナー、Phase One 用の LS レンズの買取実績10件の集計と参考買取価格、シャッター・シリアル番号の確認点を2026年12月4日にまとめました。";
const PATH = "/maker/schneider/";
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
  {"name": "カメラ高く売れるドットコム シュナイダー買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/2310/"},
  {"name": "Schneider-Kreuznach 公式 History（英語）", "url": "https://schneiderkreuznach.com/en/company/about-us/history"},
  {"name": "Schneider-Kreuznach 公式 Leaf Shutter Lenses（英語）", "url": "https://schneiderkreuznach.com/en/photo-optics/lenses/leaf-shutter-lenses"},
];

const ROWS_0: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Schneider Kreuznach APO-SYMMAR 210mm f5.6 COPAL-No.1 大判カメラ レンズ（一般中古・大阪府）", "kind": "買取実績", "value": "30,000円", "date": "2026年10月19日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER APO-SYMMAR 300mm F5.6 大判レンズ（程度良好・千葉県）", "kind": "買取実績", "value": "55,000円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER APO-SYMMAR 180mm F5.6 大判レンズ（一般中古・千葉県）", "kind": "買取実績", "value": "29,000円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER APO-SYMMAR 120mm F5.6 レンズ（一般中古・千葉県）", "kind": "買取実績", "value": "27,500円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER Super-Angulon 72mm F5.6 大判レンズ（一般中古・千葉県）", "kind": "買取実績", "value": "75,000円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER Super-Angulon 90mm F5.6 大判レンズ（一般中古・千葉県）", "kind": "買取実績", "value": "45,000円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER Super-Angulon 58mm F5.6 レンズ（一般中古・千葉県）", "kind": "買取実績", "value": "40,000円", "date": "2026年5月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Schneider Kreuznach Tele-Xenar 5.5 360mm COPAL-NO.3 大判カメラ用 望遠レンズ（一般中古・大阪府）", "kind": "買取実績", "value": "20,000円", "date": "2026年10月19日"},
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER KREUZNACH 40-80mm F4-5.6 LS ズームレンズ（一般中古・東京都）", "kind": "買取実績", "value": "36,000円", "date": "2026年5月10日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SCHNEIDER KREUZNACH 80mm F2.8 LS 単焦点レンズ（一般中古・東京都）", "kind": "買取実績", "value": "28,000円", "date": "2026年5月10日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "大判レンズ（Super-Angulon、Apo-Symmar等）", "kind": "参考買取価格（目安）", "value": "5,000円～50,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "中判レンズ（LS Phase One対応等）", "kind": "参考買取価格（目安）", "value": "10,000円～70,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "35mm用レンズ（Tele-Xenar、Xenon等）", "kind": "参考買取価格（目安）", "value": "3,000円～30,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "シネレンズ・映写機レンズ", "kind": "参考買取価格（目安）", "value": "2,000円～20,000円", "date": "日付の記載なし"},
];

const TABLE: string[][] = [["Apo-Symmar（アポジンマー）", "4件", "27,500〜55,000円", "29,500円"], ["Super-Angulon（スーパーアンギュロン）", "3件", "40,000〜75,000円", "45,000円"], ["Tele-Xenar（テレクセナー）360mm", "1件", "20,000円", "—"], ["LS（Phase One 用の中判レンズ）", "2件", "28,000〜36,000円", "32,000円"], ["合計", "10件", "20,000〜75,000円", "33,000円"]];

export default function SchneiderPage() {
  const maker = getMaker("schneider");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="SCHNEIDER KREUZNACH"
        h1="シュナイダー（Schneider Kreuznach）のレンズ買取｜大判・中判レンズの区分と買取実績10件"
        updated={PAGE_DATE}
        intro="シュナイダー・クロイツナッハ（Schneider-Kreuznach）は、1913年にドイツのバート・クロイツナッハで創業したレンズメーカーです。買取に出るレンズは、大判カメラ用のアポジンマー（Apo-Symmar）・スーパーアンギュロン（Super-Angulon）・テレクセナー（Tele-Xenar）と、Phase One の中判カメラ用の LS レンズが中心です。本ページでは、公式サイトに載っている買取実績と参考買取価格を、値の種類と日付を付けて並べます。"
        points={[
          {"t": "実績10件は20,000〜75,000円", "d": "カメラ高く売れるドットコムのシュナイダーの買取実績10件は20,000〜75,000円で、中央値は33,000円でした（2026年5月10日〜10月19日の実績・2026年12月4日確認）。"},
          {"t": "スーパーアンギュロンは3件とも40,000円以上", "d": "Super-Angulon の実績3件は 58mm F5.6 が40,000円、90mm F5.6 が45,000円、72mm F5.6 が75,000円でした。Apo-Symmar の4件は27,500〜55,000円です（2026年12月4日確認）。"},
          {"t": "レンズ名・焦点距離・シリアル番号を書き写す", "d": "カメラ高く売れるドットコムは、レンズ名・焦点距離・シリアル番号はレンズ前面のリング部分などに刻印されているとし、シリアル番号がない、または消された・貼り替えられたレンズは買取できないとしています（2026年12月4日確認）。"},
          {"t": "シャッターとレンズボードも査定の対象", "d": "同社は、大判レンズの多くがコパル（Copal）やコンパー（Compur）のシャッターに組み込まれているとして、各シャッター速度での作動、絞り羽根の油染み、リンホフ・ジナーなどのレンズボードの取り付けを確認するとしています（2026年12月4日確認）。"},
        ]}
        cautions={[
          {"t": "参考買取価格より高い実績がある", "d": "カメラ高く売れるドットコムの大判レンズ（Super-Angulon、Apo-Symmar等）の参考買取価格は5,000円～50,000円です。同社の実績では Apo-Symmar 300mm が55,000円、Super-Angulon 72mm が75,000円で、参考買取価格の上限を上回っています（2026年12月4日確認）。"},
          {"t": "専用センターフィルターは一緒に出す", "d": "同社は、Super-Angulon 90mm f/5.6 XL などは専用センターフィルターの使用が推奨されるレンズだとして、持っている場合はレンズとあわせて査定に出すよう案内しています（2026年12月4日確認）。"},
          {"t": "LS レンズは電子シャッターの作動を見られる", "d": "同社は、リーフシャッター（LS）モデルは電子制御のシャッターが正しく作動するかを確認するとしています。シュナイダー公式は、LS レンズを中判カメラメーカーの PhaseOne と共同で設計し、PhaseOne XF カメラシステム用のレンズは PhaseOne を通じてだけ販売するとしています（2026年12月4日確認）。"},
          {"t": "映写機用のテレクセナーと混同しない", "d": "シュナイダー公式の沿革には、1957年に映写用レンズ Tele-Xenar を手がけたと書かれています。買取実績の Tele-Xenar 5.5 360mm は大判カメラ用の望遠レンズとして載っているため、銘板の焦点距離と用途を分けて伝えます（2026年12月4日確認）。"},
        ]}
        faqs={[
          {"q": "シュナイダーのレンズの買取価格はいくらですか？", "a": "カメラ高く売れるドットコムの実績10件は20,000〜75,000円で、中央値は33,000円です。参考買取価格は大判レンズが5,000円～50,000円、中判レンズ（LS Phase One対応等）が10,000円～70,000円です（2026年12月4日確認）。"},
          {"q": "アポジンマーはいくらで売れましたか？", "a": "Apo-Symmar の実績4件は、120mm F5.6 が27,500円、180mm F5.6 が29,000円、210mm f5.6 が30,000円、300mm F5.6（程度良好）が55,000円でした（2026年12月4日確認）。"},
          {"q": "Phase One 用の LS レンズも売れますか？", "a": "売れます。実績は 80mm F2.8 LS が28,000円、40-80mm F4-5.6 LS が36,000円でした（いずれも2026年5月10日・東京都）。参考買取価格は中判レンズ（LS Phase One対応等）で10,000円～70,000円です（2026年12月4日確認）。"},
          {"q": "シリアル番号が読めないレンズは売れますか？", "a": "カメラ高く売れるドットコムは、シリアル番号がない、または消された・貼り替えられたレンズは買取できないとしています。刻印が読めない場合は、査定の申し込み時にその旨を伝えてください（2026年12月4日確認）。"},
          {"q": "シュナイダーはどこの国のメーカーですか？", "a": "シュナイダー公式の沿革では、1913年にドイツのバート・クロイツナッハで創業し、1914〜1920年に SYMMAR などのブランドを登録、1985年に B+W フィルターの事業を引き継いだとしています（2026年12月4日確認）。"},
        ]}
        guides={[
          {"href": "/guide/bouen-lens/", "label": "望遠レンズの買取", "desc": "焦点距離別の買取実績と3社の公開価格"},
          {"href": "/old-lens/", "label": "オールドレンズの買取", "desc": "レンズ単体・カビありの受付条件"},
          {"href": "/maker/hasselblad/", "label": "ハッセルブラッドの買取", "desc": "V・X・Hシステムの区分と公開価格"},
          {"href": "/maker/mamiya/", "label": "マミヤのカメラ買取", "desc": "中判カメラの系統と付属品の書き出し方"},
          {"href": "/guide/oogata-camera/", "label": "大判カメラとは", "desc": "4×5・8×10のサイズとリンホフ3機種の仕様"},
          {"href": "/broken/lens-kabi/", "label": "カビ・くもりのあるレンズの売却", "desc": "カビの確認方法と申告・梱包の注意"},
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="text-sm leading-loose text-steel-800">{"シュナイダーの買取実績10件は、Apo-Symmar の4件が27,500〜55,000円、Super-Angulon の3件が40,000〜75,000円、Tele-Xenar 360mm が20,000円、Phase One 用の LS レンズ2件が28,000円と36,000円でした（2026年12月4日確認）。"}</p>
          <p className="mt-2 text-sm leading-loose text-steel-800">{"同じシリーズでも焦点距離とシャッターの状態で金額が変わります。レンズ名・焦点距離・シャッター名（COPAL-No.1 など）・レンズボードの規格を書き写し、同じ情報で2〜3社に見積もりを依頼するのが基本です。"}</p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">当サイトの集計：シュナイダーの買取実績10件</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">カメラ高く売れるドットコムのシュナイダー買取ページに載っている実績10件を、商品名のシリーズ名で分けて集計しました。中央値は当サイトの計算です。</p>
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
          <h2 className="section-title mb-2">{"大判レンズの買取実績（8件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域です。"}</p>
          <PublishedPrices rows={ROWS_0} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"LS レンズ（Phase One 用）の買取実績（2件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"商品名の表記は公式のとおりです。"}</p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの参考買取価格（4区分）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{"「自社実績と一般的な中古市場動向を基に算出した目安」と注記されています。"}</p>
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
