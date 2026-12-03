import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラバッグの買取｜バッグ単体の買取実績12件の集計と2社の受付条件【2026年12月4日確認】";
const DESC =
  "カメラバッグを売る前に、高く売れるドットコムとカメラ高く売れるドットコムの実績15件から本体セットを除いたバッグ単体12件を集計しました。破れ・汚れの扱い、仕切りやレインカバーなどの付属品、ブランド別の対象シリーズも公式の記載で確認しています。";
const PATH = "/guide/camera-bag/";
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
  {"name": "高く売れるドットコム カメラバッグ買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/camera-bag/"},
  {"name": "カメラ高く売れるドットコム カメラバッグ買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/1504/"},
  {"name": "カメラ買取アローズ トップページ（買取対象外・減額対象の案内）", "url": "https://camera-arrows.com/"},
];

const TABLE_0: string[][] = [
  ["バッグ単体の合計", "12件", "1,000〜47,000円", "5,500円"],
  ["一般中古・程度良好", "10件", "1,000〜15,000円", "4,500円"],
  ["美品", "2件", "20,000〜47,000円", "33,500円"],
  ["リュック型（商品名にバックパック・BACKPACK・リュックの記載）", "4件", "1,300〜6,000円", "3,500円"],
  ["ライカ関連（Leica 純正・OBERWERTH のライカ用）", "3件", "4,000〜47,000円", "10,000円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "HAKUBA GW-PRO RED LENS BACKPACK 02 超望遠レンズ対応 カメラバッグ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "6,000円", "date": "2026年10月23日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "PGYTECH OneMo 2 バックパック 35L ワンモー2 カメラバッグ リュック 中古（一般中古・愛知県）", "kind": "買取実績", "value": "4,000円", "date": "2026年10月12日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica ライカ 本革製コンビネーションカメラバッグ 14845 LEICA刻印付き 中古（一般中古・東京都）", "kind": "買取実績", "value": "4,000円", "date": "2026年9月20日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "HAKUBA GW-PRO カメラバッグ リュック バックパック ハクバ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "1,300円", "date": "2026年8月28日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leica 18551 Mレザー システムバッグ 牛革 カメラバッグ ライカ 中古 良好（一般中古・和歌山県）", "kind": "買取実績", "value": "10,000円", "date": "2026年8月24日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "土屋鞄 objcts.io ウィークエンドカメラバッグ グレー ミディアム タグ付き 中古 美品（美品・千葉県）", "kind": "買取実績", "value": "20,000円", "date": "2026年8月1日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "VANGUARD VEO B25L バンガード カメラバッグ カメラ周辺アクセサリー 中古 良好（程度良好・高知県）", "kind": "買取実績", "value": "6,000円", "date": "2026年7月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "PORTER x Nikon カメラバッグ ショルダーバッグ ニコン 中古（一般中古・大阪府）", "kind": "買取実績", "value": "1,000円", "date": "2026年7月18日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Think Tank Photo airport Essentals エアポート エッセンシャルズ カメラバッグ バックパック 機内持ち込み対応 中古（一般中古・東京都）", "kind": "買取実績", "value": "3,000円", "date": "2026年7月18日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "OBERWERTH Louis カメラバッグ ライカ M11用（美品・熊本県）", "kind": "買取実績", "value": "47,000円", "date": "2026年5月14日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "PEAK DESIGN Everyday Messenger 13L カメラバッグ（一般中古・三重県）", "kind": "買取実績", "value": "5,000円", "date": "2026年5月4日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "THINKTANKPHOTO エアポート アドバンテージ XT カメラバッグ（一般中古・茨城県）", "kind": "買取実績", "value": "15,000円", "date": "2026年4月29日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon EOS Kiss X9 ZOOM LENS EF-S 18-55mm F4-5.6 IS STM デジタル一眼レフカメラ バッグ付 キヤノン 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "18,000円", "date": "2026年11月18日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Sony NEX-5 α ミラーレス 一眼レフカメラ SEL16F28 Eマウント 16mm F2.8 単焦点レンズ カメラバッグ付き（一般中古・茨城県）", "kind": "買取実績", "value": "14,000円", "date": "2026年9月30日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Nikon ニコン FM3A ブラック ボディ MF一眼レフカメラ カメラバッグ等セット 中古 良好（程度良好・埼玉県）", "kind": "買取実績", "value": "51,500円", "date": "2026年9月7日"},
];

const TABLE_3: string[][] = [
  ["対象の例", "ドンケ・ビリンガム・ペリカン・ロープロ・マンフロット・ハクバなど。布製・ジュラルミン製・ノーブランド品も対象", "ピークデザイン・マンフロット・ロープロ・バンガード・ハクバ・ビリンガム・ラムダなど", "カメラバッグ（ブランドの指定は確認できず）"],
  ["状態が悪いもの", "傷・汚れ・仕切りパッドのへたり・金具のサビを確認", "使用感や汚れがあっても買取可能", "汚れがひどい、破れて使用できないものは買取不可"],
  ["付属品", "なくても買取可能。仕切りパッド・レインカバー・ストラップ・タグ・保証書があれば提示", "ストラップ・レインカバー・仕切り・元箱がそろうと査定額アップ", "バッグについての記載を確認できず"],
  ["相場の表記", "金額の目安は確認できず", "500円〜30,000円前後", "金額の目安は確認できず"],
  ["本体との同時依頼", "本体・レンズ・用品もあわせて査定", "まとめての依頼で「セットプラス査定」", "本体・レンズ・三脚なども対象"],
];

