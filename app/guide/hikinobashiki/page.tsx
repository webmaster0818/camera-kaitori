import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "引き伸ばし機の買取｜本体17件の実績集計（中央値10,000円）とジャンクでも売れた例【2026年12月4日確認】";
const DESC =
  "写真用の引き伸ばし機を売る前に、高く売れるドットコムとカメラ高く売れるドットコムの実績から本体17件と暗室用品4件を集計しました。LPL・LUCKY・BESELER・DURST・FOCOMAT の金額、ジャンク区分の実績、ネガキャリアなどの付属品を公式の記載で確認しています。";
const PATH = "/guide/hikinobashiki/";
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
  {"name": "カメラ高く売れるドットコム 引き伸ばし機買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/2318/"},
  {"name": "高く売れるドットコム「引き伸ばし機」の買取実績（1ページ目）（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/keyword/%E5%BC%95%E3%81%8D%E4%BC%B8%E3%81%B0%E3%81%97%E6%A9%9F/"},
  {"name": "カメラ買取アローズ トップページ（買取対象外・減額対象の案内）", "url": "https://camera-arrows.com/"},
];

const DATA_0: string[][] = [
  ["本体の合計", "17件", "2,000〜220,000円", "10,000円"],
  ["ジャンクの区分", "12件", "3,000〜220,000円", "10,000円"],
  ["一般中古の区分", "5件", "2,000〜50,000円", "10,000円"],
  ["BESELER（ベセラー）", "4件", "3,000〜10,000円", "10,000円"],
  ["LPL", "4件", "7,000〜13,000円", "10,000円"],
  ["LUCKY（藤本写真工業）", "3件", "2,000〜15,000円", "5,000円"],
  ["DURST（ダースト）", "2件", "50,000〜220,000円", "135,000円"],
  ["ILFORD（MULTIGRADE 500）", "2件", "7,500〜10,000円", "8,750円"],
  ["部品・暗室用品", "4件", "1,000〜5,000円", "1,250円"],
];

const DATA_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "藤本写真工業 LUCKY ENLARGER 450M-S 引き伸ばし機 ラッキー 中古 ジャンク（ジャンク・愛知県）", "kind": "買取実績", "value": "5,000円", "date": "2026年10月23日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica Leitz FOCOMAT 1c 引き伸ばし機 Focotar レンズ 電球 セット 引伸機 ライカ ライツ フォコマート ジャンク（ジャンク・福岡県）", "kind": "買取実績", "value": "25,000円", "date": "2026年10月13日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "BESELER ベセラー 45MX 引き伸ばし機 写真現像機器 Aristo アリスト D2 Cold Light Head 通電確認済み ジャンク（ジャンク・東京都）", "kind": "買取実績", "value": "10,000円", "date": "2026年8月27日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Durst Laborator 1200 引伸機 引き伸ばし機 カメラ周辺機器 付属品多数 ジャンク（ジャンク・新潟県）", "kind": "買取実績", "value": "220,000円", "date": "2026年8月2日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LUCKY ラッキー SYSTEM700 VR70 カラー 引き伸ばし機 エンラージャー フィルム 写真 暗室 ジャンク（ジャンク・東京都）", "kind": "買取実績", "value": "15,000円", "date": "2026年6月10日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LPL 7700 PRO Black&White System Enlarger 引き伸ばし機 引伸機 モノクロ カメラ周辺機器 ジャンク（ジャンク・埼玉県）", "kind": "買取実績", "value": "7,000円", "date": "2026年6月8日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "オメガ OMEGA D5-V UNIVERSAL 4×5 引き伸ばし機 ジャンク（ジャンク・兵庫県）", "kind": "買取実績", "value": "10,000円", "date": "2026年5月24日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LUCKY 90M-D Classic 引き伸ばし機 カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "2,000円", "date": "2026年4月3日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "BESELER dichro 45S 引き伸ばし機 エンラージャー フィルム 写真 暗室 ダイクロ ベセラー ジャンク（ジャンク・東京都）", "kind": "買取実績", "value": "10,000円", "date": "2026年3月23日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LPL C7700 PRO カラー引き伸ばし機 カメラ周辺機器 カラー エルピーエル 中古（一般中古・東京都）", "kind": "買取実績", "value": "10,000円", "date": "2026年3月7日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LPL 7700 PRO Black&White System Enlarger 引き伸ばし機 引伸機 モノクロ カメラ周辺機器 ジャンク（ジャンク・神奈川県）", "kind": "買取実績", "value": "10,000円", "date": "2026年3月3日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ILFORD イルフォード MULTIGRADE 500H 500S 500CPM 引き伸ばし機 大型フレーム付き カメラ周辺機器 フィルム 現像 ジャンク（ジャンク・宮城県）", "kind": "買取実績", "value": "10,000円", "date": "2026年2月15日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ILFORD イルフォード MULTIGRADE 500H 500S 500CPM 引き伸ばし機 カメラ周辺機器 フィルム 現像 ジャンク 写真周辺 ジャンク（ジャンク・宮城県）", "kind": "買取実績", "value": "7,500円", "date": "2026年2月15日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DURST CLS501 写真引き伸ばし機 暗室関連用品 カメラ周辺機器 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "50,000円", "date": "2026年1月5日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "BESELER 45MXT 引き伸ばし機 引伸機 ADJUS-TABLE 8540 付 暗室用品 カメラ周辺 べセラー アジャステーブル 中古（一般中古・埼玉）", "kind": "買取実績", "value": "10,000円", "date": "2025年6月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Beseler 45MXT 引き伸ばし機 ジャンク（ジャンク・神奈川県）", "kind": "買取実績", "value": "3,000円", "date": "2025年5月1日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LPL C7700 PRO カラー引き伸ばし機（一般中古・東京都）", "kind": "買取実績", "value": "13,000円", "date": "2026年5月16日"},
];

