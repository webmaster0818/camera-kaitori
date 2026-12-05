import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "トイカメラの買取｜ホルガ・ロモグラフィーの参考買取価格16件と、新品のトイデジの価格帯【2026年12月5日確認】";
const DESC =
  "トイカメラを売る前に、カメラ高く売れるドットコムが公開しているホルガ6区分・ロモグラフィー10機種の参考買取価格を並べ、下限と上限の中央値を集計しました。ケンコー・トキナーが販売しているデジタルのトイカメラ13機種の価格帯、フィルムの取り出しなど売る前の確認事項も整理しています。";
const PATH = "/guide/toy-camera/";
const PAGE_DATE = "2026-12-05";
const CHECKED = "2026年12月5日";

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
  { name: "カメラ高く売れるドットコム ホルガ 買取（運営：株式会社マーケットエンタープライズ）", url: "https://www.camera-takakuureru.com/articles/1214/1291/" },
  { name: "カメラ高く売れるドットコム ロモグラフィー 買取", url: "https://www.camera-takakuureru.com/articles/1214/1290/" },
  { name: "ケンコー・トキナー トイカメラ 製品一覧", url: "https://www.kenko-tokina.co.jp/imaging/camera/toycamera/" },
];

// 当サイトの集計：参考買取価格の下限・上限の中央値
const TABLE_0: string[][] = [
  ["ホルガ（本体5区分）", "5区分", "1,600円", "4,600円", "4,800円（120GN／120GFN・120CFN）"],
  ["ロモグラフィー", "10機種", "1,250円", "6,500円", "15,000円（Lomo LC-A オリジナル）"],
  ["ホルガの専用フラッシュ・アクセサリ類", "1区分", "600円", "1,600円", "1,600円"],
];

const ROWS_1: PublishedPriceRow[] = [
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 120N", kind: "参考買取価格", value: "1,300〜3,600円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 120GN／120GFN", kind: "参考買取価格", value: "1,700〜4,800円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 120CFN（カラーフラッシュ搭載）", kind: "参考買取価格", value: "1,700〜4,800円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 135／135BC（35mmフィルム機）", kind: "参考買取価格", value: "1,600〜4,600円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 120 Pinhole（ピンホール仕様）", kind: "参考買取価格", value: "1,400〜3,800円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "HOLGA 専用フラッシュ・アクセサリ類", kind: "参考買取価格", value: "600〜1,600円", date: "日付の記載なし" },
];

const ROWS_2: PublishedPriceRow[] = [
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Lomo LC-A（オリジナル／ロシア製）", kind: "参考買取価格帯", value: "3,000〜15,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Lomo LC-A+", kind: "参考買取価格帯", value: "2,000〜10,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Lomo LC-Wide", kind: "参考買取価格帯", value: "3,000〜12,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Diana F+（エディションによる）", kind: "参考買取価格帯", value: "1,000〜6,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Diana Mini", kind: "参考買取価格帯", value: "500〜3,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Belair X 6-12", kind: "参考買取価格帯", value: "2,000〜8,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "La Sardina", kind: "参考買取価格帯", value: "500〜3,500円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Spinner 360°", kind: "参考買取価格帯", value: "1,000〜5,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Lomo'Instant／Lomo'Instant Automat", kind: "参考買取価格帯", value: "1,500〜7,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Sprocket Rocket", kind: "参考買取価格帯", value: "1,000〜4,000円", date: "日付の記載なし" },
];

const ROWS_3: PublishedPriceRow[] = [
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "LoftyFactory Fragment 8 トイカメラ（未使用品・東京都）", kind: "買取実績", value: "6,000円", date: "2025年12月19日" },
];

// ケンコー・トキナーのトイカメラ一覧（オンラインショップの税込価格）
const TABLE_4: string[][] = [
  ["トイカメラ Pieni II", "5,500円"],
  ["トイカメラ Pieni III", "6,000円"],
  ["サンリオキャラクター トイカメラ", "6,480円"],
  ["キッズカメラ〈トイ・ストーリー〉", "7,000円"],
  ["キッズカメラ〈ミッキー＆ミニー〉", "7,000円"],
  ["サンリオキャラクター トイカメラ SWEETS", "7,200円"],
  ["トイカメラ Pieni M", "7,200円"],
  ["トイカメラ PIENIFLEX（ピエニフレックス）", "7,200円"],
  ["サンリオキャラクター トイカメラ STREET", "7,700円"],
  ["レトロデジ90", "7,700円"],
  ["トイカメラ PIENI 8", "7,700円"],
  ["ディズニーキャラクター トイカメラ", "9,091円"],
  ["トイカメラ PIENIFLEX M", "16,400円"],
];

const SUMMARY = [
  "カメラ高く売れるドットコムが公開しているホルガ本体5区分の参考買取価格は、下限の中央値が1,600円、上限の中央値が4,600円でした。最も高いのは 120GN／120GFN と 120CFN の4,800円です。",
  "同社のロモグラフィー10機種は、下限の中央値1,250円・上限の中央値6,500円で、ホルガより上限が高めです。最も高いのは Lomo LC-A（オリジナル／ロシア製）の15,000円で、Diana Mini と La Sardina は500円からとされています。",
  "ケンコー・トキナーが販売しているデジタルのトイカメラ13機種は、オンラインショップの税込価格で5,500〜16,400円（中央値7,200円）でした。本ページで確認した2社の公開ページには、これらの買取価格は載っていません。",
  "カメラ高く売れるドットコムは、フィルムが入ったままの送付を勧めておらず、入っていた場合は取り出さずにそのまま査定するとしています。申し込む前にフィルムを取り出し、現像を済ませます。",
];

