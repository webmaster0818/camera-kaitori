import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラのバッテリー買取｜電池だけの実績17件の集計と純正・互換・膨張品の扱い【2026年12月4日確認】";
const DESC =
  "カメラのバッテリーを売る前に、高く売れるドットコムの実績100件から電池だけの17件・充電器とのセット6件・充電器だけの4件を取り出して集計しました。純正の参考価格、膨張した電池の扱い、JBRCの回収条件、ゆうパックの注意も公式で確認しています。";
const PATH = "/guide/battery/";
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
  {"name": "カメラ高く売れるドットコム カメラ用バッテリー買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/1837/"},
  {"name": "高く売れるドットコム「カメラ バッテリー」の買取実績（1〜5ページ目）（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/keyword/%E3%82%AB%E3%83%A1%E3%83%A9%E3%80%80%E3%83%90%E3%83%83%E3%83%86%E3%83%AA%E3%83%BC/"},
  {"name": "カメラ買取アローズ トップページ（買取対象外・減額対象の案内）", "url": "https://camera-arrows.com/"},
  {"name": "一般社団法人JBRC 廃棄方法（回収対象／対象外説明）", "url": "https://www.jbrc.com/general/recycle_flow/"},
  {"name": "日本郵便 リチウム電池をゆうパックで送る際の注意点はありますか？", "url": "https://www.post.japanpost.jp/question/345.html"},
];

const DATA_0: string[][] = [
  ["電池だけの合計", "17件", "500〜10,000円", "3,000円"],
  ["ソニー・キヤノン・ライカの純正電池", "8件", "1,000〜10,000円", "6,500円"],
  ["プロフォト B1／B1X 用電池（型番100399）", "6件", "3,000円", "3,000円"],
  ["SmallRig VB99（Vマウント）", "2件", "2,000〜4,000円", "3,000円"],
  ["GoPro 用の他社製電池（10個まとめて・ジャンク）", "1件", "500円", "—（1件のみ）"],
  ["電池と充電器のセット", "6件", "1,000〜15,000円", "3,000円"],
  ["充電器だけ", "4件", "100〜4,000円", "100円"],
];

const DATA_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY NP-FZ100 リチャージャブル バッテリー パック カメラ周辺機器 未使用（新品・神奈川県）", "kind": "買取実績", "value": "1,000円", "date": "2026年11月20日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY NP-FZ100 純正 バッテリー パック 3点 セット ソニー カメラ 周辺 機器 中古（一般中古・福岡県）", "kind": "買取実績", "value": "4,000円", "date": "2026年11月17日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY NP-FZ100 リチャージャブル バッテリー パック 2個セット カメラ周辺機器 ジャンク（ジャンク・福島県）", "kind": "買取実績", "value": "1,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto 100399 B1/B1X用リチウムイオンバッテリー MkII プロフォト ストロボ カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "3,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto プロフォト 100399 B1/B1X用 リチウムイオンバッテリー MkII カメラ周辺機器 撮影機材 中古（一般中古・東京都）　※同じ表記の実績3件", "kind": "買取実績", "value": "3,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY NP-FZ100 バッテリー 2個セット ソニー 中古（一般中古・福島県）", "kind": "買取実績", "value": "1,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Small Rig 3580B VB99 Vマウント バッテリー 中古（一般中古・福島県）", "kind": "買取実績", "value": "2,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto 100399 PCA5287-0001 B1用交換用バッテリー 2017年製 プロフォト 訳あり（一般中古・西東京）　※同じ表記の実績2件", "kind": "買取実績", "value": "3,000円", "date": "2026年10月27日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GoPro ゴープロ Hero10 Hero9 Black用 バッテリー 10個おまとめ TELESIN カメラ周辺機器 ジャンク（ジャンク・西東京）", "kind": "買取実績", "value": "500円", "date": "2026年10月21日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon LP-E6P キヤノン バッテリーパック LP 2個セット カメラ周辺機器 キャノン 未使用 未開封（未使用品・神奈川県）", "kind": "買取実績", "value": "9,000円", "date": "2026年10月10日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SmallRig VB99 ミニ V マウント バッテリー 中古（一般中古・大阪府）", "kind": "買取実績", "value": "4,000円", "date": "2026年10月7日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica ライカ 純正バッテリー BP-SCL4 リチウムイオン カメラ周辺機器 中古（一般中古・兵庫県）　※同じ表記の実績2件", "kind": "買取実績", "value": "10,000円", "date": "2026年10月5日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica ライカ 純正バッテリー BP-SCL6 リチウムイオン カメラ周辺機器 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "10,000円", "date": "2026年10月5日"},
];

