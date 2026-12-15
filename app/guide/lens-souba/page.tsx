import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "交換レンズの買取相場｜大黒屋の12月の買取実績8件と3社の公開価格を同じレンズで比較【2026年12月11日確認】";
const DESC =
  "交換レンズ（カメラレンズ）の買取相場を、大黒屋の買取実績（2026年12月1日〜10日の8件を含む日付つき）とカメラのナニワ・カメラ買取アローズの買取上限価格で確認（2026年12月11日）。レンズ単体での売り方、実績と上限の違い、マウント違いの読み方を説明します。";
const PATH = "/guide/lens-souba/";
const PAGE_DATE = "2026-12-01";
const PAGE_UPDATED = "2026-12-11";
const CHECKED = "2026年12月1日";
const CHECKED2 = "2026年12月11日";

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
  dateModified: PAGE_UPDATED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  { name: "大黒屋 カメラレンズ買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/lens/" },
  { name: "カメラのナニワ レンズ買取ページ", url: "https://www.cameranonaniwa.co.jp/kaitori/lens/" },
  { name: "カメラ買取アローズ レンズページ", url: "https://camera-arrows.com/%e3%83%ac%e3%83%b3%e3%82%ba/" },
];

/** 同じレンズ（またはマウント違いの同じ設計）が2社に載っているもの */
const PAIR_ROWS: PublishedPriceRow[] = [
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "キヤノン カメラレンズ LENS RF 70-200mm F2.8 L IS USM 中古品", kind: "買取実績（買取参考価格）", value: "220,000円", date: "2026年11月13日" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "キヤノン RF70-200mm F2.8 L IS USM", kind: "参考買取価格（買取上限価格・税込）", value: "243,900円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "キヤノン カメラレンズ EF100-400mm F4.5-5.6L IS II USM 中古品", kind: "買取実績（買取参考価格）", value: "130,000円", date: "2026年11月12日" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "EF100-400mm F4.5-5.6L IS II USM", kind: "買取上限価格", value: "152,000円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "シグマ カメラレンズ 28-105mm F2.8 DG DN Art ソニーEマウント 中古品", kind: "買取実績（買取参考価格）", value: "152,000円", date: "2026年11月9日" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "シグマ 28-105mm F2.8 DG DN ライカLマウント用", kind: "参考買取価格（買取上限価格・税込）", value: "160,600円", date: "日付の記載なし（相場は日々変動と注記）" },
];

const DAIKOKU_ROWS: PublishedPriceRow[] = [
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ニコン カメラレンズ NIKKOR Z 24-120mm f/4 S 中古品", kind: "買取実績（買取参考価格）", value: "60,000円", date: "2026年11月26日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ソニー カメラレンズ FE 200-600mm F5.6-6.3 G OSS SEL200600G 中古品", kind: "買取実績（買取参考価格）", value: "130,000円", date: "2026年11月18日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "シグマ カメラレンズ 60-600mm Sports F4.5-6.3 DG OS HSM ニコンFマウント中古品", kind: "買取実績（買取参考価格）", value: "150,000円", date: "2026年11月15日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "タムロン カメラレンズ SP 150-600mm F/5-6.3 Di VC USD G2 A022N ニコンFマウント中古品", kind: "買取実績（買取参考価格）", value: "85,000円", date: "2026年11月14日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ソニー カメラレンズ FE 24mm F1.4 GM SEL24F14GM 中古品", kind: "買取実績（買取参考価格）", value: "75,000円", date: "2026年11月10日" },
];

/** 大黒屋 カメラレンズ買取ページの「カメラレンズ買取実績」に2026年12月11日に載っていた8件（表記どおり） */
const DAIKOKU_DEC_ROWS: PublishedPriceRow[] = [
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "キヤノン カメラレンズ LENS RF 28-70mm F2 L USM 中古品", kind: "買取実績（買取参考価格）", value: "230,000円", date: "2026年12月10日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "富士フイルム カメラレンズ XF 56mm F1.2 R WR 中古品", kind: "買取実績（買取参考価格）", value: "82,000円", date: "2026年12月9日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "シグマ カメラレンズ 24-70mm 1:2.8 DG Art キヤノンEFマウント 中古品", kind: "買取実績（買取参考価格）", value: "30,000円", date: "2026年12月8日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "キヤノン カメラレンズ LENS RF 70-200mm F4 L IS USM 中古品", kind: "買取実績（買取参考価格）", value: "100,000円", date: "2026年12月7日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "タムロン カメラレンズ 35-150mm F/2-2.8 Di III VXD A058Z ニコンZマウント 中古品", kind: "買取実績（買取参考価格）", value: "80,000円", date: "2026年12月5日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ニコン カメラレンズ NIKKOR Z 70-200mm f/2.8 VR S 中古品", kind: "買取実績（買取参考価格）", value: "185,000円", date: "2026年12月3日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ニコン カメラレンズ NIKKOR Z 20mm f/1.8 S 中古品", kind: "買取実績（買取参考価格）", value: "60,000円", date: "2026年12月1日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ニコン カメラレンズ AF NIKKOR 28mm 1:1.4 D Ai-S 中古品", kind: "買取実績（買取参考価格）", value: "102,000円", date: "2026年12月1日" },
];

