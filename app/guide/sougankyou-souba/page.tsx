import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "双眼鏡の買取相場｜スワロフスキーの買取実績5件、防振・ライカ・ツァイスの価格も集計【2026年12月確認】";
const DESC =
  "双眼鏡の買取相場を、高く売れるドットコムの買取実績とカメラのナニワの買取上限価格で確認しました。スワロフスキー・オプティックは実績5件で30,000〜180,000円（2019〜2024年）。防振双眼鏡と非防振の差、ライカ・ツァイスの価格も掲載しています（2026年12月確認）。";
const PATH = "/guide/sougankyou-souba/";
const PAGE_DATE = "2026-12-02";
const CHECKED = "2026年12月2日";
const UPDATED = "2026-12-15";
const SW_CHECKED = "2026年12月15日";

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
  { name: "高く売れるドットコム 双眼鏡買取ページ（運営：株式会社マーケットエンタープライズ）", url: "https://www.takakuureru.com/camera/binoculars/" },
  { name: "カメラのナニワ 双眼鏡・フィールドスコープ買取ページ", url: "https://www.cameranonaniwa.co.jp/kaitori/scope/" },
  { name: "高く売れるドットコム 買取実績一覧 39ページ目（スワロフスキー NL PURE・2026年12月15日確認）", url: "https://www.takakuureru.com/keyword/%E7%9C%BC%E9%8F%A1/39/" },
  { name: "高く売れるドットコム 買取実績一覧 40ページ目（スワロフスキー EL・2026年12月15日確認）", url: "https://www.takakuureru.com/keyword/%E7%9C%BC%E9%8F%A1/40/" },
  { name: "高く売れるドットコム 買取実績一覧 82ページ目（スワロフスキー pocket・2026年12月15日確認）", url: "https://www.takakuureru.com/keyword/%E7%9C%BC%E9%8F%A1/82/" },
];

const TK = "高く売れるドットコム";
const TK_HREF = "/kaitori/camera-takakuureru/";
const TK_KIND = "買取実績";

/** 高く売れるドットコムの双眼鏡の買取実績（ページ掲載の12件すべて。商品名・状態区分・日付・地域は公式の表記） */
const JISSEKI_ROWS: PublishedPriceRow[] = [
  { company: TK, href: TK_HREF, item: "Vixen ATERA II ビクセン アテラ 防振 双眼鏡 中古（一般中古・東京都）", kind: TK_KIND, value: "40,000円", date: "2026年11月13日" },
  { company: TK, href: TK_HREF, item: "Canon IMAGE STABILIZER 防振双眼鏡 12×32 IS ケース付き 良好 中古（程度良好・大阪府）", kind: TK_KIND, value: "24,000円", date: "2026年11月12日" },
  { company: TK, href: TK_HREF, item: "Vixen ATERA2 H12×30 チャコール 防振双眼鏡 ビクセン 中古（一般中古・福島県）", kind: TK_KIND, value: "37,500円", date: "2026年11月10日" },
  { company: TK, href: TK_HREF, item: "Canon キヤノン 10×42 L IS BINOCULARS 双眼鏡 中古（一般中古・愛知県）", kind: TK_KIND, value: "35,000円", date: "2026年11月5日" },
  { company: TK, href: TK_HREF, item: "Nikon ニコン 双眼鏡 PROSTAFF P7 プロスタッフ 8x30 8.7° 中古 良好（程度良好・福岡県）", kind: TK_KIND, value: "7,000円", date: "2026年11月2日" },
  { company: TK, href: TK_HREF, item: "VIXEN ビクセン APEX PRO アペックスプロ 双眼鏡 8×42 6.5° 中古（一般中古・広島県）", kind: TK_KIND, value: "1,000円", date: "2026年10月31日" },
  { company: TK, href: TK_HREF, item: "FUJINON 16×70 4° 双眼鏡 中古（一般中古・千葉県）", kind: TK_KIND, value: "5,000円", date: "2026年10月31日" },
  { company: TK, href: TK_HREF, item: "KOWA GENESIS 33 PROMINAR 10x33 双眼鏡 中古 美品（美品・広島県）", kind: TK_KIND, value: "7,000円", date: "2026年10月31日" },
  { company: TK, href: TK_HREF, item: "Vixen ATERA II ED H 16x50 WP 3.7° ブラックブラウン ビクセン 防振 双眼鏡 中古 良好（程度良好・東京都）", kind: TK_KIND, value: "72,000円", date: "2026年10月30日" },
  { company: TK, href: TK_HREF, item: "Vixen ビクセン ATERA II ED H16×50WP アテラ 双眼鏡 中古 美品（美品・静岡県）", kind: TK_KIND, value: "72,500円", date: "2026年10月22日" },
  { company: TK, href: TK_HREF, item: "Vixen ATERA II ED H 16×50WP ブラックブラウン 双眼鏡 16倍 50mm 中古 良好（程度良好・東京都）", kind: TK_KIND, value: "65,000円", date: "2026年10月18日" },
  { company: TK, href: TK_HREF, item: "Vixen ATERA II 14×42 WP 防振 双眼鏡 14倍 ビクセン アテラ 中古 良好（程度良好・東京都）", kind: TK_KIND, value: "43,000円", date: "2026年10月18日" },
];