const STEPS = [
  { t: "メーカー名と機種名を確かめる", d: "ホルガは「120N」「135BC」、ロモグラフィーは「LC-A+」「Diana F+」のように、本体やレンズ周りの表記で機種がわかります。ホルガは120フィルム機と35mmフィルム機（135）で区分が分かれています。" },
  { t: "フィルムを取り出して現像する", d: "カメラ高く売れるドットコムは、撮影中・撮影済みのフィルムが入ったままの送付は勧めておらず、入っていた場合は取り出さずに査定するとしています。" },
  { t: "シャッターと光漏れを確認する", d: "同社は、シャッター不良や過剰な光漏れなどの故障があるホルガも相談の対象とし、状態に応じて部品取りやコレクション需要として査定するとしています。" },
  { t: "箱・説明書・アクセサリをそろえる", d: "ロモグラフィーは、オリジナルの箱・取扱説明書・専用ケース・レンズセットがそろうと査定額が上がりやすいと説明されています。ホルガの専用フラッシュ「12S」やワイドスライドも評価が上がりやすい付属品とされています。" },
  { t: "デジタルのトイカメラはデータを消す", d: "ケンコー・トキナーの Pieni シリーズなどデジタル方式のトイカメラは、メモリーカードを抜き、本体に残った画像を消してから申し込みます。" },
];

const LINKS = [
  { href: "/film/", t: "フィルムカメラの買取", d: "動かない・古い機種の受付条件" },
  { href: "/digital/cheki/", t: "チェキ（instax）の買取", d: "機種別の買取実績10件と目安" },
  { href: "/guide/kachi-mikata/", t: "フィルムカメラ・オールドレンズの価値の見分け方", d: "機種・状態・付属品の確認ポイント" },
  { href: "/digital/compact/", t: "コンパクトデジタルカメラの買取", d: "受付条件と付属品の確認" },
];

const FAQS = [
  { q: "トイカメラは買取してもらえますか？", a: "カメラ高く売れるドットコムは、ホルガとロモグラフィーの買取ページを設け、機種別の参考買取価格を公開しています。ホルガ本体は1,300〜4,800円、ロモグラフィーは500〜15,000円の範囲です（2026年12月5日確認）。" },
  { q: "ホルガの買取価格はいくらですか？", a: "カメラ高く売れるドットコムの参考買取価格は、HOLGA 120N が1,300〜3,600円、120GN／120GFN と 120CFN が1,700〜4,800円、135／135BC が1,600〜4,600円です（2026年12月5日確認）。" },
  { q: "壊れたホルガでも売れますか？", a: "カメラ高く売れるドットコムは、シャッター不良や過剰な光漏れなど故障のあるホルガも相談の対象とし、状態に応じて部品取りやコレクション需要として査定するとしています（2026年12月5日確認）。" },
  { q: "フィルムが入ったままでも査定できますか？", a: "カメラ高く売れるドットコムは、フィルムが入ったままの送付は勧めていません。入っていた場合は取り出さずにそのまま査定するとしているため、申し込む前に取り出して現像を済ませてください（2026年12月5日確認）。" },
  { q: "ケンコーのトイカメラ（Pieni など）の買取価格はわかりますか？", a: "本ページで確認したカメラ高く売れるドットコムのホルガ・ロモグラフィーのページには、ケンコー・トキナーのトイカメラの買取価格は載っていません。新品の税込価格は5,500〜16,400円です（ケンコー・トキナーのオンラインショップ、2026年12月5日確認）。" },
];

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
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
  );
}

export default function GuideToyCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "トイカメラの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TOY CAMERA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          トイカメラの買取｜ホルガ・ロモグラフィーの参考買取価格16件と、新品のトイデジの価格帯
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、トイカメラの買取相場を独自に推定していません。本ページでは、カメラ高く売れるドットコムが公開しているホルガとロモグラフィーの参考買取価格を書き写して集計し、ケンコー・トキナーが販売しているデジタルのトイカメラの価格を添えてご説明します。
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
          <h2 className="section-title mb-2">当サイトの集計：参考買取価格の下限と上限の中央値</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラ高く売れるドットコムの2つのページに載っている参考買取価格の幅から、下限と上限をそれぞれ並べて中央値を出しました。
          </p>
          <SimpleTable head={["区分", "件数", "下限の中央値", "上限の中央値", "上限が最も高いもの"]} rows={TABLE_0} />
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 参考買取価格は1社の目安で、実際の買取実績ではありません。状態・付属品・市場動向で変わると注記されています。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ホルガの参考買取価格（6区分）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            同社は「当社の過去実績および市場相場をもとにした参考買取価格」としています。ホルガは1982年に香港で生まれた120フィルムのトイカメラと説明されています。
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ロモグラフィーの参考買取価格（10機種）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            同社は、ロモグラフィーを機種・エディション・付属品の有無で査定額が大きく変わるブランドとし、代表的なモデルの参考価格帯を載せています。
          </p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">トイカメラの買取実績</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ホルガの買取ページに「トイカメラの買取実績」として載っているのは、次の1件でした。
          </p>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">新品のデジタル・トイカメラの価格（ケンコー・トキナー13機種）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ケンコー・トキナーのトイカメラ製品一覧に載っている、オンラインショップの税込価格です。希望小売価格はいずれもオープン価格と表示されています。買取価格ではありません。
          </p>
          <SimpleTable head={["製品名", "オンラインショップの価格（税込）"]} rows={TABLE_4} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売る前に確認すること</h2>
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
