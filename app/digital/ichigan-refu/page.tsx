import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "一眼レフの買取価格｜公開されている買取実績6件と、同じ機種の2社の公開価格の比較【2026年12月5日確認】";
const DESC =
  "デジタル一眼レフの買取価格を、カメラ高く売れるドットコムの買取実績6件・機種別の目安14機種と、フジヤカメラの高額買取商品6機種から並べました。EOS 5D Mark IV・D850・D780 など同じ機種で2社の公開価格を比べ、実績と目安の差も集計しています。";
const PATH = "/digital/ichigan-refu/";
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
  { name: "カメラ高く売れるドットコム 一眼レフカメラ 買取（運営：株式会社マーケットエンタープライズ）", url: "https://www.camera-takakuureru.com/articles/105/" },
  { name: "カメラ高く売れるドットコム Nikon（ニコン）Dシリーズ 買取", url: "https://www.camera-takakuureru.com/articles/554/" },
  { name: "カメラ高く売れるドットコム Canon（キヤノン）EOSシリーズ 買取", url: "https://www.camera-takakuureru.com/articles/556/" },
  { name: "フジヤカメラ 高額買取商品一覧（Canon）", url: "https://www.fujiya-camera.co.jp/shop/e/ec-kkcn/" },
  { name: "フジヤカメラ 高額買取商品一覧（Nikon）", url: "https://www.fujiya-camera.co.jp/shop/e/ec-kknk/" },
];

// 当サイトの集計：カメラ高く売れるドットコムの一眼レフ（ミラーレス・レンズを除く）の買取実績6件
const TABLE_0: string[][] = [
  ["合計", "6件", "10,000〜50,000円", "30,000円"],
  ["ニコン（D3X・D7500・D3400）", "3件", "30,000円（3件とも）", "30,000円"],
  ["キヤノン（EOS 6D Mark II・Kiss X9・Kiss X7）", "3件", "10,000〜50,000円", "18,000円"],
];

const ROWS_1: PublishedPriceRow[] = [
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS 6D Mark II デジタル一眼カメラ ボディ EF 40mm f/2.8 STM 付（一般中古・広島県）", kind: "買取実績", value: "50,000円", date: "2026年11月22日" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D3X デジタル一眼レフカメラ ボディ（一般中古・新潟県）", kind: "買取実績", value: "30,000円", date: "2026年11月20日" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS Kiss X7 EF-S 18-55mm・EF-S 55-250mm ダブルズームキット（一般中古・埼玉県）", kind: "買取実績", value: "10,000円", date: "2026年11月18日" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS Kiss X9 EF-S 18-55mm F4-5.6 IS STM バッグ付（一般中古・埼玉県）", kind: "買取実績", value: "18,000円", date: "2026年11月18日" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D7500 ボディ デジタル一眼レフカメラ（一般中古・埼玉県）", kind: "買取実績", value: "30,000円", date: "2026年11月15日" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D3400 ダブルズームキット（70-300mm・18-55mm・他社製ストロボ付）（一般中古・埼玉県）", kind: "買取実績", value: "30,000円", date: "2026年11月14日" },
];

const ROWS_2: PublishedPriceRow[] = [
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS-1D X Mark III ボディ", kind: "買取価格の目安（美品／中古品）", value: "350,000〜400,000円／280,000〜320,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS 5D Mark IV ボディ", kind: "買取価格の目安（美品／中古品）", value: "100,000〜120,000円／75,000〜90,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS 6D Mark II ボディ", kind: "買取価格の目安（美品／中古品）", value: "65,000〜75,000円／34,000〜50,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Canon EOS 90D ボディ", kind: "買取価格の目安（美品／中古品）", value: "56,000〜65,000円／35,000〜45,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D6 ボディ", kind: "買取価格の目安（美品／中古品）", value: "350,000〜400,000円／280,000〜320,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D850 ボディ", kind: "買取価格の目安（美品／中古品）", value: "150,000〜180,000円／110,000〜140,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D780 ボディ", kind: "買取価格の目安（美品／中古品）", value: "84,000〜116,000円／42,000〜63,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "Nikon D7500 ボディ", kind: "買取価格の目安（美品／中古品）", value: "34,000〜40,000円／18,000〜28,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "PENTAX K-1 Mark II ボディ", kind: "買取価格の目安（美品／中古品）", value: "120,000〜150,000円／90,000〜120,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "PENTAX K-3 Mark III ボディ", kind: "買取価格の目安（美品／中古品）", value: "100,000〜130,000円／80,000〜100,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "SONY α99 II ボディ", kind: "買取価格の目安（美品／中古品）", value: "110,000〜144,000円／70,000〜100,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "SONY α77 II ボディ", kind: "買取価格の目安（美品／中古品）", value: "45,000〜62,700円／25,000〜40,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "OLYMPUS E-5 ボディ", kind: "買取価格の目安（美品／中古品）", value: "12,000〜18,300円／8,000〜12,000円", date: "日付の記載なし" },
  { company: "カメラ高く売れるドットコム", href: "/kaitori/camera-takakuureru/", item: "OLYMPUS E-3 ボディ", kind: "買取価格の目安（美品／中古品）", value: "4,000〜6,100円／1,500〜3,000円", date: "日付の記載なし" },
];

