import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "望遠レンズの買取｜焦点距離別の実績14件と3社の公開価格・三脚座とフードの確認【2026年12月4日確認】";
const DESC =
  "望遠レンズを売る前に、カメラ高く売れるドットコムの実績10件を焦点距離別に集計し、大黒屋の実績4件、カメラ買取アローズの上限価格と並べました。EF100-400mm II は3社の値を比較。三脚座・フード・カビの扱いも公式で確認しています。";
const PATH = "/guide/bouen-lens/";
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
  {"name": "カメラ高く売れるドットコム 望遠レンズ買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/2332/"},
  {"name": "大黒屋 カメラレンズ買取ページ", "url": "https://kaitori.e-daikoku.com/denka/camera/lens/"},
  {"name": "カメラ買取アローズ レンズページ", "url": "https://camera-arrows.com/%e3%83%ac%e3%83%b3%e3%82%ba/"},
];

const DATA_0: string[][] = [
  ["10件の合計", "10件", "20,000〜290,000円", "61,750円"],
  ["70-200mm のズーム", "2件", "47,000〜53,500円", "50,250円"],
  ["100-400mm・50-400mm・150-600mm のズーム", "3件", "50,000〜111,000円", "70,000円"],
  ["400mm・500mm の単焦点", "2件", "290,000円", "290,000円"],
  ["85mm・135mm の単焦点", "2件", "25,000〜71,000円", "48,000円"],
  ["大判カメラ用の360mm", "1件", "20,000円", "—（1件のみ）"],
];

const DATA_1: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon ZOOM LENS EF 100-400mm F4.5-5.6 L IS II USM 望遠 レンズ キャノン 中古 良好（程度良好・神奈川県）", "kind": "買取実績", "value": "111,000円", "date": "2026年10月24日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "キヤノン カメラレンズ EF100-400mm F4.5-5.6L IS II USM 中古品", "kind": "買取実績（買取参考価格）", "value": "130,000円", "date": "2026年11月12日"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "EF100-400mm F4.5-5.6L IS II USM", "kind": "買取上限価格", "value": "152,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "EF100-400mm F4.5-5.6L IS II USM", "kind": "買取相場の目安（美品／中古品）", "value": "111,000円～153,000円／56,000円～110,000円", "date": "日付の記載なし"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TAMRON SP 150-600mm F/5-6.3 Di VC USD G2 タムロン 望遠レンズ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "50,000円", "date": "2026年9月7日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "タムロン カメラレンズ SP 150-600mm F/5-6.3 Di VC USD G2 A022N ニコンFマウント中古品", "kind": "買取実績（買取参考価格）", "value": "85,000円", "date": "2026年11月14日"},
];

const DATA_2: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon EF 135mm 1:2 F2L USM 単焦点 EF13520U 望遠レンズ カメラ キャノン 中古（一般中古・東京都）", "kind": "買取実績", "value": "25,000円", "date": "2026年11月1日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon ZOOM LENS EF 70-200mm f/4L IS USM 望遠レンズ キャノン カメラ周辺機器 中古 良好（程度良好・愛知県）", "kind": "買取実績", "value": "47,000円", "date": "2026年10月27日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon ZOOM LENS EF 100-400mm F4.5-5.6 L IS II USM 望遠 レンズ キャノン 中古 良好（程度良好・神奈川県）", "kind": "買取実績", "value": "111,000円", "date": "2026年10月24日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TAMRON 50-400mm F4.5-6.3 Di III VC VXD SONY Eマウント カメラ 望遠 レンズ タムロン 中古（一般中古・東京都）", "kind": "買取実績", "value": "70,000円", "date": "2026年10月24日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Schneider Kreuznach シュナイダークロイツナッハ Tele-Xenar 5.5 360mm COPAL-NO.3 大判カメラ用 望遠レンズ 中古（一般中古・大阪府）", "kind": "買取実績", "value": "20,000円", "date": "2026年10月19日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon EF 400mm F2.8 L IS USM キャノン 超望遠 レンズ ケース付き カメラ 周辺機器 中古（一般中古・熊本県）", "kind": "買取実績", "value": "290,000円", "date": "2026年10月5日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 500mm F5.6 DG DN OS | Sports ソニーEマウント 超望遠レンズ 500mm F5.6 手ブレ補正 元箱付 中古 美品（美品・東京都）", "kind": "買取実績", "value": "290,000円", "date": "2026年9月25日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 70-200mm APO EX DG OS キヤノンEF用 望遠 レンズ 中古 良好（程度良好・広島県）", "kind": "買取実績", "value": "53,500円", "date": "2026年9月10日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TAMRON SP 150-600mm F/5-6.3 Di VC USD G2 タムロン 望遠レンズ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "50,000円", "date": "2026年9月7日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SIGMA 85mm F1.4 DG DN 大口径中望遠レンズ 単焦点 Lマウント用 シグマ 中古 美品（美品・大阪府）", "kind": "買取実績", "value": "71,000円", "date": "2026年8月17日"},
];