const DATA_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica BC-SCL6 チャージャー BP-SCL6 バッテリー1個 セット Type-C ライカ 中古（一般中古・東京都）", "kind": "買取実績", "value": "15,000円", "date": "2026年11月15日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Fujifilm BC-W235 バッテリーチャージャー バッテリー 1個付き カメラ周辺機器 中古（一般中古・宮城県）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月10日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY ソニーBC-QZ1 NP-FZ100 チャージャー バッテリー セット カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "3,500円", "date": "2026年10月25日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "POWEREXTRA NP-F960/F970 バッテリー 4個 / CD-F970 バッテリーチャージャー セット 互換バッテリー カメラ周辺機器 美品（美品・愛知県）", "kind": "買取実績", "value": "2,500円", "date": "2026年10月22日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY NP-FZ100 バッテリーパック ソニー 2つ チャージャー付き 中古（一般中古・大阪府）", "kind": "買取実績", "value": "1,000円", "date": "2026年10月7日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "HASSELBLAD VH1CH バッテリー充電ハブ VHB1-3400 Xシステム用リチャージブルバッテリー 2本 計3点セット 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "15,000円", "date": "2026年10月5日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY AC-VQV10 ACアダプターチャージャー 急速充電 バッテリーチャージャー ソニー 中古（一般中古・千葉県）", "kind": "買取実績", "value": "100円", "date": "2026年11月3日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon キヤノン LC-E17 バッテリーチャージャー 充電器 中古（一般中古・東京都）　※同じ表記の実績2件", "kind": "買取実績", "value": "100円", "date": "2026年10月15日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon キヤノン LC-E19 バッテリーチャージャー 充電器 LP-E19用 電源コード付 動作確認済 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "4,000円", "date": "2026年10月9日"},
];

const DATA_3: string[][] = [
  ["Canon LP-E6NH", "EOS R5/R6 など", "〜2,000円前後"],
  ["Canon LP-E17", "EOS Kiss/RP など", "〜1,000円前後"],
  ["SONY NP-FZ100", "α7/α9 シリーズ", "〜2,500円前後"],
  ["SONY NP-FW50", "α6000 系/旧α7 系", "〜1,000円前後"],
  ["Nikon EN-EL15c", "Z6II/Z7II など", "〜2,000円前後"],
  ["Nikon EN-EL25", "Z fc/Z50 など", "〜1,500円前後"],
  ["FUJIFILM NP-W235", "X-T4/X-H2 など", "〜2,500円前後"],
  ["FUJIFILM NP-W126S", "X-T30/X-Pro3 など", "〜1,200円前後"],
  ["Panasonic DMW-BLK22", "LUMIX S5 など", "〜2,000円前後"],
  ["Panasonic DMW-BLF19", "LUMIX GH5 など", "〜1,500円前後"],
];

const DATA_4: string[][] = [
  ["JBRC会員企業製であること", "会員企業外の製品やメーカー不明品は対象外。互換品は製造元の表示を確認します"],
  ["電池の種類が明確であること", "ニカド電池・ニッケル水素電池・リチウムイオン電池のいずれか"],
  ["異常がないこと", "破損・水濡れ・膨張などの異常がある電池は対象外"],
  ["端子を絶縁すること", "金属端子部分を透明なビニールテープで絶縁（セロテープ不可）"],
];

