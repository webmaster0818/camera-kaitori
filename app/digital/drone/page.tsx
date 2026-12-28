import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ドローンの買取｜買取実績17機の集計・受付条件の違いと機体登録の抹消・移転の手続き【2026年12月】";
const DESC =
  "ドローンを売る前に、高く売れるドットコム2サイトの買取実績17機（2026年9月29日〜11月26日）の集計、業務用・故障機・海外版の受付条件の違い、国土交通省のドローン情報基盤システムで案内されている機体登録の抹消・所有者移転の手続きを2026年12月3日に確認してまとめました。";
const PATH = "/digital/drone/";
const PUBLISHED = "2026-12-03";
const PAGE_DATE = "2026-12-28";
const CHECKED = "2026年12月3日";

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
  datePublished: PUBLISHED,
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {"name": "高く売れるドットコム ドローン買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/hobby/drawn/"},
  {"name": "カメラ高く売れるドットコム DJI ドローン買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/2299/2616/"},
  {"name": "カメラのナニワ ドローン・アクションカム買取ページ", "url": "https://www.cameranonaniwa.co.jp/kaitori/drone/"},
  {"name": "カメラ買取アローズ ドローンページ", "url": "https://camera-arrows.com/%e3%83%89%e3%83%ad%e3%83%bc%e3%83%b3/"},
  {"name": "国土交通省 ドローン情報基盤システム2.0（登録機能） よくあるご質問", "url": "https://www.dips-reg.mlit.go.jp/contents/drs/question.html"},
  {"name": "国土交通省 DIPS 操作マニュアル「登録機体の削除」", "url": "https://www.dips-reg.mlit.go.jp/contents/drs/preview/DIPS-REG-Manual_Ja_Owner_Delete-UA.pdf"},
  {"name": "国土交通省 DIPS 操作マニュアル「所有機体の譲渡」", "url": "https://www.dips-reg.mlit.go.jp/contents/drs/preview/DIPS-REG-Manual_Ja_Owner_Transfer-UA.pdf"},
  {"name": "国土交通省 無人航空機登録ポータルサイト", "url": "https://www.mlit.go.jp/koku/drone/index.html"},
  {"name": "国土交通省 無人航空機登録要領（令和6年12月2日改正・2026年12月28日確認）", "url": "https://www.mlit.go.jp/koku/content/001442849.pdf"},
  {"name": "e-Gov法令検索 航空法（第132条の8・第132条の11）", "url": "https://laws.e-gov.go.jp/law/327AC0000000231"},
];