const DATA_3: PublishedPriceRow[] = [
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "ソニー カメラレンズ FE 200-600mm F5.6-6.3 G OSS SEL200600G 中古品", "kind": "買取実績（買取参考価格）", "value": "130,000円", "date": "2026年11月18日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "シグマ カメラレンズ 60-600mm Sports F4.5-6.3 DG OS HSM ニコンFマウント中古品", "kind": "買取実績（買取参考価格）", "value": "150,000円", "date": "2026年11月15日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "タムロン カメラレンズ SP 150-600mm F/5-6.3 Di VC USD G2 A022N ニコンFマウント中古品", "kind": "買取実績（買取参考価格）", "value": "85,000円", "date": "2026年11月14日"},
  {"company": "大黒屋", "href": "/kaitori/daikokuya/", "item": "キヤノン カメラレンズ LENS RF 70-200mm F2.8 L IS USM 中古品", "kind": "買取実績（買取参考価格）", "value": "220,000円", "date": "2026年11月13日"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "AF-S NIKKOR 70-200mm f/2.8E FL ED VR", "kind": "買取上限価格", "value": "228,000円", "date": "日付の記載なし"},
  {"company": "カメラ買取アローズ", "href": "/kaitori/arrows/", "item": "70-300mm F4-5.6", "kind": "買取上限価格", "value": "9,500円", "date": "日付の記載なし"},
];

const DATA_4: string[][] = [
  ["Canon EF70-200mm F2.8L IS III USM", "106,000円～146,000円", "53,000円～100,000円"],
  ["Canon EF600mm F4L IS II USM", "672,000円～924,000円", "336,000円～670,000円"],
  ["Nikon AF-S NIKKOR 400mm f/2.8E FL ED VR", "564,000円～775,000円", "282,000円～560,000円"],
  ["Nikon AF-S 500mm f/4E FL ED VR", "515,000円～708,000円", "257,000円～510,000円"],
  ["Nikon NIKKOR Z 70-180mm f/2.8", "58,000円～80,000円", "29,000円～55,000円"],
  ["SONY FE 70-200mm F2.8 GM OSS II", "116,000円～160,000円", "58,000円～115,000円"],
  ["SONY FE 100-400mm F4.5-5.6 GM OSS", "131,000円～180,000円", "65,000円～130,000円"],
  ["TAMRON 150-500mm F5-6.7 Di III VC VXD", "63,000円～87,000円", "31,000円～60,000円"],
];

const STEPS = [
  {"t": "鏡筒の表記を端から端まで書き写す", "d": "カメラ高く売れるドットコムは、鏡筒・マウント周辺・前面に型番があると案内しています。「IS II」「III」などの世代と、F4 か F2.8 かで金額が変わります。"},
  {"t": "マウントを確認する", "d": "シグマやタムロンは同じ名前でキヤノンEF・ニコンF・ソニーEなどの種類があります。実績の比較もマウントをそろえます。"},
  {"t": "三脚座・フード・ケースを集める", "d": "レンズフード、前後キャップ、ケース、大型レンズの三脚座、ドロップインフィルター対応機の純正フィルターが、査定額に関わる付属品として挙げられています。"},
  {"t": "光を当ててカビ・くもりを見る", "d": "光学系のカビ・くもり・バルサム切れは減額の対象で、状態がひどい場合は買取が難しくなるとされています。ズームはチリの吸い込みも確認されます。"},
  {"t": "AF と手ブレ補正を動かす", "d": "AF の異音や引っ掛かり、手ブレ補正、ズームリングとフォーカスリングの滑らかさが確認項目です。落下によるへこみ（アタリ）は大きな減額対象とされています。"},
];

const SUMMARY = [
  "カメラ高く売れるドットコムの望遠レンズの実績10件は20,000〜290,000円で、中央値は61,750円でした。同社は相場を「5,000円〜180,000円前後」としており、400mm F2.8 と 500mm F5.6 の2件（各290,000円）はその上限を超えています。",
  "70-200mm の2件は47,000円と53,500円、100-400mm などの長いズーム3件は50,000〜111,000円でした。",
  "キヤノン EF100-400mm F4.5-5.6L IS II USM は3社に載っています。カメラ高く売れるドットコムの実績が111,000円（10月24日・程度良好）、大黒屋の実績が130,000円（11月12日）、アローズの上限価格が152,000円です。",
  "カメラ高く売れるドットコムの「望遠レンズの買取実績」には、85mm の中望遠や大判カメラ用の360mm も含まれています。焦点距離だけでなく、F値・世代・マウントまで合わせて比べる必要があります。",
];

