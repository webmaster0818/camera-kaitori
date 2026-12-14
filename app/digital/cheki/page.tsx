import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "チェキ（instax）の買取｜mini Evo・mini 90・SQ6 など実績10件と機種別の目安・動作確認【2026年12月4日確認】";
const DESC =
  "チェキ（instax）を売る前に、カメラ高く売れるドットコムの買取実績10件と目安を機種別に並べました。mini 90 の実績と目安の差、mini・SQUARE・WIDE のフィルムの大きさによる見分け方、フィルム排出・電池室・データの確認も整理しています。";
const PATH = "/digital/cheki/";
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
  {"name": "カメラ高く売れるドットコム チェキ買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/2597/"},
  {"name": "フジヤカメラ その他カメラの高額買取商品一覧", "url": "https://www.fujiya-camera.co.jp/shop/e/ec-kkoc/"},
  {"name": "富士フイルム「チェキ」instax 公式サイト 歴代チェキの歩み", "url": "https://instax.jp/history/"},
  {"name": "富士フイルム「チェキ」instax 公式サイト フィルム製品一覧", "url": "https://instax.jp/item/film/"},
  {"name": "FUJIFILM instax 公式サイト（英語）フィルム・製品の区分", "url": "https://www.instax.com/film/"},
  {"name": "富士フイルム「チェキ」instax 公式サイト カメラ製品一覧", "url": "https://instax.jp/item/camera/"},
];

const TABLE_0: string[][] = [
  ["合計", "10件", "6,000〜12,000円", "8,000円"],
  ["instax mini Evo", "3件", "7,000〜9,000円", "8,000円"],
  ["instax mini 90（未使用品1件を含む）", "3件", "7,000〜12,000円", "10,000円"],
  ["instax SQUARE SQ6", "2件", "7,000〜8,000円", "7,500円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax mini Evo ハイブリッドインスタントカメラ チェキ コンデジ 中古（一般中古・東京都）", "kind": "買取実績", "value": "9,000円", "date": "2026年11月16日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax SQ6 チェキ インスタントカメラ 富士フイルム 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "7,000円", "date": "2026年10月26日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM insta mini Evo ハイブリッド インスタント カメラ チェキ 富士フィルム 中古 良好（程度良好・京都府）", "kind": "買取実績", "value": "8,000円", "date": "2026年9月30日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax WIDE 400 インスタントカメラ チェキ ワイド グリーン カメラ 写真 中古 良好（程度良好・東京都）", "kind": "買取実績", "value": "8,000円", "date": "2026年9月29日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax mini Evo ハイブリッドインスタントカメラ チェキ コンデジ 中古（一般中古・東京都）", "kind": "買取実績", "value": "7,000円", "date": "2026年9月29日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax mini90 NEO CLASSIC チェキ カメラ 富士フィルム 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "7,000円", "date": "2026年9月1日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM 富士フイルム instax SQUARE SQ6 インスタントカメラ チェキ ブラッシュゴールド 中古 良好（程度良好・大阪府）", "kind": "買取実績", "value": "8,000円", "date": "2026年7月9日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "富士フイルム instax カメラ 鬼滅の刃 禰豆子 鬼滅 チェキBOX チェキ インスタントカメラ 開封済 未使用（未使用品・大阪府）", "kind": "買取実績", "value": "6,000円", "date": "2026年6月19日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax mini90 NEO CLASSIC チェキ（未使用品・福岡県）", "kind": "買取実績", "value": "12,000円", "date": "2026年4月4日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJIFILM instax mini 90 チェキ（一般中古・茨城県）", "kind": "買取実績", "value": "10,000円", "date": "2026年2月25日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini Evo（限定・コラボ）", "kind": "買取相場の目安（美品／中古品）", "value": "13,000〜18,000円／6,500〜9,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini Evo（通常色）", "kind": "買取相場の目安（美品／中古品）", "value": "10,000〜14,000円／5,000〜8,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 99", "kind": "買取相場の目安（美品／中古品）", "value": "10,000〜14,000円／5,000〜7,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini LiPlay", "kind": "買取相場の目安（美品／中古品）", "value": "7,000〜10,000円／3,500〜5,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 90", "kind": "買取相場の目安（美品／中古品）", "value": "19,500〜27,000円／9,800〜15,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 40", "kind": "買取相場の目安（美品／中古品）", "value": "8,000〜11,500円／4,000〜6,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 12", "kind": "買取相場の目安（美品／中古品）", "value": "5,500〜8,000円／3,000〜4,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 11", "kind": "買取相場の目安（美品／中古品）", "value": "4,500〜6,500円／2,500〜3,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini 8 / 8+", "kind": "買取相場の目安（美品／中古品）", "value": "3,000〜4,500円／1,500〜2,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax SQUARE SQ40", "kind": "買取相場の目安（美品／中古品）", "value": "8,000〜11,500円／4,000〜6,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax SQUARE SQ6", "kind": "買取相場の目安（美品／中古品）", "value": "6,500〜9,000円／3,000〜5,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax SQUARE SQ20", "kind": "買取相場の目安（美品／中古品）", "value": "10,000〜14,000円／5,000〜7,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax WIDE 400", "kind": "買取相場の目安（美品／中古品）", "value": "9,000〜12,500円／4,500〜7,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax WIDE 300", "kind": "買取相場の目安（美品／中古品）", "value": "6,000〜8,500円／3,000〜4,500円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "instax mini Link 2（プリンター）", "kind": "買取相場の目安（美品／中古品）", "value": "5,000〜7,500円／2,500〜4,000円", "date": "日付の記載なし"},
];