const TABLE_0: string[][] = [
  ["17機すべて", "17件", "4,000〜180,000円", "37,000円"],
  ["Mavic 3・3 Classic・3 Pro", "4件", "70,000〜180,000円", "135,000円"],
  ["Mini 4 Pro・Mini 5 Pro・Air 3（いずれも Fly More Combo 系のセット）", "4件", "50,000〜61,000円", "58,500円"],
  ["Mavic 2 Pro・2 Zoom・Mavic Air 2", "4件", "20,000〜25,000円", "24,250円"],
  ["Mavic Mini", "3件", "4,000〜6,000円", "6,000円"],
  ["Phantom 4 Pro V2.0・NEO2", "2件", "18,000〜37,000円", "27,500円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Mini 4 Pro Fly More Combo Plus DJI RC2 GL（未使用品・北海道）", "kind": "買取実績", "value": "57,000円", "date": "2026年11月26日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MINI4 PRO Fly MoreコンボPlus（程度良好・東京都）", "kind": "買取実績", "value": "60,000円", "date": "2026年11月19日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Phantom 4 Pro V2.0 WM331S（一般中古・広島県）", "kind": "買取実績", "value": "37,000円", "date": "2026年11月16日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Dji NEO2 FlyMOREコンボ NE2003（一般中古・愛知県）", "kind": "買取実績", "value": "18,000円", "date": "2026年11月13日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Mavic Mini（一般中古・福岡県）", "kind": "買取実績", "value": "4,000円", "date": "2026年11月11日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Air 3 Fly More Combo DJI RC 2（程度良好・兵庫県）", "kind": "買取実績", "value": "50,000円", "date": "2026年11月11日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MAVIC 3 L2A RC231 リモコン プロペラガード ケース付（一般中古・福岡県）", "kind": "買取実績", "value": "120,000円", "date": "2026年11月11日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MINI 5 PRO Fly More Combo plus DJI RC2（一般中古・千葉県）", "kind": "買取実績", "value": "61,000円", "date": "2026年11月10日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "dji mavic3 pro fly more combo RM330 元バッテリー3+3 付属品・ケース付き（一般中古・滋賀県）", "kind": "買取実績", "value": "150,000円", "date": "2026年11月4日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MAVIC3 CLASSIC L2C RM330 送信機（程度良好・神奈川県）", "kind": "買取実績", "value": "70,000円", "date": "2026年11月2日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI mavic 3 pro Fly More コンボ L2S RM330 dji RC コントローラー付き（美品・宮城県）", "kind": "買取実績", "value": "180,000円", "date": "2026年10月27日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Mavic Air 2 Fly More Combo（未使用品・埼玉県）", "kind": "買取実績", "value": "25,000円", "date": "2026年10月19日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MAVIC MINI MT1SD25 コントローラー付（一般中古・愛知県）", "kind": "買取実績", "value": "6,000円", "date": "2026年10月7日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MAVIC 2 PRO 送信機セット（一般中古・香川県）", "kind": "買取実績", "value": "23,500円", "date": "2026年10月7日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI MAVIC 2 ZOOM L1Z（一般中古・愛知県）", "kind": "買取実績", "value": "20,000円", "date": "2026年10月7日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Mavic Mini MR1SD25 2019年製（一般中古・千葉県）", "kind": "買取実績", "value": "6,000円", "date": "2026年10月4日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI Mavic 2 Pro L1P コントローラー バッテリー（程度良好・兵庫県）", "kind": "買取実績", "value": "25,000円", "date": "2026年9月29日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI C8000 CHX101-7000 インテリジェント バッテリー ステーション 充電器 業務用（未使用品・北海道）", "kind": "買取実績", "value": "40,000円", "date": "2026年11月21日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI RM500 スマートコントローラー スマート送信機（一般中古・山口県）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月16日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI GL800A Cendence 送信機（一般中古・山梨県）", "kind": "買取実績", "value": "12,000円", "date": "2026年11月10日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI IN2BS TB50 バッテリーステーション バッテリー セット（一般中古・山梨県）", "kind": "買取実績", "value": "65,000円", "date": "2026年11月10日"},
];

const TABLE_3: string[][] = [
  ["Mavic 3 Pro", "カメラ高く売れるドットコムの目安（2026年3月時点）45,000〜115,000円", "同社の実績は150,000円（2026年11月4日）と180,000円（10月27日）で、目安の上限を上回っています。"],
  ["Mini 4 Pro", "同社の目安（2026年3月時点・DJI RC 2付属）26,000〜71,000円", "実績は57,000円（未使用品）と60,000円（程度良好）で、目安の範囲内です。"],
  ["Mavic Mini", "同社の目安（2026年3月時点）3,000〜10,000円", "実績は4,000円・6,000円・6,000円で、目安の範囲内です。"],
  ["Mavic Pro", "カメラ買取アローズの買取上限価格90,000円（日付の記載なし）", "カメラ高く売れるドットコムの目安（2026年3月時点）は Mavic Pro Platinum／Mavic Pro で5,000〜15,000円です。上限価格は時点が不明のため、申込前に確認します。"],
  ["Phantom 4 系", "カメラ買取アローズの Phantom 4 の買取上限価格85,000円（日付の記載なし）", "カメラ高く売れるドットコムの Phantom 4 Pro V2.0／Advanced の目安は20,000〜50,000円、Phantom 4 Pro V2.0 の実績は37,000円（2026年11月16日）です。"],
];

const TABLE_4: string[][] = [
  ["業務用の機体", "「現在は買取しておりません」（水中用も同じ）", "Inspire・Matrice など大型の業務用も出張買取で対応", "玩具用から空撮用・業務用まで対象"],
  ["玩具用（トイドローン）", "買取する", "記載を確認できず", "旧モデルやトイドローンも対象になる場合がある"],
  ["故障・破損", "足の破損などは買取可。まったく動かないものは価格が付かない場合がある", "傷や多少の動作不良は多くの場合買取可。墜落歴・水没歴は大幅減額または買取が難しい場合がある", "プロペラが回らない・充電できないものでも値が付く場合がある"],
  ["バッテリー", "欠品などで点検できない場合は断ることがある。充電回数も確認する", "軽微な膨張は減額、著しい膨張は断る場合がある", "膨張の有無・充電の可否を確認する"],
  ["海外版（技適マークなし）", "記載を確認できず", "買取を断る", "記載を確認できず"],
  ["登録済みの機体", "記載を確認できず", "買取可能。登録の抹消手続きは買取後に同社で対応", "記載を確認できず"],
  ["事前の準備", "最新のファームウエアに更新して持ち込む", "Fly More Combo の付属品をそろえる", "SDカードを外すかデータを消去する"],
];

const STEPS_5 = [
  {"t": "登録の有無と登録記号を確認する", "d": "屋外を飛行させる100g以上のドローン・ラジコン機が登録の対象です（国土交通省 無人航空機登録ポータルサイト）。機体に表示した登録記号と、DIPSの所有機体の一覧を照合します。この重量は機体本体とバッテリーの合計で、そのほかの取り外せる付属品は含みません。100g未満の機体は登録の対象外です（国土交通省 無人航空機登録要領・2026年12月28日確認）。"},
  {"t": "抹消するか、所有者を移転するかを買取店と決める", "d": "DIPSのよくあるご質問は、売却する場合、登録を抹消した上で売却するか、売却後に新たな所有者とともに移転手続をとるよう求めています。航空法第132条の8では、所有者に変更があった場合、変更後の所有者が15日以内に届け出ることとされています。国土交通省の無人航空機登録要領にも、売却などの理由で抹消の登録ができること、登録事項の変更は15日以内に届け出ることが書かれています（2026年12月28日確認）。"},
  {"t": "抹消する場合：DIPSの「登録機体の削除」から申請する", "d": "機体を選び、削除（抹消）する理由を機体ごとに入力して申請します。所有者に届くメールで到達確認を行うと手続きが進み、完了するとメールが届きます。必要なものはDIPSのアカウントと削除理由です（操作マニュアル）。"},
  {"t": "移転する場合：「所有機体の譲渡」から申請する", "d": "受取人のDIPSのログインID・氏名・メールアドレスを入力して申請し、届いた譲渡用パスワードを受取人に伝えます。機体は一度の届出で1台ずつ選択します。受け取りの手続きは新しい所有者が行います。"},
  {"t": "処分・紛失・破損の場合も抹消する", "d": "航空法第132条の11は、滅失・解体したとき、2か月間存否が不明になったとき、無人航空機でなくなったときに、15日以内に抹消を申請するよう定めています。売れずに処分する場合も、DIPSは抹消を求めています。"},
  {"t": "データと付属品を整える", "d": "SDカードを外し、機体の内蔵ストレージの撮影データを消去します。機体と製造元のアカウントを連携している場合は、解除の方法を製造元の公式案内で確認します。送信機・予備バッテリー・充電ハブ・ケース・箱は機体と一緒にまとめます。"},
];

const SUMMARY = [
  "買取実績17機（付属品だけの4件と2サイトで重複する1件を除く）の中央値は37,000円、範囲は4,000〜180,000円です。機種による差が大きく、Mavic 3 シリーズ4機は70,000〜180,000円、Mavic Mini 3機は4,000〜6,000円でした。",
  "国土交通省のドローン情報基盤システム（DIPS）のよくあるご質問は、登録した機体を売却する場合、「登録を抹消した上で売却」するか、「売却後に新たな所有者とともに所有者の移転手続」をとるよう案内しています。",
  "カメラ高く売れるドットコムは、登録済みの機体も買取可能で「登録の抹消手続きは買取後に当社で対応」と記載しています。一方、DIPSの抹消の操作マニュアルでは所有者のアカウントでの申請と到達確認が必要とされているため、ご自身の操作が必要かどうかを申込時に確認します。",
  "カメラのナニワは業務用・水中用のドローンを「現在は買取しておりません」とし、カメラ高く売れるドットコムは技適マークのない海外版を断るとしています。依頼先は機体の種類で絞り込めます。",
];

const LINKS = [
  {"href": "/digital/video-camera/gopro/", "t": "GoPro・アクションカムの買取", "d": "公開価格と出荷時リセットの手順"},
  {"href": "/digital/video-camera/", "t": "ビデオカメラの買取", "d": "掲載7社の付属品欠品・故障品の扱い"},
  {"href": "/guide/uru-mae/", "t": "カメラ・レンズを売る前の準備", "d": "付属品・データ削除・状態申告の方法"},
  {"href": "/kaitori/camera-takakuureru/", "t": "カメラ高く売れるドットコムの買取条件", "d": "査定料・送料・入金の公式記載"},
];

const FAQS = [
  {"q": "ドローンの買取相場はいくらですか？", "a": "当サイトでは、高く売れるドットコムとカメラ高く売れるドットコムの買取実績17機（2026年9月29日〜11月26日）を集計しました。中央値は37,000円、範囲は4,000〜180,000円です（2026年12月3日確認）。件数が少なく DJI 製だけのため、お手元の機種の金額は機種名と付属品をそろえて査定を依頼してください。"},
  {"q": "売る前に機体登録の抹消は必要ですか？", "a": "DIPSのよくあるご質問は、登録を抹消した上で売却するか、売却後に新しい所有者とともに移転手続をとるよう案内しています。カメラ高く売れるドットコムは「登録の抹消手続きは買取後に当社で対応」としています（2026年12月3日確認）。どちらの方法になるか、ご自身の操作が必要かを申込時に確認してください。"},
  {"q": "一度抹消した機体は、もう飛ばせないのですか？", "a": "DIPSのよくあるご質問では、抹消した機体を再度登録することは可能で、その場合は新しい登録記号が発行されるとしています（2026年12月3日確認）。国土交通省の無人航空機登録要領でも、以前と同じ登録記号は使えないとされています（2026年12月28日確認）。売却を取りやめて再び屋外で飛ばす場合は、登録をし直す必要があります。"},
  {"q": "業務用のドローンも売れますか？", "a": "カメラのナニワは業務用と水中用を現在買取していません。カメラ高く売れるドットコムは Inspire・Matrice などの業務用機材を出張買取の対象とし、Inspire 3／2 で250,000〜950,000円、Matrice シリーズで80,000〜800,000円の目安（2026年3月時点）を載せています（2026年12月3日確認）。"},
  {"q": "バッテリーが膨らんだドローンは売れますか？", "a": "カメラ高く売れるドットコムは、軽微な膨張は減額での買取、著しい膨張は断る場合があるとしています。カメラのナニワは、バッテリーがなく点検できない場合は断ることがあるとしています（2026年12月3日確認）。膨らんだバッテリーは充電せず、状態を申告して送付の可否を確認してください。"},
];

export default function DigitalDronePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ドローンの買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">DRONE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ドローンの買取｜買取実績17機の集計、受付条件の違い、売る前後に必要な機体登録の手続き
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、ドローンの買取相場を独自に推定していません。本ページでは、株式会社マーケットエンタープライズが運営する高く売れるドットコムとカメラ高く売れるドットコムの2サイトに載っているドローンの買取実績を集計し、カメラのナニワ・カメラ買取アローズを含む受付条件の違いと、国土交通省が案内する登録の手続きを並べてご説明します。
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
          <h2 className="section-title mb-2">{"当サイトの集計：買取実績17機の中央値（シリーズ別）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"2サイトに載っている実績を合わせ、付属品だけの4件と重複する1件（MAVIC 3 L2A）を除いた17機を、商品名のシリーズ名で分けました。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 件数が偶数の区分は中央の2件の平均です。件数が少なく、すべて DJI 製です。状態の区分（未使用品・美品・程度良好・一般中古）は分けていません。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"ドローン本体の買取実績（17機）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と買取した地域です。"}
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"送信機・バッテリーだけの買取実績（4件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"高く売れるドットコムのドローンの買取実績12件のうち4件は、機体ではなく送信機やバッテリーステーションでした。機体を手放した後に残った付属品も査定の対象になることがわかります。"}
          </p>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"公開されている目安・上限額は時点の違いに注意が必要です"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"同じ機種でも、値の種類と時点によって金額が大きく異なります。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>公開されている値</th><th>当サイトで確認した違い</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ カメラのナニワの「ドローン・アクションカム」のページに載っている参考買取価格12件は、GoPro・Insta360・DJI Osmo・ソニーなどのカメラで、ドローンの機体は含まれていませんでした（2026年12月3日確認）。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"依頼先ごとの受付条件"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"公式サイトに書かれている内容です。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>カメラのナニワ</th><th>カメラ高く売れるドットコム（DJIのページ）</th><th>高く売れるドットコム（ドローンのページ）</th></tr>
              </thead>
              <tbody>
                {TABLE_4.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ カメラ買取アローズもドローンの買取ページを設け、DJI・Holy Stone・Parrot・京商などを対象に挙げています（2026年12月3日確認）。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"売る前後に必要な機体登録の手続き（国土交通省）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"重量100g以上（機体本体とバッテリーの合計）の無人航空機は登録の対象です。登録した機体を手放すときの手続きは、次のとおり案内されています。"}
          </p>
          <div className="mt-3 space-y-5">
            {STEPS_5.map((s, i) => (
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
