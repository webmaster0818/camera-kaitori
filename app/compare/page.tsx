import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ctaFor,
  feeSummary,
  fmt,
  kaitoriCompanies,
  kitSummary,
  platformCompanies,
  serviceTypeOf,
} from "@/lib/companies";
import { checkedLabelAll, formatChecked } from "@/lib/companies";
import AffPixel from "@/components/AffPixel";

export const metadata: Metadata = {
  title: "カメラ買取価格の一覧はどこで見る？公式4社の一覧ページと出張買取・送料・入金の比較表【2026年12月確認】",
  description:
    "カメラの買取価格一覧を公式で見られる4社（キタムラ・ナニワ・大黒屋・アローズ）のページ、キタムラなど出張買取に対応する7社の出張料・エリア、買取10社・一括査定3サービスの送料・返送料・入金・キャンセル規定を公式サイトで確認して比較しています。",
  alternates: { canonical: "/compare/" },
};

export default function ComparePage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "比較表", path: "/compare/" },
        ]}
      />
      <div className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">COMPARISON TABLE</p>
        <h1 className="font-display text-2xl leading-snug text-steel-900 md:text-4xl">
          カメラ買取サービスの統一比較表
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          掲載サービスの条件を、各社公式サイトの一次確認にもとづき、統一基準で掲載しています。
          <strong className="text-steel-800">確認日: {checkedLabelAll()}</strong>
          。公式サイトで確認できなかった項目は「公式では確認できず」と表示しています。買取価格は状態と時期により変動するため金額は掲載しておらず、条件の比較に限定しています（価格一覧を公式で見られる会社は<a className="underline underline-offset-4" href="#kaitori-kakaku">下の表</a>にまとめています）。ご利用前に、各社公式サイトにて最新の条件・詳細な規定をご確認ください。
        </p>

        <div className="mt-6 max-w-3xl border-l-4 border-vermilion bg-chalk-card px-5 py-4 text-sm leading-loose text-steel-800">
          <p>
            <strong>カメラの買取価格の一覧は？</strong>──機種別の価格を公式サイトで一覧で見られるのは、カメラのキタムラ（買取上限価格の例）・カメラのナニワ（買取り実績一覧の参考買取価格）・大黒屋（買取価格検索）・カメラ買取アローズ（買取商品一覧の買取上限価格）の4社です。各社のページへのリンクは<a className="underline underline-offset-4" href="#kaitori-kakaku">価格一覧の表</a>にまとめています（2026年12月14日確認）。
          </p>
          <p className="mt-2">
            <strong>カメラのキタムラの出張買取は？</strong>──公式の買取ページに「日本全国に無料出張」（2025年8月時点の表記）とあり、申込は電話（0120-640-055・9:00〜18:00・年末年始を除く）またはLINE（24時間受付）です。和歌山県は出張買取または宅配買取のみで、離島と一部地域は出張対象外です。出張買取に対応する他社とあわせて<a className="underline underline-offset-4" href="#shucchou">出張買取の表</a>で比較できます（2026年12月14日確認）。
          </p>
        </div>

        <h2 className="section-title mt-12 mb-4">買取サービス（宅配・出張）</h2>
        <div className="overflow-x-auto border border-chalk-line">
          <table className="spec-table min-w-[1360px]">
            <thead>
              <tr>
                <th className="min-w-[9rem]">名称</th>
                <th className="min-w-[11rem]">買取方法・対応エリア</th>
                <th className="min-w-[11rem]">対象</th>
                <th className="min-w-[10rem]">査定料・出張料</th>
                <th className="min-w-[10rem]">送料・返送料</th>
                <th className="min-w-[10rem]">入金</th>
                <th className="min-w-[11rem]">キャンセル規定</th>
                <th className="min-w-[11rem]">故障・ジャンク</th>
                <th className="min-w-[10rem]">遺品・大量・法人</th>
                <th className="min-w-[13rem]">運営会社・古物商許可</th>
              </tr>
            </thead>
            <tbody>
              {kaitoriCompanies.map((c) => {
                const cta = ctaFor(c);
                return (
                  <tr key={c.slug}>
                    <td>
                      <Link
                        href={`/kaitori/${c.slug}/`}
                        className="font-display text-base text-vermilion underline underline-offset-4 hover:text-vermilion-deep"
                      >
                        {c.name}
                      </Link>
                      <a
                        href={cta.href}
                        rel={cta.rel}
                        target="_blank"
                        className="mt-2 block text-[11px] text-steel-500 hover:text-vermilion"
                      >
                        公式サイト ↗
                      </a><AffPixel src={cta.pixel} />
                    </td>
                    <td>
                      {fmt(c.methods)}
                      <br />
                      <span className="text-xs text-steel-500">エリア: {fmt(c.area)}</span>
                    </td>
                    <td>{fmt(c.target)}</td>
                    <td>{feeSummary(c)}</td>
                    <td>{kitSummary(c)}</td>
                    <td>{fmt(c.nyukin)}</td>
                    <td>{fmt(c.cancel)}</td>
                    <td>{fmt(c.broken)}</td>
                    <td>{fmt(c.ihin)}</td>
                    <td>
                      {c.operator.name}
                      <br />
                      <span className="text-xs text-steel-500">
                        古物商: {fmt(c.operator.kobutsu)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2 className="section-title mt-14 mb-4">一括査定・価格比較サービス</h2>
        <p className="mb-4 max-w-3xl text-sm leading-loose text-steel-600">
          以下は、カメラを直接買い取るサービスではなく、複数の買取店へ一括で査定を依頼したり、買取価格を比較したりするためのサービスです。仕組みが買取業者とは異なるため、別表で掲載しています。
        </p>
        <div className="overflow-x-auto border border-chalk-line">
          <table className="spec-table min-w-[960px]">
            <thead>
              <tr>
                <th className="min-w-[9rem]">名称</th>
                <th className="min-w-[12rem]">サービス形態</th>
                <th className="min-w-[12rem]">対象</th>
                <th className="min-w-[8rem]">利用料</th>
                <th className="min-w-[14rem]">流れ</th>
                <th className="min-w-[13rem]">運営会社</th>
              </tr>
            </thead>
            <tbody>
              {platformCompanies.map((c) => {
                const cta = ctaFor(c);
                return (
                  <tr key={c.slug}>
                    <td>
                      <Link
                        href={`/kaitori/${c.slug}/`}
                        className="font-display text-base text-vermilion underline underline-offset-4 hover:text-vermilion-deep"
                      >
                        {c.name}
                      </Link>
                      <a
                        href={cta.href}
                        rel={cta.rel}
                        target="_blank"
                        className="mt-2 block text-[11px] text-steel-500 hover:text-vermilion"
                      >
                        公式サイト ↗
                      </a><AffPixel src={cta.pixel} />
                    </td>
                    <td>{serviceTypeOf(c)}</td>
                    <td>{fmt(c.target)}</td>
                    <td>{fmt(c.hiyou.satei)}</td>
                    <td>{fmt(c.methods)}</td>
                    <td>
                      {c.operator.name}
                      <br />
                      <span className="text-xs text-steel-500">
                        古物商: {fmt(c.operator.kobutsu)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-steel-500">
          ※ 表は横にスクロールできます。表中の「公式では確認できず」は、{checkedLabelAll()}時点の当サイトの調査で、公式サイト上に該当する記載を確認できなかったことを示します（サービスが存在しないという意味ではありません）。
        </p>

        <section id="kaitori-kakaku" className="mt-14">
          <h2 className="section-title mb-4">カメラの買取価格一覧はどこで見られるか（各社公式・2026年12月14日確認）</h2>
          <p className="mb-4 max-w-3xl text-sm leading-loose text-steel-600">
            当サイトは買取価格（金額）を転載していません。機種ごとの価格を一覧で確かめたいときは、下の各社公式ページで型番を探すのが確実です。公式に載っているのは「上限価格」や「参考買取価格（過去の実績）」で、状態・付属品・時期によって実際の査定額は変わります。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table min-w-[760px]">
              <thead>
                <tr><th>会社</th><th>公式で価格を見られるページ</th><th>注意点（公式の記載）</th></tr>
              </thead>
              <tbody>
              <tr>
                <td className="font-medium"><Link className="text-vermilion underline underline-offset-4" href="/kaitori/kitamura/">カメラのキタムラ</Link></td>
                <td><a className="underline underline-offset-4" href="https://www.kitamura.jp/used/" target="_blank" rel="noopener noreferrer">買取ページ内に機種別の「買取 上限価格」の例</a></td>
                <td className="text-xs text-steel-600">ページ上の注記は「2025年8月13日時点の買取上限価格」。上限価格は事前の告知なしに変動するとの注記あり</td>
              </tr>
              <tr>
                <td className="font-medium"><Link className="text-vermilion underline underline-offset-4" href="/kaitori/naniwa/">カメラのナニワ</Link></td>
                <td><a className="underline underline-offset-4" href="https://www.cameranonaniwa.co.jp/kaitori/record/" target="_blank" rel="noopener noreferrer">「買取り実績一覧」に機種別の参考買取価格</a></td>
                <td className="text-xs text-steel-600">公式は「表示される買取実績は一部抜粋」と記載。買取ページの「買取り上限金額を調べる」からも同じページへ進めます</td>
              </tr>
              <tr>
                <td className="font-medium"><Link className="text-vermilion underline underline-offset-4" href="/kaitori/daikokuya/">大黒屋</Link></td>
                <td><a className="underline underline-offset-4" href="https://kaitori.e-daikoku.com/denka/camera/" target="_blank" rel="noopener noreferrer">カメラ買取ページに機種別の買取価格と「すべての価格を見る」</a></td>
                <td className="text-xs text-steel-600">価格の一覧は大黒屋の買取価格検索ページに移ります</td>
              </tr>
              <tr>
                <td className="font-medium"><Link className="text-vermilion underline underline-offset-4" href="/kaitori/arrows/">カメラ買取アローズ</Link></td>
                <td><a className="underline underline-offset-4" href="https://camera-arrows.com/%e8%b2%b7%e5%8f%96%e5%95%86%e5%93%81%e4%b8%80%e8%a6%a7/" target="_blank" rel="noopener noreferrer">「買取商品一覧」に機種別の「買取上限価格」</a></td>
                <td className="text-xs text-steel-600">上限価格のため、状態・付属品で実際の査定額は下がる場合があります</td>
              </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 上の4社以外（フジヤカメラ・じゃんぱら・ラクウル・カメラの買取屋さん・ウリエル・カメラ高く売れるドットコム）は、2026年11月29日の確認で機種別の価格一覧ページを特定できなかったため、この表には掲載していません。型番と状態を伝えて、各社の無料査定・見積もりで確かめてください。一覧の価格を比べるときは、上の表の送料・返送料・入金日もあわせて確認すると、手取りの差を見落としにくくなります。
          </p>
        </section>

        <section id="shucchou" className="mt-14">
          <h2 className="section-title mb-4">カメラの出張買取に対応している会社（出張料・対応エリア）</h2>
          <p className="mb-4 max-w-3xl text-sm leading-loose text-steel-600">
            掲載している買取10社のうち、公式サイトでカメラの出張買取を案内している会社です。出張料と対応エリアは公式の記載を転記しています（確認日は各社の行に記載）。カメラのキタムラの申込窓口は、電話（0120-640-055・9:00〜18:00・年末年始を除く。18時以降は翌営業日に折り返し）とLINE（24時間受付）です（公式の買取ページ、2026年12月14日確認）。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table min-w-[900px]">
              <thead>
                <tr><th className="min-w-[9rem]">会社</th><th className="min-w-[12rem]">出張料（公式の記載）</th><th className="min-w-[20rem]">出張の対応エリア</th><th className="min-w-[7rem]">確認日</th></tr>
              </thead>
              <tbody>
                {kaitoriCompanies
                  .filter((c) => c.hiyou.shucchou && /無料/.test(c.hiyou.shucchou) && !/記載なし|該当なし|確認できず/.test(c.hiyou.shucchou))
                  .map((c) => (
                    <tr key={c.slug}>
                      <td className="font-medium"><Link className="text-vermilion underline underline-offset-4" href={`/kaitori/${c.slug}/`}>{c.name}</Link></td>
                      <td>{fmt(c.hiyou.shucchou)}</td>
                      <td className="text-xs text-steel-600">{fmt(c.area)}</td>
                      <td className="text-xs text-steel-600">{c.slug === "kitamura" ? `${formatChecked("2026-12-14")}（出張の項目）` : formatChecked(c.confirmed_date)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 業者が自宅などを訪れて契約する出張買取は、特定商取引法の「訪問購入」の規制の対象です。法律で決められた書面を受け取った日から数えて8日以内であれば、クーリングオフができます（適用されない場合もあります。出典：<a href="https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" className="underline underline-offset-4" rel="nofollow noopener" target="_blank">特定商取引法ガイド「訪問購入」</a>・2026年12月30日確認）。フジヤカメラ・じゃんぱら・ラクウルの出張の扱いは、上の比較表と各社ページの記載をご確認ください。
          </p>
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="border border-chalk-line bg-chalk-card p-6">
            <h2 className="font-display text-lg text-steel-900">
              種類・状況別の比較
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link className="text-vermilion underline underline-offset-4" href="/film/">フィルムカメラの買取</Link></li>
              <li><Link className="text-vermilion underline underline-offset-4" href="/old-lens/">オールドレンズの買取</Link></li>
              <li><Link className="text-vermilion underline underline-offset-4" href="/digital/">デジタル一眼・ミラーレスの買取</Link></li>
              <li><Link className="text-vermilion underline underline-offset-4" href="/broken/">壊れたカメラ・ジャンク・カビありレンズの売却</Link></li>
              <li><Link className="text-vermilion underline underline-offset-4" href="/situation/ihin/">遺品・実家整理で出てきたカメラの売却</Link></li>
            </ul>
          </div>
          <div className="flex flex-col justify-center border border-chalk-line bg-steel-800 p-6 text-chalk">
            <h2 className="font-display text-lg">出張買取とクーリングオフ</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-steel-200">
              業者が自宅を訪れて買い取る出張買取は、特定商取引法の「訪問購入」の規制の対象です。法律で決められた書面を受け取った日から数えて8日以内であれば、クーリングオフができます。適用されない場合と相談先は、トラブル対処ガイドでご説明しています。
            </p>
            <Link href="/guide/trouble/" className="btn-primary mt-5 self-start text-sm">
              カメラ買取のトラブル対処法
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