const ROWS_3: PublishedPriceRow[] = [
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "INSTAX Pal 2 ブラック", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "6,000円／6,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "INSTAX Pal 2 ホワイト", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "6,000円／6,000円", "date": "日付の記載なし"},
];

const TABLE_4: string[][] = [
  ["mini", "54×86mm", "46×62mm", "mini 10（1998年）・mini 90（2013年）・mini 11（2020年）・mini Evo（2021年）"],
  ["SQUARE", "72×86mm", "62×62mm", "SQ10（2017年）・SQ6（2018年）・SQ1（2020年）"],
  ["WIDE", "108×86mm", "99×62mm", "WIDE 200（2000年）・WIDE 400"],
];

const STEPS = [
  {"t": "電池を入れて電源とレンズの動きを見る", "d": "カメラ高く売れるドットコムは、電源が入るか、レンズが繰り出すかを最初に確認するとしています。電池を入れたまま長期間置いたものは、電池室の液漏れとサビを見ます。"},
  {"t": "フィルムの排出を確かめる", "d": "フィルムが正常に送られ、異音や詰まりがないかは査定の重要な項目とされています。残っているフィルムの有無と、最後に使った時期を申告します。"},
  {"t": "フラッシュとアプリの接続を見る", "d": "フラッシュの発光と自動露出、ハイブリッド機では液晶・ボタン・スマートフォンとの接続も確認の対象です。"},
  {"t": "カードと本体の画像を消す", "d": "ハイブリッド機はメモリーカードを抜き、本体に残った画像と接続情報を初期化します。操作は機種の取扱説明書で確認してください。"},
  {"t": "箱・ストラップ・接写レンズをそろえる", "d": "限定モデルの元箱、専用ストラップ、接写レンズ、カラーフィルター、充電ケーブルがあると評価が上がるとされています。貼ったステッカーの跡は減額の対象になる場合があります。"},
];

const SUMMARY = [
  "チェキの買取実績10件は6,000〜12,000円で、中央値は8,000円でした。mini Evo の3件は7,000〜9,000円、SQ6 の2件は7,000〜8,000円です。",
  "mini 90 は目安と実績の差が大きい機種です。公式の目安は中古品9,800〜15,000円・美品19,500〜27,000円ですが、実績は一般中古が7,000円と10,000円、未使用品が12,000円でした。",
  "一方、SQ6 の実績（一般中古7,000円・程度良好8,000円）は、目安の中古品3,000〜5,000円を上回っています。目安の表だけで金額を決めず、現物で見積もりを取ります。",
  "チェキは使うフィルムの大きさで mini・SQUARE・WIDE に分かれます。デジタルの記録機能を持つハイブリッド機は、メモリーカードと本体内の画像の確認が必要です。",
];