const NANIWA_KIND = "参考買取価格（買取上限価格・税込）";
const NANIWA_DATE = "日付の記載なし（相場は日々変動と注記）";
const CAP_ROWS: PublishedPriceRow[] = [
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ライカ TRINOVID 10x50 BN", kind: NANIWA_KIND, value: "125,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ライカ 40293 ウルトラビット 8X42HD", kind: NANIWA_KIND, value: "60,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ライカ ウルトラビット 12x50 HD", kind: NANIWA_KIND, value: "55,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ツアイス Terra ED 10x42 グレー", kind: NANIWA_KIND, value: "35,800円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ツアイス ZEISS Conquest HDX 10×32", kind: NANIWA_KIND, value: "32,300円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ｽﾜﾛﾌｽｷｰ CL POCKET 10X25 グリーン", kind: NANIWA_KIND, value: "27,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "キヤノン 10X20 IS", kind: NANIWA_KIND, value: "23,800円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ライカ) トリノビット 10×25 BCA ブラック", kind: NANIWA_KIND, value: "22,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ケンコー ultraVIEW EX 8x42 DH", kind: NANIWA_KIND, value: "7,500円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ニコン MONARCH 7 8x42", kind: NANIWA_KIND, value: "5,000円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ニコン MONARCH M7 10X30", kind: NANIWA_KIND, value: "4,400円", date: NANIWA_DATE },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "カールツァイス(Carl Zeiss)Mono 6X18 T* 単眼鏡", kind: NANIWA_KIND, value: "4,000円", date: NANIWA_DATE },
];

/** スワロフスキー・オプティックの双眼鏡（高く売れるドットコムの買取実績一覧で確認できた5件） */
const SW_ROWS: PublishedPriceRow[] = [
  { company: TK, href: TK_HREF, item: "SWAROVSKI スワロフスキー NL PURE 8 X 42 双眼鏡 ケース 元箱あり 中古 美品（美品・愛知県）", kind: TK_KIND, value: "180,000円", date: "2024年9月13日" },
  { company: TK, href: TK_HREF, item: "SWAROVSKI EL 8.5×42 7.6° 双眼鏡 スワロフスキー 中古（一般中古・大阪府）", kind: TK_KIND, value: "40,000円", date: "2024年9月1日" },
  { company: TK, href: TK_HREF, item: "SWAROVSKI EL 10×32 双眼鏡 スワロフスキー 中古（一般中古・大阪府）", kind: TK_KIND, value: "30,000円", date: "2024年9月1日" },
  { company: TK, href: TK_HREF, item: "SWAROVSKI EL 8x32 WB 双眼鏡 バードウォッチング 中古（一般中古・愛知県）", kind: TK_KIND, value: "95,000円", date: "2024年8月21日" },
  { company: TK, href: TK_HREF, item: "SWAROVSKI スワロフスキー pocket 8×20 Gr 双眼鏡 ケース 箱付（一般中古・茨城県）", kind: TK_KIND, value: "35,000円", date: "2019年6月8日" },
];