const STEPS = [
  {"t": "純正か互換かを確認する", "d": "電池の表面でメーカー名と型番を読みます。カメラ高く売れるドットコムは、純正品であることを最も重要な査定ポイントに挙げています。"},
  {"t": "劣化の表示と充電を確認する", "d": "本体のメニューで劣化度を表示できる機種があります。過放電で充電できない電池は大幅な減額になるとされています。"},
  {"t": "膨らみと端子を見る", "d": "膨張、端子のサビや腐食がないかを見ます。膨らんだ電池は充電も発送もせず、先に相談します。"},
  {"t": "端子カバー・充電器・元箱を集める", "d": "カメラ高く売れるドットコムは、端子カバーは短絡を防ぎ再販時の評価が高くなるとし、純正充電器とのセットも歓迎するとしています。"},
  {"t": "本体を売るなら電池を外して別に売らない", "d": "カメラ買取アローズは、バッテリーや充電器など重要な付属品が欠けていると大幅な減額や買取不可となる場合があるとしています。予備の電池だけを別に扱います。"},
  {"t": "送る前に運送会社の条件を確認する", "d": "日本郵便は、条件を満たさない、または満たしているかが不明なリチウム電池は航空機で運ばず、配達が1日〜4日程度遅れることがあるとしています。"},
];

const SUMMARY = [
  "電池だけの買取実績17件は500〜10,000円で、中央値は3,000円でした。このうちソニー・キヤノン・ライカの純正電池8件は1,000〜10,000円です。",
  "ソニー NP-FZ100 は4件あり、未使用1個が1,000円、純正3点が4,000円、2個セットは中古・ジャンクとも1,000円でした。カメラ高く売れるドットコムの参考価格は「〜2,500円前後」（未使用に近い純正品）で、実績の1個あたり500〜1,333円とは開きがあります。",
  "充電器だけの4件は、3件が100円、キヤノン LC-E19（動作確認済み・電源コード付）が4,000円でした。",
  "カメラ高く売れるドットコムは、互換品は買取が難しい場合が多く、膨張した電池は発火の危険があるため買取不可となる場合があるとしています。",
];

const LINKS = [
  {"href": "/guide/uru-mae/", "t": "カメラ・レンズを売る前の準備", "d": "付属品・データ削除・梱包の要点"},
  {"href": "/broken/dengen-hairanai/", "t": "電源が入らないカメラの売却", "d": "電池切れと故障の見分け方"},
  {"href": "/digital/mirrorless/", "t": "ミラーレスカメラ買取前の確認", "d": "付属品・初期化・型番"},
  {"href": "/guide/satsuei-kizai/", "t": "撮影機材の買取", "d": "ストロボ・ジンバル・業務用ビデオの実績"},
  {"href": "/guide/sutekata/", "t": "カメラの捨て方", "d": "小型家電リサイクルの回収と電池の外し方"},
  {"href": "/digital/drone/", "t": "ドローンの買取", "d": "ドローン用バッテリーの扱い"},
];

const FAQS = [
  {"q": "カメラのバッテリーだけでも売れますか？", "a": "高く売れるドットコムの実績には電池だけの買取が17件あり、500〜10,000円（中央値3,000円）でした。純正品や業務用の電池が中心です（2026年12月4日確認）。"},
  {"q": "互換バッテリーは買い取ってもらえますか？", "a": "カメラ高く売れるドットコムは、互換品は買取が難しい場合が多いとしています。実績では、互換電池4個と充電器のセットが2,500円、GoPro用の他社製電池10個（ジャンク）が500円でした（2026年12月4日確認）。"},
  {"q": "膨らんだバッテリーは売れますか？", "a": "カメラ高く売れるドットコムは、膨張した電池は発火の危険性があるため買取不可となる場合があるとしています。JBRC の回収も膨張した電池は対象外です。自治体の案内をご確認ください（2026年12月4日確認）。"},
  {"q": "充電器だけでも値が付きますか？", "a": "充電器だけの実績4件は、100円が3件、4,000円が1件でした。電池とのセット6件は1,000〜15,000円です（2026年12月4日確認）。"},
  {"q": "バッテリーをゆうパックで送れますか？", "a": "日本郵便は、条件を満たすリチウム電池に限り航空機で運び、それ以外は配達が1日〜4日程度遅れることがあるとしています。買取業者の宅配キットを使う場合は、業者の案内に従ってください（2026年12月4日確認）。"},
];