const CAP_ROWS: PublishedPriceRow[] = [
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "キヤノン RF85mm F1.2 L USM DS", kind: "参考買取価格（買取上限価格・税込）", value: "273,100円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "キヤノン RF200-800mm F6.3-9 IS USM", kind: "参考買取価格（買取上限価格・税込）", value: "202,200円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ニコン NIKKOR Z 28-400mm f/4-8 VR", kind: "参考買取価格（買取上限価格・税込）", value: "124,800円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "タムロン 16-30mm F/2.8 Di III VXD G2（Model A064）", kind: "参考買取価格（買取上限価格・税込）", value: "79,000円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ニコン NIKKOR Z DX 16-50mm f/2.8 VR", kind: "参考買取価格（買取上限価格・税込）", value: "62,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "AF-S NIKKOR 70-200mm f/2.8E FL ED VR", kind: "買取上限価格", value: "228,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "M.ZUIKO DIGITAL ED 12-100mm F4.0 IS PRO", kind: "買取上限価格", value: "95,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "EF24-105mm F4L IS II USM", kind: "買取上限価格", value: "86,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "70-300mm F4-5.6", kind: "買取上限価格", value: "9,500円", date: "日付の記載なし" },
];

export default function LensSoubaPage() {
  const faqs = [
    {
      q: "交換レンズはボディと別に、レンズだけで売れますか？",
      a: "売れます。大黒屋はカメラレンズ買取ページで宅配・店頭・出張の3つの売却方法を案内し、「箱や充電器、レンズキャップがなくても査定可能です」と記載しています。2026年12月1日〜10日の買取実績8件もレンズ単体の行です（いずれも2026年12月11日確認）。カメラのナニワ・カメラ買取アローズもレンズの買取ページで買取上限価格を公開しています。",
    },
    {
      q: "カメラレンズの買取相場はどこで調べればよいですか？",
      a: "買取業者の公式サイトに載っている買取実績（いつ・いくらで買い取ったか）と、買取上限価格の一覧が手がかりになります。本ページでは、大黒屋・カメラのナニワ・カメラ買取アローズの公開値を2026年12月1日に書き写しました。当サイトは相場を算出していません。お手元のレンズと同じ名前・マウントの行を探し、値の種類と日付を確かめて読んでください。",
    },
    {
      q: "買取実績と買取上限価格は、どちらを目安にすればよいですか？",
      a: "買取上限価格は状態が良く付属品がそろった個体を前提にした上限側の値で、カメラのナニワは「買取価格を保証するものではありません」と注記しています。買取実績は実際に買い取った額ですが、その個体の状態と日付の値です。同じキヤノン RF70-200mm F2.8 L IS USM でも、大黒屋の実績（2026年11月13日）220,000円とナニワの上限243,900円が並びます（2026年12月1日確認）。幅として捉え、見積もりで確かめるのが確実です。",
    },
    {
      q: "マウントが違うと金額も違いますか？",
      a: "同じ設計のレンズでも、マウント違いは別の商品として載っています。例えばシグマ 28-105mm F2.8 DG DN は、大黒屋の実績がソニーEマウント用、カメラのナニワの上限価格がライカLマウント用でした（2026年12月1日確認）。比べるときはマウントまで一致する行を探してください。",
    },
    {
      q: "カビやくもりのあるレンズはどうなりますか？",
      a: "大黒屋はカメラレンズ買取ページで「レンズの曇りやボディの傷など、状態に不安があるカメラ・レンズも大丈夫です。動作不良品も査定・買取対応いたします。」と案内しつつ、メーカー別の買取価格表の注記ではレンズ内のカビ・くもりを減額対象としています。カメラのナニワはレンズ買取ページで、保管状態が悪いとカビやクモリが発生し査定に大きく影響すると説明しています（いずれも2026年12月1日確認）。見分け方と申告方法は、カビ・くもりのあるレンズの売却ページで説明しています。",
    },
    {
      q: "古いレンズ（オールドレンズ）の相場も同じように調べられますか？",
      a: "調べ方は同じですが、オールドレンズは公開されている例が少なく、状態の差も大きくなります。マウントと刻印の確認方法は、オールドレンズの買取ページで整理しています。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラレンズの買取相場", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">LENS PRICES</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          交換レンズ（カメラレンズ）の買取相場｜3社が公開する買取実績と上限価格を、同じレンズで並べて読む
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_UPDATED}>{formatChecked(PAGE_UPDATED)}</time>
        </p>
        <div className="mt-5 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <p className="kicker mb-2">交換レンズの買取：先に知っておくこと（{CHECKED2}確認）</p>
          <p className="text-sm leading-loose text-steel-800">
            交換レンズはボディと別に、レンズ単体で売れます。大黒屋の公開している直近の買取実績は、2026年12月1日〜10日の8件で30,000円〜230,000円でした（最高はキヤノン RF 28-70mm F2 L USM の230,000円・12月10日）。金額はレンズ名・マウント・状態で大きく変わるため、お手元のレンズと同じ名前・マウントの行で確かめてください。
          </p>
          <div className="mt-3 overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th scope="col" className="w-32 md:w-40">掲載社</th>
                  <th scope="col">公開している値</th>
                  <th scope="col">日付</th>
                  <th scope="col">売却方法（公式の案内）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><Link href="/kaitori/daikokuya/" className="underline underline-offset-4 hover:text-vermilion">大黒屋</Link></th>
                  <td className="text-[13px]">買取実績（買取参考価格）</td>
                  <td className="text-[13px]">買取日の記載あり</td>
                  <td className="text-[13px]">宅配・店頭・出張（{CHECKED2}確認）</td>
                </tr>
                <tr>
                  <th scope="row"><Link href="/kaitori/naniwa/" className="underline underline-offset-4 hover:text-vermilion">カメラのナニワ</Link></th>
                  <td className="text-[13px]">参考買取価格（買取上限価格・税込）</td>
                  <td className="text-[13px]">記載なし（相場は日々変動と注記）</td>
                  <td className="text-[13px]">宅配・店頭・出張（2026年11月23日確認）</td>
                </tr>
                <tr>
                  <th scope="row"><Link href="/kaitori/arrows/" className="underline underline-offset-4 hover:text-vermilion">カメラ買取アローズ</Link></th>
                  <td className="text-[13px]">買取上限価格（高価買取中のレンズ）</td>
                  <td className="text-[13px]">記載なし</td>
                  <td className="text-[13px]">宅配（100点以上の大口は出張。2026年12月8日確認）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、レンズの買取相場を独自に算出・推定していません。そのかわり、掲載社が公式サイトに載せている金額を、値の種類（買取実績／買取上限価格）と日付をつけたまま書き写しています。本ページの金額は、大黒屋・カメラのナニワ・カメラ買取アローズのレンズ買取ページを{CHECKED}と{CHECKED2}に確認したものです（表ごとに確認日を記載）。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公開値からわかること（{CHECKED}確認）</h2>
          <ul className="mt-4 space-y-3">
            {[
              "同じレンズが2社に載っていた3組では、いずれも大黒屋の買取実績が他社の上限価格より低い側にありました（RF70-200mm F2.8 L IS USM：実績220,000円／上限243,900円、EF100-400mm F4.5-5.6L IS II USM：実績130,000円／上限152,000円、シグマ 28-105mm F2.8 DG DN：実績152,000円〔Eマウント〕／上限160,600円〔Lマウント〕）。日付・状態・マウントが同じではないため、3組だけで一般化はできません。",
              "大黒屋の実績は買取日が書かれており、2026年11月9日〜26日の8件が載っていました。カメラのナニワとカメラ買取アローズの一覧には日付の記載がなく、ナニワは「買取相場は日々変動」と注記しています。",
              "上限価格は状態が良く付属品がそろった個体を前提にした上限側の値です。お手元のレンズの見積もりは、名前・マウント・状態・付属品を同じ内容でそろえて、2〜3社に依頼して比べます。",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">同じレンズが2社に載っていたもの</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            3社の公開一覧を照らし合わせ、同じ名前のレンズが2社に載っていたものを並べました。シグマ 28-105mm F2.8 DG DN はマウントが異なります。
          </p>
          <PublishedPrices rows={PAIR_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">大黒屋の12月の交換レンズ買取実績（{CHECKED2}確認）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            大黒屋のカメラレンズ買取ページに{CHECKED2}時点で載っていた買取実績8件（2026年12月1日〜10日）です。キヤノン RF・ニコン Z・富士フイルム X のミラーレス用と、一眼レフ用（キヤノンEFマウントのシグマ、ニコンのAF NIKKOR）が混在しています。同じ RF 70-200mm でも、F4 L IS USM（12月7日・100,000円）と下の表の F2.8 L IS USM（11月13日・220,000円）は別のレンズです。
          </p>
          <PublishedPrices rows={DAIKOKU_DEC_ROWS} checkedLabel={CHECKED2} />
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-steel-500">
            ※ {CHECKED2}に3社のページを確認し直したところ、カメラのナニワの参考買取価格の一覧は入れ替わっており、上の表のナニワの2行（RF70-200mm F2.8 L IS USM・シグマ 28-105mm F2.8 DG DN）は表示されていませんでした（2行は{CHECKED}時点の値です）。下の「上限価格」の表のナニワ5行・アローズ4行は、{CHECKED2}も同じ金額で表示されていました。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">大黒屋が公開しているレンズの買取実績（日付つき）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            大黒屋は「買取日時点での大黒屋店頭または宅配、出張での買取実績」と注記し、「同一商品であっても、状態や保証書・付属品の有無…によって買取価格は変わる場合がございます」としています。上の表に入れた3件以外の実績です。
          </p>
          <PublishedPrices rows={DAIKOKU_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">カメラのナニワ・カメラ買取アローズが公開している上限価格</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラのナニワは「こちらの価格は買取上限価格（税込）となり、買取価格を保証するものではありません」と注記しています。カメラ買取アローズは「高価買取中のレンズ」として買取上限価格を載せています。上の表に入れたもの以外の主な行です。
          </p>
          <PublishedPrices rows={CAP_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-5">お手元のレンズの相場を調べる手順</h2>
          <div className="space-y-5">
            {[
              { t: "鏡筒の表記を書き写す", d: "メーカー名・焦点距離・F値に加え、「L」「GM」「S」「Art」「G2」などのシリーズ表記、「IS」「VR」「OSS」などの手ぶれ補正の表記、型番（SEL200600G・A022N など）まで書き写します。公開一覧でも、こうした表記の違いで別の行になっています。" },
              { t: "マウントを確かめる", d: "レンズメーカー製（シグマ・タムロンなど）は、同じ名前でもキヤノン用・ニコン用・ソニー用・Lマウント用などに分かれます。後ろ側のマウント部の形か、元箱の表記で確かめます。" },
              { t: "値の種類と日付を見て読む", d: "実績なら買取日、上限価格なら注記を確認します。上限価格は状態が良い個体が前提で、実績はその個体の状態の値です。どちらもお手元のレンズの買取額を約束するものではありません。" },
              { t: "同じ情報で2〜3社に見積もりを依頼する", d: "レンズ名・マウント・カビやくもりの有無・付属品（前後キャップ・フード・元箱）を同じ内容でそろえて依頼すると、見積もりの差を比べやすくなります。" },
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
          <h2 className="section-title mb-4">出典（{CHECKED}・{CHECKED2}確認）</h2>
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
              { href: "/old-lens/", t: "オールドレンズの買取", d: "レンズ単体・カビありの受付条件" },
              { href: "/broken/lens-kabi/", t: "カビ・くもりのあるレンズの売却", d: "症状の見分け方と申告方法" },
              { href: "/mount/f-mount/", t: "ニコンFマウントのレンズ買取", d: "一眼レフ用バヨネットの仕様の幅" },
              { href: "/compare/", t: "買取業者の統一比較表", d: "査定料・送料・入金を同じ基準で比較" },
              { href: "/guide/sougankyou-souba/", t: "双眼鏡の買取相場", d: "買取実績12件の集計と上限価格12件" },
              { href: "/maker/sigma/", t: "シグマの買取", d: "レンズ・fp・dp Quattro の公開価格を5社で確認" },
              { href: "/guide/lens-shurui/", t: "カメラレンズの種類", d: "焦点距離・ズーム・特殊レンズの区分" },
              { href: "/guide/bouen-lens/", t: "望遠レンズの買取", d: "焦点距離別の買取実績と3社の公開価格" },
              { href: "/guide/sankyaku/", t: "三脚の買取", d: "ジッツオ・マンフロットの買取実績19件の集計" },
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
          ※ 本ページの金額は{CHECKED}・{CHECKED2}時点の各社公式サイトの掲載を書き写したもので、当サイトの相場ではありません。掲載内容は随時変わります。申込前に各社の公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