const DATA_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "FUJI 富士 フジ デラックス ネガキャリアー DG120 引き伸ばし機用 レンズセット カメラ周辺機器 ジャンク（ジャンク・大阪府）", "kind": "買取実績", "value": "1,000円", "date": "2026年8月31日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "LPL Focus Scope フォーカススコープ ピントルーペ 暗室機材 引き伸ばし機用 カメラ周辺機器 中古（一般中古・千葉県）", "kind": "買取実績", "value": "1,000円", "date": "2026年8月8日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "BESELER 45MX 写真引き伸ばし機 ヘッドユニット ランプハウス 暗室用品 部品取り 中古（一般中古・東京都）", "kind": "買取実績", "value": "1,500円", "date": "2026年3月23日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Aristo D2 Cold Light Head コールドライトヘッド 暗室用光源 引き伸ばし機周辺機器 カメラ周辺機器 アリスト 中古（一般中古・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年3月23日"},
];

const DATA_3: string[][] = [
  ["LPL C7700 PRO（中判カラーヘッド）", "10,000円〜25,000円"],
  ["LPL C7454（大判4x5対応）", "8,000円〜20,000円"],
  ["LUCKY 90M-D", "8,000円〜20,000円"],
  ["FUJI S690", "3,000円〜10,000円"],
  ["BESELER 45MXT（大判対応）", "15,000円〜35,000円"],
  ["DURST Laborator 1200", "15,000円〜40,000円"],
  ["LEITZ FOCOMAT V35", "20,000円〜50,000円"],
];

const STEPS = [
  {"t": "銘板で機種名を確認する", "d": "カメラ高く売れるドットコムは、ヘッド部分や支柱の銘板からメーカー名やモデル番号を確認できるとしています。対応するネガのサイズ（35mm・6x6・6x7・4x5）も控えます。"},
  {"t": "ネガキャリアと引き伸ばしレンズを集める", "d": "各サイズのネガキャリア、EL-Nikkor や Fujinon-EX などのレンズ、レンズボード、専用の電源トランスがそろうほど査定額が上がりやすいとされています。"},
  {"t": "ランプとカラーヘッドの動作を見る", "d": "光源が点灯するか、カラーヘッドのフィルター（Y/M/C）が動くかを確認します。点灯しない場合はそのまま申告します。"},
  {"t": "分解しない", "d": "分解清掃は故障のおそれがあるため、無理に行わず現状のまま出すよう案内されています。台板やコンデンサーレンズのほこりを拭く程度にとどめます。"},
  {"t": "暗室用品をまとめて依頼する", "d": "イーゼルマスク・現像タンク・セーフライト・現像タイマーなどもまとめて査定できます。薬品の扱いは公式に記載がないため、残っている場合は先に確認してください。"},
  {"t": "大型機は出張を前提にする", "d": "重量があり支柱も長いため、運び出しと梱包を任せられる出張買取の可否と、階段の有無を申込時に伝えます。"},
];