const LINKS = [
  {"href": "/guide/cheki-film-hokan/", "t": "チェキのフィルムの保存方法", "d": "未使用フィルムと写真の保管・冷蔵・X線の注意"},
  {"href": "/maker/fujifilm/", "t": "富士フイルムのカメラ買取", "d": "デジタル機と中判フィルム機の区別"},
  {"href": "/digital/compact/", "t": "コンパクトデジタルカメラの買取", "d": "受付条件と付属品の確認"},
  {"href": "/film/", "t": "フィルムカメラの買取", "d": "動かない・古い機種の受付条件"},
  {"href": "/guide/toy-camera/", "t": "トイカメラの買取", "d": "ホルガ・ロモグラフィーの参考買取価格16件"},
  {"href": "/guide/uru-mae/", "t": "カメラ・レンズを売る前の準備", "d": "付属品・データ削除・梱包の要点"},
  {"href": "/guide/neagari/", "t": "カメラの値上がり", "d": "チェキ用フィルム・instax の2026年の価格改定"},
];

const FAQS = [
  {"q": "チェキの買取相場はいくらですか？", "a": "カメラ高く売れるドットコムの実績10件は6,000〜12,000円で、中央値は8,000円でした。同社はエントリーモデルを1,500円〜8,000円程度としています（2026年12月4日確認）。"},
  {"q": "古いチェキでも売れますか？", "a": "カメラ高く売れるドットコムは、1998年発売の初代から mini 8・mini 9・mini 90 などの旧モデルまで買取可能としています（2026年12月4日確認）。"},
  {"q": "mini Evo はいくらで売れますか？", "a": "実績3件は7,000〜9,000円で、公式の目安は通常色の中古品が5,000〜8,000円、限定・コラボの中古品が6,500〜9,500円です（2026年12月4日確認）。"},
  {"q": "箱や説明書がなくても売れますか？", "a": "カメラ高く売れるドットコムは、本体のみでも買取可能な場合が多いとしています。箱・説明書・ストラップ・フィルム・充電器などがそろうほうが査定額は上がると説明されています（2026年12月4日確認）。"},
  {"q": "チェキのプリンター（Link）も売れますか？", "a": "カメラ高く売れるドットコムの買取対象に instax Link シリーズがあり、mini Link 2 の目安は中古品2,500〜4,000円です（2026年12月4日確認）。"},
];

export default function DigitalChekiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "チェキの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">INSTAX</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          チェキ（instax）の買取｜機種別の買取実績10件と目安、mini・SQUARE・WIDE の見分け方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、チェキの買取相場を独自に推定していません。本ページでは、カメラ高く売れるドットコムのチェキの買取実績と目安、フジヤカメラの高額買取商品を書き写し、富士フイルムの公式サイトで確認した発売時期とフィルムの大きさを添えてご説明します。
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
          <h2 className="section-title mb-2">{"当サイトの集計：チェキの買取実績の中央値"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"カメラ高く売れるドットコムのチェキ買取ページに載っている10件を、機種ごとに分けました。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>区分</th><th>件数</th><th>買取実績の範囲</th><th>中央値（当サイト集計）</th></tr>
              </thead>
              <tbody>
                {TABLE_0.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1社の直近の実績で件数が少なく、限定色・コラボモデルの比較はできません。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"チェキの買取実績（10件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。"}
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの目安（機種別）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"同社が「一般的な買取相場の目安」としている金額から書き写しました。状態・付属品・需給で変動すると注記されています。"}
          </p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"フジヤカメラの高額買取商品にある instax"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"「その他カメラ」の高額買取商品64件のうち、INSTAX の名が付くものは Pal 2 の2色だけでした。Pal 2 はフィルムを使わない小型のデジタルカメラです。"}
          </p>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"フィルムの大きさによる見分け方"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"機種名が消えている場合は、使うフィルムの種類で系統を分けます。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>種類</th><th>フィルム全体</th><th>写真の部分</th><th>代表的な機種（公式の発売時期）</th></tr>
              </thead>
              <tbody>
                {TABLE_4.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 大きさは富士フイルムのフィルム製品一覧、発売時期は「歴代チェキの歩み」から書き写しました。"}</p>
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
