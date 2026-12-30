import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "防湿庫の買取｜東洋リビング・トーリハンなど買取実績19件の集計と目安・運び出しの条件【2026年12月30日更新】";
const DESC =
  "防湿庫本体を売る前に、高く売れるドットコムとカメラ高く売れるドットコムの買取実績19件（2026年6月10日〜11月25日）を型番別に集計し、公式の目安と並べました。大型の運び出し、付属品、電子ドライユニットの保証と修理、外形寸法と重量も確認しています。";
const PATH = "/guide/boushitsuko/";
const PAGE_DATE = "2026-12-04";
const CHECKED = "2026年12月4日";
const UPDATED = "2026-12-30";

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
  dateModified: UPDATED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {"name": "高く売れるドットコム 防湿庫買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/dry-cabinet/"},
  {"name": "カメラ高く売れるドットコム 防湿庫買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/751/"},
  {"name": "東洋リビング直販サイト アフターサービス", "url": "https://shopping.toyoliving.co.jp/afterservice.html"},
  {"name": "デジカメ Watch「クリーン効果が向上…東洋リビングの防湿庫「オートクリーンドライ」が進化」", "url": "https://dc.watch.impress.co.jp/docs/news/1485846.html"},
];

const TABLE_0: string[][] = [
  ["一般中古の合計", "18件", "1,000〜10,000円", "3,250円"],
  ["うち東洋リビング", "15件", "1,000〜10,000円", "4,000円"],
  ["うち東洋リビング以外（ホクト・トーリハン・ハクバ）", "3件", "1,000〜8,000円", "1,500円"],
  ["ED-41CAT2（39L・一般中古）", "3件", "5,000〜7,000円", "6,000円"],
  ["ED-120 で始まる型番（118L・一般中古）", "4件", "1,500〜7,000円", "3,500円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TOYO LIVING ED-240CAWP2 全自動防湿庫 237L カメラ レンズ 保管庫 中古（一般中古・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年11月25日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TOYO LIVING ED-41CAT AUTO CLEAN DRY オートクリーンドライ 防湿庫 東洋リビング カメラ周辺機器 中古（一般中古・愛知県）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TOYO LIVING ED-41CAT2 AUTO CLEAN DAY 東洋リビング オートクリーンドライ 防湿庫 カメラ 周辺機器 中古（一般中古・福岡県）", "kind": "買取実績", "value": "6,000円", "date": "2026年11月16日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-120CDB オートクリーンドライ 防湿庫 中古（一般中古・東京都）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月12日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-120CDB オートクリーンドライ 全自動防湿庫 118L カメラ周辺機器 中古（一般中古・滋賀県）", "kind": "買取実績", "value": "1,500円", "date": "2026年11月7日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-80CW 防湿庫 オートクリーンドライ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "2,500円", "date": "2026年11月7日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-80CAT BW オートクリーンドライ オートドライ 防湿庫 カメラ周辺機器 中古（一般中古・愛知県）", "kind": "買取実績", "value": "1,000円", "date": "2026年11月4日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-41CAT2 オートクリーンドライ 防湿庫 カメラ 周辺機器 TOYO LIVING 中古（一般中古・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年10月8日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "HOKUTO 防湿庫 HB-88EM 88L 2024年製 タッチパネル カメラ周辺機器 中古（一般中古・大阪府）", "kind": "買取実績", "value": "1,500円", "date": "2026年10月7日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング TOYO LIVING ED-165CDB オートクリーンドライ 防湿庫 縦型 中古（一般中古・愛知県）", "kind": "買取実績", "value": "4,000円", "date": "2026年9月13日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-266 オートドライ 全自動 防湿庫 カメラ 保管庫 267L 大容量 ドライボックス 中古（一般中古・北海道）", "kind": "買取実績", "value": "1,000円", "date": "2026年9月10日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DRY-CABI H-80D-M II 防湿庫 屋内用 トーリ・ハン ドライキャビ AC 100V 50/60Hz 16W カメラ 周辺 機器 中古（一般中古・福岡県）", "kind": "買取実績", "value": "1,000円", "date": "2026年8月17日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-160CAWP2 防湿庫 160L 光触媒機構付き TOYO LIVING カメラ周辺機器 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "2,000円", "date": "2026年8月16日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング オートクリーンドライ ED-120CDT 118L 防湿庫 中古（一般中古・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年8月14日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-80CATP2 全自動 防湿庫 オートクリーンドライ 77L カメラ周辺機器 未使用 未開封（未使用品・千葉県）", "kind": "買取実績", "value": "15,000円", "date": "2026年7月31日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-120CDB オートクリーンドライ 全自動 防湿庫 カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "7,000円", "date": "2026年7月28日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-80CATP2 防湿庫 保管 オートクリーンドライ カメラ 中古（一般中古・京都府）", "kind": "買取実績", "value": "10,000円", "date": "2026年7月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "HAKUBA ハクバ KED-P40E TC ブラック トレーディングカード トレカ 防湿庫 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "8,000円", "date": "2026年7月11日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TOYO LIVING ED-41CAT2 防湿庫（一般中古・茨城県）", "kind": "買取実績", "value": "7,000円", "date": "2026年6月10日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-165CATP3", "kind": "買取相場の目安（美品／中古品）", "value": "20,800〜28,600円／10,400〜15,600円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-120CATP3", "kind": "買取相場の目安（美品／中古品）", "value": "17,600〜24,200円／8,800〜13,200円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-80CATP3", "kind": "買取相場の目安（美品／中古品）", "value": "14,400〜19,800円／7,200〜10,800円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "東洋リビング ED-41CAT", "kind": "買取相場の目安（美品／中古品）", "value": "9,600〜13,200円／4,800〜7,200円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "トーリ・ハン PH-155W", "kind": "買取相場の目安（美品／中古品）", "value": "20,800〜28,600円／10,400〜15,600円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "トーリ・ハン PH-110", "kind": "買取相場の目安（美品／中古品）", "value": "16,000〜22,000円／8,000〜12,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ハクバ E-ドライボックス KED-40", "kind": "買取相場の目安（美品／中古品）", "value": "4,800〜6,600円／2,400〜3,600円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Re:CLEAN RC-50L", "kind": "買取相場の目安（美品／中古品）", "value": "4,800〜6,600円／2,400〜3,600円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIRUI HC50", "kind": "買取相場の目安（美品／中古品）", "value": "8,000〜11,000円／4,000〜6,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ナカトミ DB-76", "kind": "買取相場の目安（美品／中古品）", "value": "4,800〜6,600円／2,400〜3,600円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ホクト HB-88EM", "kind": "買取相場の目安（美品／中古品）", "value": "5,700〜7,900円／2,800〜4,300円", "date": "日付の記載なし"},
];

const TABLE_3: string[][] = [
  ["ED-41CAT2", "338×459×356mm", "8kg"],
  ["ED-55CAT2", "338×592×356mm", "10kg"],
  ["ED-80CATP3", "423×611×406mm", "14kg"],
  ["ED-120CATP3", "423×866×406mm", "19kg"],
];

const STEPS = [
  {"t": "型番と容量を書き写す", "d": "カメラ高く売れるドットコムは、メーカー・型番・容量で買取価格が大きく変わると説明しています。扉の内側や背面の銘板で型番と製造年を確認します。"},
  {"t": "電源を入れて湿度が下がるかを見る", "d": "湿度計と除湿ユニットの動作は査定の確認項目です。湿度計の針や数字が動くかを、数日おいて確かめます。"},
  {"t": "扉のパッキンと庫内のカビ・臭いを見る", "d": "パッキンの劣化、庫内のカビや臭いは査定額に影響すると説明されています。庫内を空にして確認し、そのまま申告します。"},
  {"t": "鍵・棚板・湿度計・ACアダプターをそろえる", "d": "棚板（引き出し）、波型レンズホルダー、鍵、取扱説明書、外付けのACアダプターがそろっていると、査定額が上がる傾向があるとされています。"},
  {"t": "階段・エレベーターの有無を伝える", "d": "出張を頼む場合は、設置場所の階と、階段や通路の幅を伝えます。中の機材も一緒に売るなら、点数も伝えます。"},
];

const SUMMARY = [
  "防湿庫の買取実績19件のうち、一般中古の18件は1,000〜10,000円で、中央値は3,250円でした。未使用・未開封の ED-80CATP2 は15,000円です。",
  "容量が大きいほど高い、とは言えない結果です。267Lの ED-266 は1,000円、237Lの ED-240CAWP2 は5,000円、160Lの ED-160CAWP2 は2,000円で、39Lの ED-41CAT2 の3件は5,000〜7,000円でした。",
  "公開されている目安より低い実績があります。ホクト HB-88EM（2024年製）の実績は1,500円で、公式の目安は中古品2,800〜4,300円です。",
  "電子ドライユニットの保証は、東洋リビングの場合オートクリーンドライが5年間、オートドライが8年間です。製造年と湿度の表示を確認しておくと、状態を説明しやすくなります。",
];

const LINKS = [
  {"href": "/situation/boushitsuko-seiri/", "t": "防湿庫・カメラバッグの整理", "d": "中に入っていた機材の区分方法"},
  {"href": "/guide/camera-bag/", "t": "カメラバッグの買取", "d": "バッグ単体の買取実績12件の集計"},
  {"href": "/broken/lens-kabi/", "t": "カビのあるレンズの売却", "d": "申告のしかたと受付条件"},
  {"href": "/guide/sankyaku/", "t": "三脚の買取", "d": "ジッツオ・マンフロットの買取実績19件の集計"},
  {"href": "/guide/hokan/", "t": "カメラの保管方法", "d": "湿度の目安とバッテリー・レンズのしまい方"},
];

const FAQS = [
  {"q": "防湿庫の買取相場はいくらですか？", "a": "当サイトの集計では、一般中古18件の中央値が3,250円（1,000〜10,000円）でした。カメラ高く売れるドットコムは「1,000円～30,000円前後」としています（2026年12月4日確認）。"},
  {"q": "防湿庫の中にカメラが入ったままでも売れますか？", "a": "カメラ高く売れるドットコムは、防湿庫単体のほか、庫内に保管されている機材やレンズをまとめて査定・買取できるとしています（2026年12月4日確認）。データの残るカードや撮影済みフィルムは、渡す前に取り出してください。"},
  {"q": "大型の防湿庫を運び出してもらえますか？", "a": "カメラ高く売れるドットコムは、出張買取であれば大型・大容量モデルでも査定員が訪問し、搬出まで対応するとしています（2026年12月4日確認）。"},
  {"q": "除湿しなくなった防湿庫は修理してから売るほうがよいですか？", "a": "東洋リビングは、保証期間を過ぎた場合の修理を有料とし、電子ドライユニットと湿度計を取り外して工場へ送るよう案内しています。一般中古の実績は1,000〜10,000円のため、修理費を払う前に現状のまま見積もりを取るのが基本です。"},
  {"q": "付属品がなくても売れますか？", "a": "カメラ高く売れるドットコムは買取可能としています。鍵・棚板・湿度計・説明書などがそろっていると査定額が上がる傾向があるとも説明しています（2026年12月4日確認）。"},
];

export default function GuideBoushitsukoPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "防湿庫の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DRY CABINET</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          防湿庫の買取｜買取実績19件の集計と、公式の目安・運び出し・付属品の条件
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={UPDATED}>{formatChecked(UPDATED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、防湿庫の買取相場を独自に推定していません。本ページでは、株式会社マーケットエンタープライズが運営する高く売れるドットコムとカメラ高く売れるドットコムの防湿庫ページに載っている買取実績を集計し、公式の目安、搬出の条件、メーカーの保証と並べてご説明します。中に入っていた機材の仕分け方は、別のページで整理しています。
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
          <h2 className="section-title mb-2">{"当サイトの集計：防湿庫の買取実績の中央値"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"2つの公式サイトの防湿庫ページに載っている実績から防湿庫本体を取り出し、同じ日付・金額・地域の重複を除きました。「防湿庫保管」と書かれたレンズ2件は除いています。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1つの会社が運営する2サイトの実績で、件数は少なめです。型番や年式による違いを断定できるものではありません。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"防湿庫の買取実績（19件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。ハクバ KED-P40E TC はトレーディングカード用の防湿庫です。2026年11月22日と25日の2件は、2026年12月30日に高く売れるドットコムの防湿庫ページで確認して追加しました。"}
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの目安（中古品・美品）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"「一般的な買取相場の目安」として載っている金額から、各メーカーの代表的な型番を書き写しました。参考価格で、状態・付属品・需給で変動すると注記されています。"}
          </p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"運び出しに関わる大きさと重さ（東洋リビングの例）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"宅配で送れるか、出張を頼むかを決めるために、外形寸法と重量を確認します。次の表は2023年の新製品発表の記事に載っている値です。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>型番</th><th>外形寸法</th><th>重量</th></tr>
              </thead>
              <tbody>
                {TABLE_3.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ デジカメ Watch の記事から書き写しました。カメラ高く売れるドットコムは、出張買取なら大型・大容量モデルでも査定員が自宅から搬出するとしています。"}</p>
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
          ※ 本ページの金額と条件は{CHECKED}時点（11月22日・25日の実績は2026年12月30日時点）の各公式サイトの掲載を書き写したもので、集計は当サイトが行いました。当サイトの相場ではありません。掲載内容は随時変わります。お申し込みの前に、各公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