const ROWS_3: PublishedPriceRow[] = [
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "EOS 5D Mark IV ボディー", kind: "高額買取商品の買取金額（新品同様／良品）", value: "67,000円／66,000円", date: "日付の記載なし" },
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "EOS 7D Mark II ボディー", kind: "高額買取商品の買取金額（新品同様／良品）", value: "23,000円／22,000円", date: "日付の記載なし" },
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "Df ボディ ブラック", kind: "高額買取商品の買取金額（新品同様／良品）", value: "122,000円／121,000円", date: "日付の記載なし" },
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "D850 ボディ", kind: "高額買取商品の買取金額（新品同様／良品）", value: "102,000円／101,000円", date: "日付の記載なし" },
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "D780 ボディ", kind: "高額買取商品の買取金額（新品同様／良品）", value: "77,000円／76,000円", date: "日付の記載なし" },
  { company: "フジヤカメラ", href: "/kaitori/fujiya/", item: "D500 ボディ", kind: "高額買取商品の買取金額（新品同様／良品）", value: "69,000円／68,000円", date: "日付の記載なし" },
];

// 当サイトの集計：同じ機種で2社の公開価格を並べた表
const TABLE_4: string[][] = [
  ["Canon EOS 5D Mark IV ボディ", "75,000〜90,000円", "100,000〜120,000円", "66,000円（良品）／67,000円（新品同様）", "フジヤカメラの良品は、目安の中古品の下限より9,000円低い"],
  ["Nikon D850 ボディ", "110,000〜140,000円", "150,000〜180,000円", "101,000円（良品）／102,000円（新品同様）", "フジヤカメラの良品は、目安の中古品の下限より9,000円低い"],
  ["Nikon D780 ボディ", "42,000〜63,000円", "84,000〜116,000円", "76,000円（良品）／77,000円（新品同様）", "フジヤカメラの良品は、目安の中古品の上限より13,000円高い"],
];

// 当サイトの集計：同じ機種の買取実績と目安
const TABLE_5: string[][] = [
  ["Nikon D7500 ボディ", "30,000円（一般中古・2026年11月15日）", "18,000〜28,000円", "34,000〜40,000円", "実績は中古品の目安の上限を2,000円上回る"],
  ["Canon EOS 6D Mark II ボディ（EF 40mm F2.8 STM 付）", "50,000円（一般中古・2026年11月22日）", "34,000〜50,000円", "65,000〜75,000円", "実績は中古品の目安の上限と同じ（レンズ付き）"],
];

const SUMMARY = [
  "カメラ高く売れるドットコムが公開している一眼レフの買取実績6件（2026年11月14日〜22日）は10,000〜50,000円で、中央値は30,000円でした。ニコンの3件はいずれも30,000円です。",
  "同じ機種の公開価格は、会社によって上下が入れ替わります。D850 と EOS 5D Mark IV はフジヤカメラの金額がカメラ高く売れるドットコムの目安（中古品）の下限を9,000円下回り、D780 は逆に上限を13,000円上回っていました。",
  "フジヤカメラの高額買取商品一覧では、キヤノン120件のうち一眼レフのボディは2件、ニコン119件のうち4件でした（当サイトの数え）。両社とも一覧の大半はミラーレス機とレンズです。",
  "カメラ高く売れるドットコムは、一眼レフの買取相場を「3,000円〜400,000円前後」としています。機種・状態・付属品で差が大きいため、型番を確かめたうえで2社以上に見積もりを依頼するのが確実です。",
];

const STEPS = [
  { t: "型番とボディの状態を確かめる", d: "ボディの底面や軍艦部の刻印で正確な型番を確認します。EOS 5D Mark IV と Mark III、D780 と D750 のように、世代が1つ違うだけで公開価格は大きく変わります。" },
  { t: "シャッター回数を確認する", d: "カメラ高く売れるドットコムは、シャッター回数が多くても買取可能で、査定額は変動するとしています。わかる場合は申込時に伝えると、見積もりと実際の査定額の差が小さくなります。" },
  { t: "ボディとレンズを分けるか決める", d: "同社はボディ単体・レンズ単体でも買取可能とし、レンズキットで購入したものはセットで査定に出すと評価が高くなる傾向があるとしています。" },
  { t: "付属品をそろえる", d: "元箱・純正バッテリー・充電器・ストラップ・ボディキャップがそろっていると査定額が上がる傾向があると同社は説明しています。付属品がなくても買取は可能です。" },
  { t: "2社以上の金額を比べる", d: "上の比較のとおり、同じ機種でも会社によって公開価格の上下が入れ替わります。買取条件（査定料・送料・キャンセル時の返送料）は、各社の条件ページで確認してください。" },
];