/** 当サイトの集計（上の12件から算出） */
const SUMMARY = [
  { g: "12件すべて", n: "12件", range: "1,000〜72,500円", median: "36,250円" },
  { g: "防振双眼鏡（Vixen ATERA・Canon IS）", n: "8件", range: "24,000〜72,500円", median: "41,500円" },
  { g: "防振機能のない双眼鏡（Nikon・Vixen APEX PRO・FUJINON・KOWA）", n: "4件", range: "1,000〜7,000円", median: "6,000円" },
];

const BAND_ROWS = [
  { m: "Nikon（MONARCH HG／M7 など）", v: "3,000〜25,000円" },
  { m: "Canon（防振双眼鏡 IS シリーズ）", v: "8,000〜40,000円" },
  { m: "Kowa（BD／ゲノー など）", v: "3,000〜30,000円" },
  { m: "Vixen（アトレック／アスコット など）", v: "1,000〜10,000円" },
  { m: "ZEISS（Victory／Conquest など）", v: "10,000〜60,000円" },
  { m: "Leica／SWAROVSKI（上位機種）", v: "15,000〜100,000円" },
];

export default function SougankyouSoubaPage() {
  const faqs = [
    {
      q: "双眼鏡の買取相場はいくらですか？",
      a: "当サイトでは、高く売れるドットコムが公開している直近の買取実績12件（2026年10月18日〜11月13日）を集計しました。中央値は36,250円、範囲は1,000〜72,500円です。ただし12件のうち8件が防振双眼鏡で、防振機能のない4件の中央値は6,000円でした（2026年12月2日確認）。件数が少ないため、お手元の機種の値は見積もりで確かめてください。",
    },
    {
      q: "防振双眼鏡は高く売れますか？",
      a: "上の12件では、防振双眼鏡8件（Vixen ATERA シリーズ6件・Canon IS 2件）の実績が24,000〜72,500円で、中央値は41,500円でした。高く売れるドットコムも、防振機能付きのモデルは比較的高めに評価される傾向があると説明しています（2026年12月2日確認）。",
    },
    {
      q: "スワロフスキー・オプティックの双眼鏡の買取価格はいくらですか？",
      a: "高く売れるドットコムの買取実績では、NL PURE 8×42（美品）が180,000円、EL 8x32 WB が95,000円、EL 8.5×42 が40,000円、EL 10×32 が30,000円でした（2024年8〜9月の実績）。カメラのナニワの買取上限価格では、CL POCKET 10X25 が27,000円です（2026年12月2日確認）。シリーズと状態で差が大きいため、型番を伝えて現在の金額を確認してください。",
    },
    {
      q: "ライカやツァイスなど海外ブランドの双眼鏡はいくらですか？",
      a: "カメラのナニワの買取上限価格では、ライカ TRINOVID 10x50 BN が125,000円、ライカ ウルトラビット 8X42HD が60,000円、ツアイス Terra ED 10x42 が35,800円でした。ナニワは「買取価格を保証するものではありません」と注記しています。高く売れるドットコムの目安（2026年8月時点）は、ZEISS が10,000〜60,000円、Leica／SWAROVSKI（上位機種）が15,000〜100,000円です（いずれも2026年12月2日確認）。",
    },
    {
      q: "カビやくもりのある双眼鏡でも売れますか？",
      a: "高く売れるドットコムは「買取可能です」とし、清掃で改善する場合もあると説明しています。カメラのナニワは「カビやクモリは査定額の減額対象です」としています（いずれも2026年12月2日確認）。症状はそのまま申告してください。",
    },
    {
      q: "単眼鏡やオペラグラスも買い取ってもらえますか？",
      a: "カメラのナニワは美術鑑賞用の単眼鏡も「買取させていただきます」と回答し、Carl Zeiss Mono 6X18 T* 単眼鏡の買取上限価格4,000円を載せています。高く売れるドットコムは、オペラグラス・コンサート用の小型双眼鏡・防振双眼鏡も買取対象としています（いずれも2026年12月2日確認）。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "双眼鏡の買取相場", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">BINOCULARS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          双眼鏡の買取相場｜直近の買取実績12件と買取上限価格12件から、防振・非防振・海外ブランドの違いを読む
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={UPDATED}>{formatChecked(UPDATED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、双眼鏡の買取相場を独自に推定していません。本ページでは、高く売れるドットコム（掲載社のカメラ高く売れるドットコムと同じ株式会社マーケットエンタープライズが運営する総合買取サイト）の双眼鏡買取ページに載っている買取実績12件と、カメラのナニワの双眼鏡・フィールドスコープ買取ページに載っている買取上限価格12件を{CHECKED}に書き写し、実績12件を当サイトで集計しました。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公開値からわかること（{CHECKED}確認）</h2>
          <ul className="mt-4 space-y-3">
            {[
              "高く売れるドットコムの直近の買取実績12件（2026年10月18日〜11月13日）は、中央値36,250円・範囲1,000〜72,500円でした。12件のうち8件が防振双眼鏡（Vixen ATERA シリーズ6件・Canon IS 2件）です。",
              "防振双眼鏡8件の中央値は41,500円、防振機能のない4件の中央値は6,000円で、約7倍の差がありました。最も高かったのは Vixen ATERA II ED H16×50WP の72,500円（美品）、最も低かったのは Vixen APEX PRO 8×42 の1,000円（一般中古）です。",
              "カメラのナニワの買取上限価格12件では、ライカの4機種が22,000〜125,000円、ニコンの2機種が4,400円・5,000円でした。同じブランドでも機種による差が大きく、ブランド名だけでは金額を判断できません。",
              "実績は1社の直近12件だけで、件数が少なく、掲載される品目にも偏りがあります。一般化はできないため、お手元の双眼鏡は、メーカー・機種名・倍率×口径・状態を同じ内容でそろえて2〜3社に見積もりを依頼して比べます。",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">スワロフスキー・オプティックの双眼鏡の買取価格（実績5件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            高く売れるドットコムの買取実績一覧で確認できたスワロフスキーの双眼鏡は5件で、範囲は30,000〜180,000円でした（{SW_CHECKED}確認）。最も高いのは美品の NL PURE 8×42 です。同じ EL シリーズでも30,000〜95,000円の差があります。実績は2019年と2024年のもので、現在の買取価格ではありません。
          </p>
          <PublishedPrices rows={SW_ROWS} checkedLabel={SW_CHECKED} />
          <p className="mt-3 max-w-3xl text-sm leading-loose text-steel-600">
            新しい時点の目安としては、カメラのナニワの CL POCKET 10X25 グリーンの買取上限価格が27,000円（{CHECKED}確認）、高く売れるドットコムの「Leica／SWAROVSKI（上位機種）」の価格帯が15,000〜100,000円（2026年8月時点・{SW_CHECKED}確認）です。査定の前に、シリーズ名（NL Pure・EL・CL など）、倍率×口径、ケースと元箱の有無を控えておくと、複数社の金額を同じ条件で比べられます。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">当サイトの集計：買取実績12件の中央値（防振・非防振別）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            下の表の12件を、商品名に「防振」「IS」を含むもの（防振双眼鏡）と含まないものに分けて集計しました。中央値は件数が偶数のため、中央の2件の平均です。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>区分</th>
                  <th>件数</th>
                  <th>買取実績の範囲</th>
                  <th>中央値（当サイト集計）</th>
                </tr>
              </thead>
              <tbody>
                {SUMMARY.map((r) => (
                  <tr key={r.g}>
                    <th className="text-[13px]">{r.g}</th>
                    <td className="text-[13px]">{r.n}</td>
                    <td className="text-[13px] whitespace-nowrap">{r.range}</td>
                    <td className="text-[13px] whitespace-nowrap">{r.median}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">
            ※ 出典：高く売れるドットコム 双眼鏡買取ページの「双眼鏡の買取実績」に{CHECKED}時点で掲載されていた12件。高く売れるドットコムは「買取実績は製品の状態や買取時の市場相場によって変動いたしますので、あくまで参考価格となります」と注記しています。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">高く売れるドットコムの双眼鏡の買取実績（12件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            商品名のあとの括弧内は、公式に書かれている状態の区分（一般中古・程度良好・美品）と買取した地域です。
          </p>
          <PublishedPrices rows={JISSEKI_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">カメラのナニワが公開している双眼鏡・単眼鏡の上限価格（12件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラのナニワは「こちらの価格は買取上限価格（税込）となり、買取価格を保証するものではありません」「買取相場は日々変動いたします」と注記しています。上限価格は状態が良く付属品がそろった個体を前提とした値です。
          </p>
          <PublishedPrices rows={CAP_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">高く売れるドットコムのメーカー別の目安（2026年8月時点）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            高く売れるドットコムは、メーカー・シリーズごとの買取価格帯の目安を「2026年8月時点の相場をもとにした参考価格」として載せ、ページ上部の実績とは異なると注記しています。上の実績12件より古い時点の値です。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>メーカー・シリーズ（公式の表記）</th>
                  <th>買取価格帯の目安（公式の表記）</th>
                </tr>
              </thead>
              <tbody>
                {BAND_ROWS.map((r) => (
                  <tr key={r.m}>
                    <th className="text-[13px]">{r.m}</th>
                    <td className="text-[13px] whitespace-nowrap">{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">
            ※ ニコン MONARCH M7 10X30 は、カメラのナニワの上限価格が4,400円で、高く売れるドットコムの Nikon の目安（3,000〜25,000円）の下限に近い値でした（{CHECKED}確認）。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">お手元の双眼鏡の相場を調べる手順</h2>
          <div className="space-y-5">
            {[
              { t: "本体の表記を書き写す", d: "メーカー名・シリーズ名（ATERA・MONARCH・Conquest など）に加え、「10×42」のような倍率×口径、「8.7°」などの実視界、「IS」「防振」「ED」「WP」「HD」の表記まで書き写します。公開一覧でも、こうした表記の違いで別の行になっています。" },
              { t: "防振かどうかを確かめる", d: "電池を入れて使う防振双眼鏡は、上の集計では防振機能のないものと金額の水準が大きく違いました。電池を入れて防振スイッチが働くかを確かめ、結果をそのまま申告します。" },
              { t: "光学系の状態を見る", d: "高く売れるドットコムは、レンズ内部のカビやくもり、コーティングの劣化、貼り合わせレンズのバルサム切れ、左右の像がずれる光軸のずれを査定のポイントに挙げています（2026年12月2日確認）。明るい方向を見て、片目ずつ曇りや二重像がないかを確かめます。" },
              { t: "付属品をそろえて2〜3社に見積もりを依頼する", d: "専用ケース・ストラップ・対物／接眼キャップ・外箱・保証書をそろえ、同じ情報で2〜3社に見積もりを依頼すると比べやすくなります。カメラのナニワは、メーカーでオーバーホールした場合は修理票も持参するよう案内しています（2026年12月2日確認）。" },
            ].map((s, i) => (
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
            {faqs.map((f) => (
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
            {[
              { href: "/guide/lens-souba/", t: "カメラレンズの買取相場", d: "3社の買取実績・上限価格を同じレンズで比較" },
              { href: "/guide/tentai-bouenkyou/", t: "天体望遠鏡の買取", d: "買取実績26件を鏡筒・赤道儀・パーツ別に集計" },
              { href: "/broken/lens-kabi/", t: "カビ・くもりのあるレンズの売却", d: "症状の見分け方と申告方法" },
              { href: "/kaitori/naniwa/", t: "カメラのナニワの買取条件", d: "査定料・送料・入金の公式記載" },
              { href: "/situation/tairyou/", t: "カメラ・レンズを大量に売る場合の進め方", d: "リスト化と出張・宅配の使い分け" },
            ].map((l) => (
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
          ※ 本ページの金額は{CHECKED}時点の各社公式サイトの掲載を書き写したもので、集計は当サイトが行いました。当サイトの相場ではありません。掲載内容は随時変わります。申込前に各社の公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