const SUMMARY = [
  "引き伸ばし機本体の買取実績17件は2,000〜220,000円で、中央値は10,000円でした。7件が10,000円ちょうどで、5万円以上は2件（DURST CLS501 の50,000円、Durst Laborator 1200 の220,000円）だけです。",
  "17件のうち12件は「ジャンク」の区分です。ジャンクの中央値は10,000円、それ以外の5件の中央値も10,000円でした。",
  "公式の参考価格とは開きがあります。LPL C7700 PRO は参考価格10,000〜25,000円に対し実績は10,000円と13,000円、Durst Laborator 1200 は参考価格15,000〜40,000円に対し「付属品多数」の実績が220,000円でした。LUCKY 90M-D は参考価格8,000〜20,000円に対し、90M-D Classic の実績は2,000円です。",
  "カメラ高く売れるドットコムは、ランプ切れの場合でも買取可能とし、ランプ切れやサビがある場合は部品取り需要によって買取できる場合があるとしています。",
];

const LINKS = [
  {"href": "/film/", "t": "フィルムカメラの買取", "d": "動かない・古い機種の受付条件"},
  {"href": "/situation/ihin/", "t": "遺品・実家整理で出てきたカメラの売却", "d": "処分前の確認事項と出張買取"},
  {"href": "/situation/koujin-film-data/", "t": "故人のフィルム・データの扱い", "d": "売る前に残すものの確認"},
  {"href": "/guide/satsuei-kizai/", "t": "撮影機材の買取", "d": "ストロボ・照明・業務用ビデオの実績"},
  {"href": "/guide/oogata-camera/", "t": "大判カメラとは", "d": "4×5・8×10のサイズとリンホフ3機種の仕様"},
  {"href": "/guide/trouble/", "t": "カメラ買取のトラブル対処法", "d": "出張買取のクーリングオフと相談先"},
];

const FAQS = [
  {"q": "引き伸ばし機の買取相場はいくらですか？", "a": "当サイトの集計では、本体17件の中央値が10,000円（2,000〜220,000円）でした。カメラ高く売れるドットコムは1,000円〜50,000円前後を目安としています（2026年12月4日確認）。"},
  {"q": "動かない・ランプが切れた引き伸ばし機でも売れますか？", "a": "カメラ高く売れるドットコムは、ランプ切れの場合でも買取可能としています。集計した17件のうち12件はジャンクの区分で買い取られています（2026年12月4日確認）。値が付かない場合もあるため、写真を添えて先に確認してください。"},
  {"q": "引き伸ばしレンズやネガキャリアだけでも売れますか？", "a": "高く売れるドットコムの実績には、フジのネガキャリアーとレンズのセット1,000円、LPL のフォーカススコープ1,000円などがあります（2026年12月4日確認）。"},
  {"q": "現像タンクなどの暗室用品も一緒に売れますか？", "a": "カメラ高く売れるドットコムは、イーゼルマスク・現像タンク・セーフライトなどもまとめて査定できるとしています（2026年12月4日確認）。"},
  {"q": "LPL や LUCKY はいくらで売れていますか？", "a": "LPL の本体4件は7,000〜13,000円、LUCKY の3件は2,000〜15,000円でした（2026年12月4日確認）。"},
];

export default function GuideHikinobashikiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "引き伸ばし機の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">ENLARGER</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          引き伸ばし機の買取｜本体17件の買取実績の集計と、ジャンク品・暗室用品の扱い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          自宅や学校の暗室に残った引き伸ばし機を手放す前に、公式に公開されている実績と参考価格、確認しておく付属品をまとめました。当サイトは買取相場を独自に推定していません。株式会社マーケットエンタープライズが運営する2サイトの実績を重複を除いて集計しています。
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
          <h2 className="section-title mb-2">{"当サイトの集計：引き伸ばし機の買取実績"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"2つの公式サイトの実績から、同じ日・同じ金額・同じ機種の重複2件を除き、本体と部品・暗室用品を分けました。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1つの会社が運営する2サイトの実績で、期間は2025年5月1日〜2026年10月23日です。メーカー別の件数は少なく、付属品の内容もそろっていません。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"引き伸ばし機本体の買取実績（17件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域（または拠点）です。"}
          </p>
          <PublishedPrices rows={DATA_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"部品・暗室用品の買取実績（4件）"}</h2>
          <PublishedPrices rows={DATA_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの参考買取価格"}</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>参考買取価格（公式の表記）</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 2026年12月4日確認。公式には「金額は参考値です。時期・状態によって大きく変動する場合がございます」と注記されています。BESELER 45MXT の実績は10,000円と3,000円（ジャンク）でした。"}</p>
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