const LINKS = [
  { href: "/digital/", t: "デジタル一眼・ミラーレス買取", d: "一眼レフを対象品目に明記する掲載社と付属品の条件" },
  { href: "/digital/mirrorless/", t: "ミラーレスカメラ買取前の確認事項", d: "型番・マウント・付属品・初期化の手順" },
  { href: "/maker/canon/", t: "キヤノンのカメラ買取", d: "EF・RF マウントの見分け方" },
  { href: "/maker/nikon/", t: "ニコンのカメラ買取", d: "F・Z マウントの見分け方" },
  { href: "/guide/bouen-lens/", t: "望遠レンズの買取", d: "焦点距離別の買取実績" },
  { href: "/compare/", t: "カメラ買取サービスの統一比較表", d: "査定料・送料・返送料を同じ項目で比較" },
  { href: "/guide/shitadori/", t: "カメラの下取りと買取の違い", d: "3社の下取り価格を21製品で比較" },
  { href: "/guide/mirrorless-vs-ichigan-refu/", t: "ミラーレスと一眼レフの違い", d: "ミラーの有無・重さ・現行機種数を公式で比較" },
];

const FAQS = [
  { q: "一眼レフの買取価格はいくらくらいですか？", a: "カメラ高く売れるドットコムの一眼レフの買取実績6件は10,000〜50,000円で、中央値は30,000円でした。同社は一眼レフの買取相場を3,000円〜400,000円前後としています（2026年12月5日確認）。" },
  { q: "古い一眼レフでも値段は付きますか？", a: "ボディのみの Nikon D3X は、2026年11月20日に30,000円の買取実績があります。一方、OLYMPUS E-3 の目安は中古品1,500〜3,000円で、機種による差が大きくなっています（いずれもカメラ高く売れるドットコム、2026年12月5日確認）。" },
  { q: "D850 はどこで売るのが高いですか？", a: "公開価格では、カメラ高く売れるドットコムの目安が中古品110,000〜140,000円、フジヤカメラの高額買取商品が良品101,000円でした。目安と買取金額は性質が異なるため、実際の金額は両社で見積もりを取って比べてください（2026年12月5日確認）。" },
  { q: "シャッター回数が多くても売れますか？", a: "カメラ高く売れるドットコムは、シャッター回数が多くても買取可能で、人気モデルであれば十分な評価を付けられるとしています（2026年12月5日確認）。" },
  { q: "レンズキットはボディと分けて売るべきですか？", a: "カメラ高く売れるドットコムは、ボディ単体・レンズ単体でも買取可能とし、レンズキットで購入した場合はセットで査定に出すと評価が高くなる傾向があるとしています（2026年12月5日確認）。" },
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

export default function DigitalIchiganRefuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "デジタルカメラの買取", path: "/digital/" },
          { name: "一眼レフの買取価格", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DIGITAL SLR</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          一眼レフの買取価格｜公開されている買取実績6件と、同じ機種の2社の公開価格の比較
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、一眼レフの買取相場を独自に推定していません。本ページでは、カメラ高く売れるドットコムが公開している一眼レフの買取実績と機種別の目安、フジヤカメラの高額買取商品一覧にある一眼レフの買取金額を書き写し、同じ機種どうしを並べて差を集計しました。ミラーレス機とレンズの実績は対象から外しています。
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
          <h2 className="section-title mb-2">当サイトの集計：一眼レフの買取実績の中央値</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラ高く売れるドットコムの一眼レフ・ニコンDシリーズ・キヤノンEOSシリーズの各ページに載っている買取実績から、一眼レフのボディ（レンズ付きを含む）だけを数えました。同じ実績が複数のページに載っている場合は1件として数えています。
          </p>
          <SimpleTable head={["区分", "件数", "買取実績の範囲", "中央値（当サイト集計）"]} rows={TABLE_0} />
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 1社の直近の実績で件数が少なく、機種ごとの相場を示すものではありません。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">一眼レフの買取実績（6件）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">同じ機種の公開価格の比較（2社）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラ高く売れるドットコムの目安と、フジヤカメラの高額買取商品の金額が両方そろう3機種を並べました。目安は幅のある参考値、フジヤカメラの金額は状態別の買取金額で、性質が異なる点にご注意ください。
          </p>
          <SimpleTable
            head={["機種", "カメラ高く売れるドットコム 目安（中古品）", "同 目安（美品）", "フジヤカメラ 買取金額", "差（当サイト集計）"]}
            rows={TABLE_4}
          />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">同じ機種の買取実績と目安の差</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラ高く売れるドットコムの中で、買取実績と目安の両方がある2機種です。
          </p>
          <SimpleTable head={["機種", "買取実績", "目安（中古品）", "目安（美品）", "差（当サイト集計）"]} rows={TABLE_5} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">カメラ高く売れるドットコムの目安（機種別・14機種）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            同社が「当店での買取価格の目安」として載せている表から書き写しました。商品の状態・付属品の有無・市場動向で変動すると注記されています。
          </p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">フジヤカメラの高額買取商品にある一眼レフ（6機種）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            キヤノン（120件）とニコン（119件）の高額買取商品一覧から、一眼レフのボディだけを抜き出しました。一覧には下取りの場合は10%上乗せと表示されています。
          </p>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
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