const STEPS = [
  {"t": "ブランド名とシリーズ名を確認する", "d": "内側のタグやファスナーの裏に型番が付いていることがあります。カメラ高く売れるドットコムは、メーカーやモデルで買取価格の8割方が決まると説明しています。"},
  {"t": "すべてのポケットを空にする", "d": "メモリーカード、電池、鍵、名刺が残りやすい場所です。底板と仕切りも外して確認します。"},
  {"t": "仕切り・レインカバー・ストラップを集める", "d": "別の場所にしまった仕切りやレインカバーを探します。2つの公式サイトがいずれも査定に関わる付属品として挙げています。"},
  {"t": "乾いた布でほこりを拭く", "d": "高く売れるドットコムは、査定前に表面の汚れやほこりを乾いた布で軽く拭き取るよう案内しています。カメラ高く売れるドットコムは、無理な修繕は不要としています。"},
  {"t": "機材と一緒に見積もりを取る", "d": "実績には1,000円台の品もあります。バッグだけを送るより、使わない本体・レンズ・三脚と同時に依頼したほうが手間を抑えられます。"},
];

const SUMMARY = [
  "バッグ単体の買取実績12件は1,000〜47,000円で、中央値は5,500円でした。「美品」の2件（20,000円・47,000円）を除く10件の中央値は4,500円（1,000〜15,000円）です。",
  "公式ページの「カメラバッグの買取実績」には、カメラ本体とのセットが3件含まれています（14,000円・18,000円・51,500円）。バッグだけの金額ではないため、本ページの集計から除きました。",
  "同じブランドでも差があります。ハクバ GW-PRO の2件は6,000円と1,300円、Think Tank Photo の2件は15,000円と3,000円でした。シリーズ名と状態まで伝える必要があります。",
  "カメラ買取アローズは、汚れがひどい、または破れて使用できないカメラバッグを買取不可としています。",
];

const LINKS = [
  {"href": "/guide/boushitsuko/", "t": "防湿庫の買取", "d": "買取実績17件の集計と運び出しの条件"},
  {"href": "/guide/sankyaku/", "t": "三脚の買取", "d": "ジッツオ・マンフロットの買取実績19件の集計"},
  {"href": "/situation/boushitsuko-seiri/", "t": "防湿庫・カメラバッグの整理", "d": "中に入っていた機材の区分方法"},
  {"href": "/kaitori/arrows/", "t": "カメラ買取アローズ", "d": "受付条件と買取方法"},
];

const FAQS = [
  {"q": "カメラバッグの買取相場はいくらですか？", "a": "当サイトの集計では、バッグ単体12件の中央値が5,500円（1,000〜47,000円）でした。カメラ高く売れるドットコムは500円〜30,000円前後を目安としています（2026年12月4日確認）。"},
  {"q": "破れたバッグや汚れたバッグも売れますか？", "a": "カメラ高く売れるドットコムは、使用感や汚れがあっても買取可能としています。カメラ買取アローズは、汚れがひどい、破れて使用できないバッグを買取不可としています（2026年12月4日確認）。"},
  {"q": "ノーブランドのカメラバッグでも売れますか？", "a": "高く売れるドットコムは、ノーブランド品も買取できる場合があるとしています（2026年12月4日確認）。金額が付かない可能性もあるため、写真を添えて先に確認してください。"},
  {"q": "ハードケースやアルミケースも対象ですか？", "a": "高く売れるドットコムは、ハードケースやジュラルミン製も対象とし、へこみと金具のサビを確認ポイントに挙げています（2026年12月4日確認）。"},
  {"q": "仕切りをなくしたバッグでも売れますか？", "a": "高く売れるドットコムは、付属品や箱がそろっていなくても買取は可能としています。仕切りの欠品は申込時に伝えてください（2026年12月4日確認）。"},
];

export default function GuideCameraBagPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラバッグの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CAMERA BAG</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラバッグの買取｜バッグ単体の買取実績12件の集計と、破れ・汚れ・付属品の受付条件
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、カメラバッグの買取相場を独自に推定していません。本ページでは、株式会社マーケットエンタープライズが運営する高く売れるドットコムとカメラ高く売れるドットコムの実績からバッグ単体のものを取り出して集計し、カメラ買取アローズの受付条件と並べてご説明します。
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
          <h2 className="section-title mb-2">{"当サイトの集計：バッグ単体の買取実績の中央値"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"2つの公式サイトのカメラバッグページに載っている実績の重複を除き、本体とのセット3件を除外しました。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1つの会社が運営する2サイトの実績で、件数は少なめです。区分は重複しています（例：美品のライカ関連）。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラバッグ単体の買取実績（12件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。"}
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ本体とのセットの実績（3件・集計から除外）"}</h2>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"受付条件の違い"}</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>高く売れるドットコム</th><th>カメラ高く売れるドットコム</th><th>カメラ買取アローズ</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ いずれも2026年12月4日確認。"}</p>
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