export default function GuideBatteryPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラのバッテリー買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CAMERA BATTERY</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラのバッテリー買取｜電池だけの買取実績17件の集計と、純正・互換・膨張品の扱い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          予備の電池や充電器だけが手元に残っている場合に、値が付くかどうかをまとめました。当サイトは買取相場を独自に推定していません。高く売れるドットコムの検索結果に載っている実績から電池と充電器を取り出して集計し、カメラ高く売れるドットコムの参考価格とあわせて示しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公式情報からわかること（{CHECKED}確認）</h2>
          <ul className="mt-4 space-y-3">
            {SUMMARY.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"当サイトの集計：電池・充電器の買取実績"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"高く売れるドットコムの「カメラ バッテリー」の検索結果1〜5ページ目（2026年10月4日〜11月26日・100件）から、カメラ本体・ドローン・バッテリーグリップなどを除き、電池と充電器だけの実績を取り出しました。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>件数</th><th>買取実績の範囲</th><th>中央値（当サイト集計）</th></tr>
              </thead>
              <tbody>
                {DATA_0.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1件に複数個の電池を含む実績があります（例：NP-FZ100 の3点セット）。金額は1件の合計です。「ソニー・キヤノン・ライカの純正電池」は、商品名に各社の型番が書かれているものです。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"電池だけの買取実績（17件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域（または拠点）です。同じ商品・同じ日・同じ金額の実績は1行にまとめました。"}
          </p>
          <PublishedPrices rows={DATA_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"電池と充電器のセット・充電器だけの買取実績（10件）"}</h2>
          <PublishedPrices rows={DATA_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの参考買取価格（純正・未使用に近い状態）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"公式ページには「新品・未使用品もしくは未使用に近い状態の純正品の参考価格」と注記されています。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>型番</th><th>対応カメラの例</th><th>参考買取価格（公式の表記）</th></tr>
              </thead>
              <tbody>
                {DATA_3.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 2026年12月4日確認。同じページのよくある質問では、相場を「1,000円〜12,000円前後」としており、表の金額とは幅が異なります。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"売れない電池の手放し方"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"値が付かない電池は、一般ごみに混ぜず、回収の条件を確かめてから手放します。JBRC は次の条件をすべて満たす電池を回収対象としています。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>JBRCの条件</th><th>確認すること</th></tr>
              </thead>
              <tbody>
                {DATA_4.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 2026年12月4日確認。対象外の電池や膨張した電池の出し方は、お住まいの自治体の案内をご確認ください。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"売る前に確認すること"}</h2>
          <div className="mt-3 space-y-5">
            {STEPS.map((s, i) => (
              <div key={s.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">{String(i + 1).padStart(2, "0")}</span>
                  {s.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">よくある質問</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{f.q}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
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

        <section className="mt-14">
          <h2 className="section-title mb-5">関連ページ</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                  <span className="font-display text-steel-900">{l.t}</span>
                  <span className="mt-1 block text-xs text-steel-500">{l.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-xs leading-loose text-steel-500">
          ※ 本ページの金額と条件は{CHECKED}時点の各公式サイトの掲載を書き写したもので、集計は当サイトが行いました。当サイトの相場ではありません。掲載内容は随時変わります。お申し込みの前に、各公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
