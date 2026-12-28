import type { Metadata } from "next";
import Link from "next/link";
import CategoryHub from "@/components/CategoryHub";
import JsonLd from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { getMaker } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ライカの買取価格｜M6・M10・M11・Q3の公開価格を4社で比較【2026年12月確認】";
const DESC =
  "ライカM6の買取価格は、ウリエルの目安が～40万円、大黒屋の価格表ではM6 TTL 0.85が中古品230,000円です。M10・M11・Q3・SL3も、ウリエル・カメラのナニワ・大黒屋・カメラ買取アローズの公開価格を、上限・目安・実績の違いと日付つきで比較しました（2026年12月確認）。";
const PATH = "/maker/leica/";
const PAGE_DATE = "2026-12-16";
const CHECKED = "2026年12月1日";
const RECHECKED = "2026年12月16日";
const TABLE_LABEL = "ウリエルと大黒屋の買取価格表は2026年12月16日、そのほかは2026年12月1日";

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
  datePublished: "2026-12-01",
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  { name: "ウリエル ライカ買取ページ", url: "https://www.uriel-cuore.co.jp/camera/leica/" },
  { name: "カメラのナニワ ライカ買取ページ", url: "https://www.cameranonaniwa.co.jp/kaitori/leica/" },
  { name: "大黒屋 ライカ買取ページ", url: "https://kaitori.e-daikoku.com/denka/camera/leica/" },
  { name: "カメラ買取アローズ Leica（ライカ）ページ", url: "https://camera-arrows.com/leica%e3%83%a9%e3%82%a4%e3%82%ab/" },
];

/** 同じ機種が2社以上に載っているもの */
const SAME_MODEL_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica Q3", kind: "買取相場（目安・上限側）", value: "～80万円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "Leica ライカ 35578 Q3", kind: "参考買取価格（買取上限価格・税込）", value: "528,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ライカ コンパクトデジタルカメラ Q3 19081 ブラック 中古品", kind: "買取実績（買取参考価格）", value: "650,000円", date: "2026年11月24日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "LEICA Q3（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "480,000円", date: "価格表の更新日 2026年12月13日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "LEICA Q3 43（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "683,000円", date: "価格表の更新日 2026年12月13日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica Q2", kind: "買取相場（目安・上限側）", value: "～35万円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "Leica Q2", kind: "参考買取価格（買取上限価格・税込）", value: "284,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ライカ デジタルカメラ Q2 SUMMILUX 1:1.7 28mm ASPH 中古品", kind: "買取実績（買取参考価格）", value: "300,000円", date: "2025年12月14日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica M11", kind: "買取相場（目安・上限側）", value: "～85万円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "Leica M11 ブラック･ペイント 20202", kind: "参考買取価格（買取上限価格・税込）", value: "629,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica M10-P", kind: "買取相場（目安・上限側）", value: "～65万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "M10 ブラッククローム ボディ（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "550,000円", date: "価格表の更新日 2026年12月13日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "M10-P ブラッククローム 中古品", kind: "買取実績（買取参考価格）", value: "550,000円", date: "2025年12月3日" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica SL3", kind: "買取相場（目安・上限側）", value: "～80万円", date: "日付の記載なし" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "Leica 10608 SL3", kind: "参考買取価格（買取上限価格・税込）", value: "529,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "SL3 ボディ 10608（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "585,000円", date: "価格表の更新日 2026年12月13日" },
];

const M6_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica M6", kind: "買取相場（目安・上限側）", value: "～40万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "M6 TTL 0.85HM ブラック（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "230,000円", date: "価格表の更新日 2026年12月13日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ライカ フィルムカメラ M6 Classic ブラッククローム 10404 中古品", kind: "買取実績（買取参考価格）", value: "252,000円", date: "2026年2月7日" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "Leica M6TTL0.85 LHSA 10479", kind: "参考買取価格（買取上限価格・税込）", value: "670,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ライカ M6 Titan", kind: "買取上限価格", value: "175,000円", date: "日付の記載なし" },
];