const LINKS = [
  {"href": "/guide/lens-souba/", "t": "カメラレンズの買取相場", "d": "公開価格を同じレンズで比較"},
  {"href": "/broken/lens-kabi/", "t": "カビ・くもりのあるレンズの売却", "d": "症状の見分け方と申告方法"},
  {"href": "/maker/sigma/", "t": "シグマの買取", "d": "レンズ・fp・dp Quattro の公開価格"},
  {"href": "/maker/schneider/", "t": "シュナイダーのレンズ買取", "d": "大判・LS レンズの買取実績10件の集計"},
  {"href": "/guide/teleconverter/", "t": "テレコンバーターとは", "d": "6製品の倍率・質量・F値の変化"},
  {"href": "/guide/sankyaku/", "t": "三脚の買取", "d": "ジッツオ・マンフロットの買取実績の集計"},
  {"href": "/mount/f-mount/", "t": "ニコンFマウントのレンズ買取", "d": "一眼レフ用バヨネットの仕様の幅"},
  {
    "href": "/guide/daisangen-lens/",
    "t": "大三元レンズとは",
    "d": "F2.8ズーム3本の焦点距離と質量"
  },
  {"href": "/guide/hotaruishi-lens/", "t": "蛍石レンズとは", "d": "EDガラスとの違いと扱い方"}
];

const FAQS = [
  {"q": "望遠レンズの買取相場はいくらですか？", "a": "カメラ高く売れるドットコムの実績10件の中央値は61,750円（20,000〜290,000円）です。同社は5,000円〜180,000円前後を相場の目安としています（2026年12月4日確認）。"},
  {"q": "70-200mm のレンズはいくらで売れますか？", "a": "カメラ高く売れるドットコムの実績は、キヤノン EF70-200mm F4L IS が47,000円、シグマ 70-200mm（キヤノンEF用）が53,500円です。大黒屋の実績では、キヤノン RF70-200mm F2.8 L IS が220,000円でした（2026年12月4日確認）。"},
  {"q": "カビのある望遠レンズでも売れますか？", "a": "カメラ高く売れるドットコムは、状態が悪くても買取可能としつつ、カビ・くもり、AFや手ブレ補正の故障、大きなへこみがある場合は大幅に下がる、または買取自体が難しくなるとしています（2026年12月4日確認）。"},
  {"q": "三脚座やフードがなくても売れますか？", "a": "カメラ高く売れるドットコムは、付属品がなくても買取可能とし、フード・キャップ・ケース・三脚座などがそろうと査定額が上がる傾向があるとしています（2026年12月4日確認）。"},
  {"q": "キットに付いていた望遠ズームにも値は付きますか？", "a": "カメラ買取アローズの上限価格には、70-300mm F4-5.6 が9,500円で載っています。上限価格は状態のよい品を前提とした値です（2026年12月4日確認）。"},
];

export default function GuideBouenLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "望遠レンズの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TELEPHOTO LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          望遠レンズの買取｜焦点距離別の買取実績14件と、同じレンズの3社比較
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          70-200mm のズームから400mm以上の超望遠までは、同じ「望遠レンズ」でも金額の桁が変わります。当サイトは買取相場を独自に推定していません。3社が公式に載せている実績・目安・上限価格を、焦点距離で分けて並べました。広角や標準を含むレンズ全体の公開値は、カメラレンズの買取相場のページで扱っています。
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
          <h2 className="section-title mb-2">{"当サイトの集計：焦点距離別の買取実績"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"カメラ高く売れるドットコムの望遠レンズページに載っている10件（2026年8月17日〜11月1日）を分けました。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1社の実績で件数は少なめです。状態の区分は一般中古・程度良好・美品が混ざっています。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"同じレンズの公開価格を比べる"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"状態の条件と値の種類が社ごとに異なります。実績は個体の金額、上限価格と目安は条件のよい品を前提とした値です。"}
          </p>
          <PublishedPrices rows={DATA_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの望遠レンズの買取実績（10件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域（または拠点）です。"}
          </p>
          <PublishedPrices rows={DATA_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"大黒屋の望遠ズームの買取実績（4件）とアローズの上限価格"}</h2>
          <PublishedPrices rows={DATA_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの買取相場の目安"}</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>レンズ</th><th>状態（美品）</th><th>状態（中古品）</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 2026年12月4日確認。「一般的な中古市場における参考価格」と注記されています。"}</p>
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
