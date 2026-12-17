import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { fmt, formatChecked, getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "GoPro（ゴープロ）を売る前にやること5つと買取店4社｜リセット手順・公開価格【2026年12月】";
const DESC =
  "GoPro（ゴープロ）を売る前にやることは、SDカードの取り出し、出荷時リセット、アプリの登録の確認、付属品と型番の準備、見積もりの比較の5つです。GoPro公式の取扱説明書にもとづくリセット手順と、買取店4社の受付条件、カメラのナニワの上限価格を掲載しています。";
const PATH = "/digital/video-camera/gopro/";
const MODIFIED = "2026-12-17";
const PAGE_DATE = "2026-12-01";
const CHECKED = "2026年12月1日";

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
  dateModified: MODIFIED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const NANIWA = "https://www.cameranonaniwa.co.jp/kaitori/drone/";
const ARROWS = "https://camera-arrows.com/%e8%b2%b7%e5%8f%96%e5%95%86%e5%93%81%e4%b8%80%e8%a6%a7/";
const YASAN = "https://camerakaitori.jp/maker/gopro";
const GOPRO_MANUAL = "https://static.gopro.com/assets/blta2b8522e5372af40/blt87762c4629eaa0b8/68cbb85a2f5410622087d37b/MAX2_UM_ja-JP_REVA.pdf";

/** アクションカム・GoPro の記載がある掲載社（公式の表記どおり） */
const ROWS: { slug: string; word: string }[] = [
  { slug: "naniwa", word: "「ドローン・アクションカム」の買取ページを設け、取扱商品の例に「GoPro HERO 9」、無料WEB査定のメーカー選択に「ゴープロ(GoPro)」（2026年12月1日確認）" },
  { slug: "arrows", word: "買取商品一覧の「アクションカム」に「GoPro(ゴープロ)」（2026年12月1日確認）" },
  { slug: "rakuuru", word: "買取アイテム検索の「カメラ・ビデオカメラ」カテゴリに「アクションカメラ」（確認日は表の日付）" },
  { slug: "camera-kaitoriyasan", word: "「GoPro (ゴープロ)のカメラ買取実績」のページに型番の買取リスト（「GoPro HERO4」）（2026年12月1日確認）" },
];

const PRICE_ROWS: PublishedPriceRow[] = [
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ゴープロ CHDHZ-202-FX MAX", kind: "参考買取価格（買取上限価格・税込）", value: "10,000円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "カメラのナニワ", href: "/kaitori/naniwa/", item: "ゴープロ HERO9 BLACK CHDHX-901-FW", kind: "参考買取価格（買取上限価格・税込）", value: "5,300円", date: "日付の記載なし（相場は日々変動と注記）" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "GoPro HERO8 Black … CHDHX-801-RWなど2点", kind: "買取実績（複数点の合計）", value: "32,800円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "GoPro HERO8 Black …など3点", kind: "買取実績（複数点の合計）", value: "21,500円", date: "日付の記載なし" },
  { company: "カメラ買取アローズ", href: "/kaitori/arrows/", item: "GoPro HERO7 Blackなど5点", kind: "買取実績（複数点の合計）", value: "29,800円", date: "日付の記載なし" },
];

const BEFORE_SELL: string[][] = [
  ["映像を保存し、SDカードを抜く", "出荷時リセットをしても、SDカードの映像は消えません。カードは自分で保管します。"],
  ["出荷時リセットをする", "設定が元に戻り、スマホなどとの接続と、GoProサブスクリプションの登録が解除されます。ラクウル（ソフマップ）は、初期化ができないものを買取不可としています。"],
  ["スマホのアプリ側の登録を見直す", "本体を手放した後にアプリに残っている接続先を確認します。"],
  ["付属品を揃え、型番を控える", "純正バッテリー・充電ケーブル・マウント・防水ハウジングを集め、「HERO9 BLACK」のように箱や本体の表記を書き写します。"],
  ["2〜3社に同じ情報で見積もりを依頼する", "返送料は社によって違います。断る場合の費用も、下の表で確認してから送ります。"],
];

export default function GoProPage() {
  const faqs = [
    {
      q: "電源が入らないGoProでも売れますか？",
      a: `社によって扱いが分かれます。カメラの買取屋さんは、カメラ全般について「壊れていても査定OK」と公式サイトに記載しています（${formatChecked(getCompany("camera-kaitoriyasan").confirmed_date)}確認）。ラクウル（ソフマップ）は、初期化ができないものを買取不可としています（${formatChecked(getCompany("rakuuru").confirmed_date)}確認）。電源が入らず初期化できない場合は、送る前に症状を伝えて確認してください。`,
    },
    {
      q: "GoProはどこで買取してもらえますか？",
      a: "当サイト掲載社のうち、カメラのナニワ（ドローン・アクションカムの買取ページ、無料WEB査定のメーカー選択に「ゴープロ(GoPro)」）、カメラ買取アローズ（買取商品一覧の「アクションカム」に「GoPro(ゴープロ)」）、ラクウル（ソフマップ）（「アクションカメラ」のカテゴリ）が、公式サイトにGoProまたはアクションカメラの記載をしています。カメラの買取屋さんもGoProの買取実績ページを設けています（確認日は本ページの表に記載）。",
    },
    {
      q: "GoProの買取相場はいくらですか？",
      a: "当サイトでは相場を算出していません。カメラのナニワは、ゴープロ MAX（CHDHZ-202-FX）の参考買取価格を10,000円、HERO9 BLACK（CHDHX-901-FW）を5,300円と載せており、同社はこれを「買取上限価格（税込）」と注記しています（2026年12月1日確認）。カメラ買取アローズの実績は複数点の合計額で、GoPro単体の金額ではありません。",
    },
    {
      q: "売る前にGoProのリセットは必要ですか？",
      a: "GoPro公式の取扱説明書（MAX2）では、「出荷時リセット」でカメラの元の設定を復元し、すべてのデバイス接続をクリアし、GoProサブスクリプションからカメラの登録を解除する、と説明しており、人にカメラを譲る場合に便利としています。同じ説明書には、出荷時の設定を復元してもSDカードからコンテンツは削除されないとあるため、SDカードは別に抜いておきます（2026年12月1日確認）。メニューの場所は機種で異なるため、お手元の機種の取扱説明書で確認してください。",
    },
    {
      q: "マウントやハウジングなどのアクセサリーも一緒に売れますか？",
      a: "カメラ買取アローズは、買取商品一覧の「アクションカム」の欄に「アクセサリー」を挙げています（2026年12月1日確認）。純正のバッテリー・充電ケーブル・マウント・防水ハウジングは、本体と一緒に揃えて申告すると内訳を確認しやすくなります。",
    },
    {
      q: "古いHEROシリーズでも売れますか？",
      a: "カメラの買取屋さんのGoProのページには「GoPro HERO4」が型番の買取リストに載っています（2026年12月1日確認）。古い機種の可否と金額は社ごとに異なるため、型番と状態を揃えて相談してください。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "デジタルカメラの買取", path: "/digital/" },
          { name: "ビデオカメラ買取", path: "/digital/video-camera/" },
          { name: "GoProの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">GOPRO / ACTION CAM</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          GoPro（ゴープロ）を売る前にやること5つと、買取店4社の受付条件・公開価格
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          GoProは、スマートフォンのアプリやGoProのサブスクリプションと結び付けて使えるカメラです。そのため、売る前には本体を初期化するだけでなく、接続や登録の解除までを済ませておくと安心です。本ページでは、GoPro公式の取扱説明書のリセット手順と、当サイト掲載社のうちGoProやアクションカメラを公式サイトに明記している社、カメラのナニワが公開している買取上限価格を{CHECKED}に確認してまとめました。当サイトが相場を算出したものではありません。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">GoProを売るときの要点</h2>
          <ul className="mt-4 space-y-3">
            {[
              "売る前にやることは5つです。映像を保存してSDカードを抜く、出荷時リセットをする、アプリ側の登録を見直す、付属品と型番を揃える、2〜3社に見積もりを依頼する、の順に進めます。",
              "掲載社のうち、カメラのナニワ・カメラ買取アローズ・ラクウル（ソフマップ）が、公式サイトにGoProまたはアクションカメラを買取の対象として載せています。カメラの買取屋さんもGoProの買取実績ページを設けています。",
              "金額を公開しているのはカメラのナニワで、ゴープロ MAX が10,000円、HERO9 BLACK が5,300円（いずれも買取上限価格・税込、2026年12月1日確認）。上限の値で、状態・付属品で下がります。",
              "GoPro公式の取扱説明書（MAX2）では、「出荷時リセット」で設定の復元・すべてのデバイス接続のクリア・GoProサブスクリプションからの登録解除が行われ、SDカードの中身は消えないと説明しています。SDカードは抜いてから送ります。",
              "純正バッテリー・充電ケーブル・マウント・防水ハウジングを揃え、型番（HERO9 BLACK など、箱や本体の表記）を控えてから、同じ情報で2〜3社に見積もりを依頼します。",
            ].map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">GoProを売る前にやること5つ</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            上から順に進めると、映像の消し忘れと、初期化の不足による買取不可を避けられます。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>順番</th><th>やること</th><th>理由と注意</th></tr>
              </thead>
              <tbody>
                {BEFORE_SELL.map((r, i) => (
                  <tr key={r[0]}>
                    <th>{i + 1}</th>
                    <td className="text-[13px]">{r[0]}</td>
                    <td className="text-[13px]">{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">
            ※ 1と2はGoPro公式の取扱説明書（MAX2・{CHECKED}確認）、買取不可の条件はラクウル（{formatChecked(getCompany("rakuuru").confirmed_date)}確認）の公式サイトに基づきます。操作の詳細は「売る前のリセット」に記載しています。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">GoPro・アクションカメラを公式サイトに載せている掲載社</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr>
                  <th className="w-32 md:w-44">業者</th>
                  <th>公式サイトの記載</th>
                  <th>買取方法</th>
                  <th>キャンセル時の返送料</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const c = getCompany(r.slug);
                  return (
                    <tr key={r.slug}>
                      <th>
                        <Link href={`/kaitori/${c.slug}/`} className="underline underline-offset-4 hover:text-vermilion">
                          {c.name}
                        </Link>
                        <span className="mt-1 block text-[11px] font-normal text-steel-500">
                          {r.slug === "rakuuru" ? `${formatChecked(c.confirmed_date)}確認` : `${CHECKED}確認（買取方法・返送料は${formatChecked(c.confirmed_date)}確認）`}
                        </span>
                      </th>
                      <td className="text-[13px]">{r.word}</td>
                      <td className="text-[13px]">{fmt(c.methods)}</td>
                      <td className="text-[13px]">{fmt(c.hiyou.hensou)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">
            ※ 横にスクロールできます。表にない掲載社がGoProを受け付けないという意味ではありません（本ページでは確認していません）。出典：カメラのナニワ
            <a href={NANIWA} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">ドローン・アクションカム買取</a>
            、カメラ買取アローズ
            <a href={ARROWS} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">買取商品一覧</a>
            、カメラの買取屋さん
            <a href={YASAN} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">GoPro (ゴープロ)の買取実績</a>
            。
          </p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">公開されているGoProの金額</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            カメラのナニワの「ドローン・アクションカム買取」ページの参考買取価格と、カメラ買取アローズのトップページに載っている買取実績です。アローズの実績は複数点の合計で、GoPro 1台の額ではありません。
          </p>
          <PublishedPrices rows={PRICE_ROWS} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">売る前のリセット（GoPro公式の取扱説明書より）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            GoPro公式の日本語の取扱説明書（MAX2）の「カメラのリセット」の章から、売却に関わる3つを抜き出しました。メニューの名前と場所は機種によって異なるため、お手元の機種の取扱説明書で確認してください。
          </p>
          <div className="space-y-5">
            {[
              {
                t: "出荷時リセット",
                d: "「カメラの元の設定をすべて復元し、すべてのデバイス接続をクリアして、GoProサブスクリプションからカメラの登録を解除します。」と説明され、「人にカメラを譲る場合や、オリジナルの状態に完全に戻したい場合に便利」とされています。MAX2では、リアスクリーンを下にスワイプしてダッシュボードを開き、左にスワイプして「ユーザー設定」>「リセット」>「出荷時リセット」の順にタップします。",
              },
              {
                t: "SDカードは別に抜く",
                d: "同じ説明書には「出荷時の設定を復元しても、SDカードからコンテンツが削除されたり、カメラのソフトウェアに影響を与えたりすることはありません。」とあります。リセットだけでは撮影データは残るため、必要な映像を保存してからSDカードを抜いて送ります。",
              },
              {
                t: "接続のリセット",
                d: "「デバイスの接続をクリアし、カメラのパスワードをリセットします。」と説明され、MAX2では「接続」>「接続のリセット」の順にタップします。スマートフォンのGoPro Quikアプリ側の登録も、あわせて見直しておきます。",
              },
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
          <p className="mt-2 text-xs leading-loose text-steel-500">
            出典：GoPro
            <a href={GOPRO_MANUAL} rel="nofollow noopener" target="_blank" className="underline underline-offset-4">MAX2 取扱説明書（日本語・PDF）</a>
            「カメラのリセット」（{CHECKED}確認）。
          </p>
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
          <h2 className="section-title mb-5">関連ページ</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {[
              { href: "/digital/video-camera/", t: "ビデオカメラ買取", d: "対象品目に「ビデオカメラ」と明記する掲載社" },
              { href: "/digital/drone/", t: "ドローンの買取", d: "買取実績17機の集計と機体登録の手続き" },
              { href: "/guide/uru-mae/", t: "カメラ・レンズを売る前の準備", d: "付属品・データ削除・状態申告" },
              { href: "/kaitori/naniwa/", t: "カメラのナニワの買取条件", d: "宅配キット・返送料・入金" },
              { href: "/kaitori/arrows/", t: "カメラ買取アローズの買取条件", d: "付属品欠品・ジャンクの扱い" },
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
          ※ 本ページの掲載社の記載と金額は{CHECKED}時点の各社公式サイトに基づきます（ラクウルの記載・各社の買取方法と返送料は表の確認日）。買取金額は機種・状態・時期で変わります。申込前に各社の公式サイトで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