const FILM_ROWS: PublishedPriceRow[] = [
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica MP", kind: "買取相場（目安・上限側）", value: "～50万円", date: "日付の記載なし" },
  { company: "ウリエル", href: "/kaitori/uriel/", item: "Leica M3", kind: "買取相場（目安・上限側）", value: "～30万円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "ライカ フィルムカメラ M4 シルバークローム 1969年製 中古品", kind: "買取実績（買取参考価格）", value: "70,000円", date: "2026年2月9日" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "M4 ボディ シルバークローム 中古品", kind: "買取実績（買取参考価格）", value: "100,000円", date: "2025年12月1日" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ライカM4 オリジナルブラックペイント", kind: "買取上限価格", value: "250,000円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "ライカM7 シルバー", kind: "買取上限価格", value: "155,899円", date: "日付の記載なし" },
  { company: "大黒屋", href: "/kaitori/daikokuya/", item: "M-A(Typ127) ブラッククローム（買取価格表）", kind: "中古品価格（中古品買取参考価格）", value: "350,000円", date: "価格表の更新日 2026年12月13日" },
];

export default function LeicaPage() {
  const maker = getMaker("leica");
  return (
    <>
      <JsonLd data={articleLd} />
      <CategoryHub
        cat={maker}
        kicker="LEICA"
        h1="ライカの買取価格｜M6・M10・M11・Q3の公開価格を4社で比較"
        updated={PAGE_DATE}
        intro={`ライカは、同じ「Q3」「M11」でも、公開されている金額が社によって大きく違って見えます。理由の多くは、値の種類（上限価格・目安・実際の買取実績）と、その日付・個体の状態が違うことにあります。本ページでは、ウリエル・カメラのナニワ・大黒屋・カメラ買取アローズの4社が公式サイトに載せているライカのボディの金額を確認し、同じ機種で並べました（確認日は各表に記載）。当サイトが相場を算出したものではありません。ライカMマウントのレンズについては、ライカMマウントのレンズ買取ページで扱っています。`}
        points={[
          {
            t: "品番（5桁の番号・Typ）を箱と保証書から控える",
            d: "ライカの商品名には、カメラのナニワの「Leica ライカ 35578 Q3」「Leica 10608 SL3」、大黒屋の「Q3 19081」のように5桁の番号が付いていることがあり、色・仕様の違いを区別する手がかりになります。「M(TYP262)」のようにTypの番号が入る機種もあります（いずれも各社公式の掲載、2026年12月1日確認）。元箱・保証書のラベルにある番号をそのまま書き写して申告します。",
          },
          {
            t: "デジタルM型・Q・SL・フィルムM型を分ける",
            d: "ウリエルはライカの買取相場を「デジタルM型（レンジファインダー）」「コンパクトデジタルカメラ」「フィルムカメラ」「一眼レフ・ミラーレス」「レンズ」に分けて載せています（2026年12月1日確認）。お手元の機材がどの区分かを先に分けておくと、比べる相手を間違えません。",
          },
          {
            t: "ブラックペイント・チタンなどの仕上げと限定モデル",
            d: "各社の一覧には「ブラック・ペイント」「ブラッククローム」「シルバークローム」「Titan」などの仕上げや、限定モデルの名前が商品名に入っています。仕上げが違うと別の商品として扱われることがあるため、色や刻印、限定モデルの名称は省略せずに申告してください。",
          },
          {
            t: "フィルムのM型は製造年と動作",
            d: "大黒屋の実績には「M4 シルバークローム 1969年製」のように製造年を書いた例があります（2026年12月1日確認）。フィルム機は、シャッター速度の切り替え・巻き上げ・距離計の二重像が合うかを試せる範囲で確認し、わからなければ「動作未確認」と伝えます。",
          },
        ]}
        cautions={[
          {
            t: "値の種類が違う金額を、そのまま比べない",
            d: "カメラのナニワの「参考買取価格」は、同社が「こちらの価格は買取上限価格（税込）」と注記している上限です。ウリエルの「～◯万円」は「相場は目安であり、買取価格をお約束するものではございません」と注記された目安、大黒屋の金額は「買取日時点での…買取実績」で、その個体の状態と日付の値です。カメラ買取アローズは「買取上限価格」と表記しています（いずれも2026年12月1日確認）。",
          },
          {
            t: "大黒屋の価格表は「お問い合わせ」の行が多い",
            d: "大黒屋のライカ買取価格表（更新日 2026年12月13日）は、大半の欄が「お問い合わせ」です。ボディで金額が載っていたのは、中古品価格の LEICA Q3（480,000円）・LEICA Q3 43（683,000円）・LEICA Q2 モノクローム（380,000円）・SL3（585,000円）・M10 ブラッククローム（550,000円）・M6 TTL 0.85HM ブラック（230,000円）・M-A ブラッククローム（350,000円）の7機種でした（2026年12月16日確認）。Q3は、11月28日更新の価格表では550,000円で、約2週間で70,000円下がっています。価格表の注記には、動作不良・目立つ傷・レンズ内のカビやくもりは減額対象とあります。大黒屋は同じページで、店舗へ連絡すれば状態を確認して実際の買取額に近い価格を伝えると案内しています。",
          },
          {
            t: "高額になりやすいため本人確認の条件を先に見る",
            d: "ウリエルは、200万円を超える取引では身分証に加えて発行日から3か月以内の公共料金の領収書または住民票が必要と記載し、18歳未満からは買い取らないとしています（2026年12月1日確認）。レンズと合わせて高額になる場合は、必要書類を先に確認しておきます。",
          },
          {
            t: "レンズは別に書き出す",
            d: "ボディとレンズをセットで売る場合も、レンズ名（Summilux・Summicron・Noctilux など）・焦点距離・F値・ASPH. の有無を1本ずつ書き出します。ウリエルは Noctilux-M 50mm F0.95 ASPH を～110万円、APO-Summicron-M 50mm F2 ASPH を～60万円、Summilux-M 50mm F1.4 ASPH を～45万円としています（目安、2026年12月1日確認）。",
          },
        ]}
        faqs={[
          {
            q: "ライカM6の買取価格はいくらですか？",
            a: "ウリエルの目安は～40万円、大黒屋の買取価格表では M6 TTL 0.85HM ブラックの中古品が230,000円です（2026年12月16日確認）。大黒屋の買取実績には、M6 Classic ブラッククロームの252,000円（2026年2月7日）もあります。M6は、通常のM6（Classic）、M6 TTL、限定モデルで金額が変わるため、モデル名とファインダー倍率を控えてから見積もりを依頼してください。",
          },
          {
            q: "ライカM10の買取価格はいくらですか？",
            a: "大黒屋の買取価格表では、M10 ブラッククロームの中古品が550,000円です。M10-P はウリエルの目安が～65万円です（いずれも2026年12月16日確認）。M10-R・M10-D・M10 モノクロームは大黒屋の価格表に行がありますが、金額は「お問い合わせ」でした。",
          },
          {
            q: "ライカの買取相場はいくらですか？",
            a: "当サイトでは相場を算出していません。各社の公開値の例として、Q3はウリエルの目安が～80万円、カメラのナニワの買取上限価格が528,000円（35578 Q3）、大黒屋の買取実績が650,000円（2026年11月24日）でした（2026年12月1日確認）。値の種類と日付が違うため、この差をそのまま「どこが高い」とは読めません。同じ情報で2〜3社に見積もりを依頼して比べてください。",
          },
          {
            q: "大黒屋の実績が他社の上限価格より高いのはなぜですか？",
            a: "大黒屋の金額はその日の実際の買取額、カメラのナニワの金額は掲載時点の上限価格で、確認した日付も個体の状態・付属品も同じではありません。相場は日々変動するとカメラのナニワも注記しています。公開値は目安の幅をつかむために使い、売る時点の見積もりで比べてください。",
          },
          {
            q: "古いフィルムのライカも売れますか？",
            a: "ウリエルはフィルムカメラの目安（MP ～50万円、M6 ～40万円、M3 ～30万円）を載せ、大黒屋は M4・M6 の買取実績、カメラ買取アローズは M4・M6 Titan・M7 の買取上限価格を載せています（2026年12月1日確認）。動作がわからない場合も、そのまま申告して相談できます。",
          },
          {
            q: "ライカのレンズだけでも売れますか？",
            a: "ウリエルは交換レンズの目安を載せ、大黒屋もエルマリート・テレエルマリートなどレンズ単体の買取実績を載せています（2026年12月1日確認）。Mマウントのレンズの確認項目は、ライカMマウントのレンズ買取ページで整理しています。",
          },
          {
            q: "品番がわかりません。",
            a: "元箱のラベルと保証書を確認してください。見つからない場合は、本体の刻印（機種名・シリアル番号）と仕上げの色を控え、品番がわからないことを添えて査定を申し込みます。品番なしで受け付けるかどうかは、申込先に確認してください。",
          },
        ]}
        guides={[
          { href: "/mount/leica-m/", label: "ライカMマウントのレンズ買取", desc: "距離計連動バヨネットの確認項目" },
          { href: "/film/", label: "フィルムカメラの買取", desc: "動かない・古い機種の受付条件" },
          { href: "/guide/rangefinder-camera/", label: "レンジファインダーカメラとは", desc: "二重像でのピント合わせとキヤノン5機種の仕様" },
          { href: "/guide/kachi-mikata/", label: "フィルムカメラ・オールドレンズの価値の見分け方", desc: "メーカー・機種・マウント・状態の見方" },
          { href: "/compare/", label: "買取業者の統一比較表", desc: "査定料・送料・入金を同じ基準で比較" },
        ]}
      >
        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4">
          <h2 className="font-display text-base text-steel-900 md:text-lg">ライカM6は、ウリエルの目安が～40万円、大黒屋の中古品価格が230,000円（M6 TTL 0.85）です</h2>
          <p className="mt-3 text-sm leading-loose text-steel-800">
            M10は大黒屋の中古品価格が550,000円、M11はウリエルの目安が～85万円、Q3はウリエルの目安が～80万円、大黒屋の中古品価格が480,000円です（{RECHECKED}確認）。目安は条件のよい場合の上限側の金額で、大黒屋の価格表は中古品の参考価格です。値の種類が違うため、差がそのまま業者の差を表すわけではありません。カメラのナニワとカメラ買取アローズの上限価格も、下の表で比べられます。
          </p>
          <p className="mt-2 text-sm leading-loose text-steel-800">
            売る前に、元箱・保証書の品番（5桁の番号やTyp）と仕上げ（ブラックペイント・シルバークローム等）を控え、ボディとレンズを分けて書き出してから、同じ情報で2〜3社に見積もりを依頼すると、金額を比べやすくなります。
          </p>
        </div>

        <section className="mt-12">
          <h2 className="section-title mb-2">ライカM6の買取価格（4社の公開価格）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            M6は、同じ名前でも通常のM6（Classic）、ストロボのTTL調光に対応したM6 TTL、チタン外装や記念モデルで別の商品として扱われます。箱や保証書で品番を確かめ、TTLの場合は0.72・0.85などのファインダー倍率も控えておくと、見積もりを比べやすくなります。
          </p>
          <PublishedPrices rows={M6_ROWS} checkedLabel={TABLE_LABEL} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">同じ機種が複数社に載っているライカ（デジタル）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            4社の公式ページで、同じ機種名が2社以上に載っていたものを並べました（Q3・Q2・M11・M10・SL3）。大黒屋は買取実績と買取価格表（更新日 2026年12月13日）の両方に Q3 があるため、両方を載せています。ウリエルの表にある「Leica M10-」の行は、公式の表記のままでは機種を特定できないため、この表から除いています。
          </p>
          <PublishedPrices rows={SAME_MODEL_ROWS} checkedLabel={TABLE_LABEL} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-2">M6以外のフィルムM型で公開されている金額</h2>
          <PublishedPrices rows={FILM_ROWS} checkedLabel={TABLE_LABEL} />
        </section>

        <section className="mt-12">
          <h2 className="section-title mb-4">出典（{TABLE_LABEL}に確認）</h2>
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
          <p className="mt-4 text-sm leading-loose text-steel-700">
            レンズの規格と確認項目は
            <Link href="/mount/leica-m/" className="text-vermilion underline underline-offset-4">ライカMマウントのレンズ買取</Link>
            で整理しています。
          </p>
        </section>
      </CategoryHub>
    </>
  );
}
