import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { fmt, formatChecked, getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ストロボ・ジンバル・撮影機材の買取｜実績31件の金額と、受付する6社の条件【2026年12月】";
const DESC =
  "ストロボの買取実績は9件で1,000〜74,000円、ジンバルは5件で5,000〜47,000円でした。照明・業務用ビデオカメラを含む実績31件を種類別に集計し、買取対象に載せている6社の故障品の扱いと返送料を比べました（2026年12月4日集計）。";
const PATH = "/guide/satsuei-kizai/";
const MODIFIED = "2026-12-17";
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
  dateModified: MODIFIED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {"name": "カメラ高く売れるドットコム 撮影機材買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/932/"},
  {"name": "カメラ高く売れるドットコム Photona（フォトナ）買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/360/"},
  {"name": "高く売れるドットコム 撮影機材買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/camera-kizai/"},
  {"name": "高く売れるドットコム ストロボ買取ページ", "url": "https://www.takakuureru.com/camera/camera-kizai/clip-on-strobe/"},
  {"name": "高く売れるドットコム スタビライザー買取ページ", "url": "https://www.takakuureru.com/camera/camera-kizai/stabilizer/"},
  {"name": "カメラ買取アローズ トップページ（買取対象外・減額対象の案内）", "url": "https://camera-arrows.com/"},
];

const DATA_0: string[][] = [
  ["業務用ビデオカメラ", "10件", "3,500〜258,000円", "100,000円"],
  ["ストロボ本体", "9件", "1,000〜74,000円", "17,000円"],
  ["ストロボの周辺（送信機・リフレクター）", "3件", "4,000〜8,000円", "7,000円"],
  ["ジンバル・サポートベスト", "5件", "5,000〜47,000円", "10,000円"],
  ["照明・モニター・三脚・記録カード", "4件", "1,500〜10,000円", "6,500円"],
];

const DATA_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto プロフォト A1 Air TTL-C ストロボ フラッシュ Canon用 撮影機材 カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "26,000円", "date": "2026年11月20日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto プロフォト A1 Air TTL-C ストロボ フラッシュ Canon用 撮影機材 カメラ周辺機器 中古（一般中古・山梨県）", "kind": "買取実績", "value": "12,500円", "date": "2026年11月2日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Broncolor Grafit A4 スタジオ ストロボ 発電機 ブロンカラー 中古（一般中古・東京都）", "kind": "買取実績", "value": "17,000円", "date": "2026年11月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "CONTAX 京セラ TLA200 エレクトロニックフラッシュ ストロボ G1 G2用 カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "35,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto B10 Plus Air TTL オフカメラフラッシュ ストロボ バッテリー2個付 プロフォト 中古（一般中古・東京都）", "kind": "買取実績", "value": "74,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon DS401051 600EX-RT EOS スピード ライト フラッシュ ストロボ キャノン カメラ周辺機器 中古 美品（美品・東京都）", "kind": "買取実績", "value": "1,000円", "date": "2026年11月16日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Godox AD300 Pro ゴドックス フラッシュ ストロボ カメラ周辺機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "24,000円", "date": "2026年11月8日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Photona HERO-24α limited ヘッド ジェネレーター セット 大型 ストロボ 撮影機材 フォトナ 中古（一般中古・北海道）", "kind": "買取実績", "value": "8,000円", "date": "2026年6月30日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "PHOTONA HERO-24α FV PH-2508II ストロボ（一般中古・熊本県）", "kind": "買取実績", "value": "10,000円", "date": "2026年3月14日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto OCF Magnum Reflector マグナムリフレクター プロフォト ストロボ 中古（一般中古・東京都）", "kind": "買取実績", "value": "4,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto 901045 Air Remote TTL-S SONY用 プロフォト ワイヤレス トランスミッター ストロボ 中古（一般中古・東京都）", "kind": "買取実績", "value": "8,000円", "date": "2026年11月22日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Profoto Air Remote TTL-C Canon キャノン 用 プロフォト リモートコントロール ストロボ ワイヤレストランスミッター 中古（一般中古・東京都）", "kind": "買取実績", "value": "7,000円", "date": "2026年11月20日"},
];

const DATA_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DF DIGITALFOTO THANOS ジンバルサポートベスト アーム スタビライザー カメラ周辺機器 撮影機材 中古（一般中古・東京都）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月13日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI RS 3 Mini HG7711 カメラ用ジンバル スタビライザー 中古 良好（程度良好・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年11月18日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI P20M RS 3 Mini 2023年製 小型ジンバル スタビライザー カメラ 周辺機器 中古 良好（程度良好・兵庫県）", "kind": "買取実績", "value": "7,500円", "date": "2026年11月7日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI RS 3 PRO P11C スタビライザー 3軸 ジンバル カメラ周辺機器 中古 良好（程度良好・福岡県）", "kind": "買取実績", "value": "25,000円", "date": "2026年10月30日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "DJI RS 5 Combo HG7153 ジンバル スタビライザー 2026年4月製 撮影機器 中古 美品（美品・東京都）", "kind": "買取実績", "value": "47,000円", "date": "2026年10月29日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "NANLITE FS-60B 4台セット バイカラーLEDスポットライト スタジオ照明 撮影機材 中古（一般中古・東京都）", "kind": "買取実績", "value": "5,000円", "date": "2026年11月11日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Portkeys LH7C 7インチ 高輝度 4K HDMI カメラモニター 撮影機材 ポートキーズ 中古（一般中古・兵庫県）", "kind": "買取実績", "value": "8,000円", "date": "2026年11月7日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MVT502AM 三脚 MVH500A 雲台 セット カメラ周辺機器 撮影機材 中古（一般中古・奈良県）", "kind": "買取実績", "value": "1,500円", "date": "2026年11月3日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Panasonic AJ-P2E064XG 64GB P2カード Eシリーズ 64gb × 6枚 他2枚 フォーマット済み 撮影機材 中古（一般中古・三重県）", "kind": "買取実績", "value": "10,000円", "date": "2026年10月30日"},
];

const DATA_3: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY HDR-FX7 ハンディカム 業務用 ビデオカメラ ソニー 2007年製 撮影機材 中古（一般中古・奈良県）", "kind": "買取実績", "value": "3,500円", "date": "2026年11月3日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY HVR-Z7J HDV DVCAM カムコーダー ソニー ビデオカメラ 2008年製 業務用 プロ向け ソニー 中古（一般中古・千葉県）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月18日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon XA10 業務用 フルHD デジタル ビデオカメラ 中古（一般中古・神奈川県）", "kind": "買取実績", "value": "25,000円", "date": "2026年11月2日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY PXW-Z190V XDCAM メモリーカムコーダー ビデオカメラ 779h 業務用 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "100,000円", "date": "2026年10月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY PXW-Z190V XDCAM メモリーカムコーダー ビデオカメラ 通電時間669h 業務用 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "100,000円", "date": "2026年10月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY PXW-Z280V メモリーカムコーダー ビデオカメラ 通電時間:1058h 業務用 中古（一般中古・埼玉県）", "kind": "買取実績", "value": "205,000円", "date": "2026年10月26日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY HXR-NX80 ソリッドステートメモリーカムコーダー 4K ソニー 業務用ビデオカメラ 中古（一般中古・東京都）", "kind": "買取実績", "value": "100,000円", "date": "2026年10月13日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Panasonic AG-HMC155 業務用 AVCHD メモリーカードカメラレコーダー 映像機器 中古（一般中古・東京都）", "kind": "買取実績", "value": "30,000円", "date": "2026年9月29日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Canon キヤノン XF605 業務用デジタルビデオカメラ 4K 1.0型CMOS 予備バッテリー アクセサリーセット 中古（一般中古・京都府）", "kind": "買取実績", "value": "258,000円", "date": "2026年9月5日"},
  {"company": "高く売れるドットコム／カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "SONY PXW-Z90V 業務用ビデオカメラ メモリーカムコーダー 通電時間約490時間 2021年製 ソニー 中古 訳有（一般中古・東京都）", "kind": "買取実績", "value": "144,000円", "date": "2026年8月24日"},
];

const DATA_4: string[][] = [
  ["Profoto D2 モノブロック（500Ws）", "60,000円～80,000円", "30,000円～60,000円"],
  ["Profoto B10 Plus", "80,000円～110,000円", "45,000円～80,000円"],
  ["Profoto Pro-10 ジェネレーター", "280,000円～420,000円", "120,000円～280,000円"],
  ["broncolor Siros モノブロック", "25,000円～50,000円", "10,000円～25,000円"],
  ["COMET モノブロック", "10,000円～20,000円", "3,000円～10,000円"],
  ["Godox AD600 Pro", "20,000円～32,000円", "10,000円～20,000円"],
  ["フォトナ HERO-24／24β", "10,000円～16,000円", "4,000円～8,000円"],
  ["Sachtler ビデオ三脚", "100,000円～180,000円", "40,000円～100,000円"],
  ["Sekonic 露出計（L-858D等）", "25,000円～35,000円", "12,000円～25,000円"],
];

const STEPS = [
  {"t": "機材リストを作る", "d": "ヘッド・ジェネレーター・送信機・スタンドを分け、銘板シールの型番と製造番号を控えます。カメラ高く売れるドットコムは、型番が不明な場合も出張査定などで対応するとしています。"},
  {"t": "動作を1台ずつ確認する", "d": "ストロボは発光とチャージ、ジンバルはモーターと電池、業務用ビデオカメラは通電時間を確認します。フォトナのページは、長期間通電していない機材は内部コンデンサーの液漏れ・発火のおそれが高まるとしています。無理に電源を入れず、申告してください。"},
  {"t": "ケーブルと付属品をそろえる", "d": "電源ケーブル、シンクロコード、リフレクター、ソフトボックス、アンブレラ、スタンド、ケース、電池、充電器が査定額に関わる付属品として挙げられています。"},
  {"t": "記録カードの中身を消す", "d": "業務用カメラやモニターにカードが残っていないかを見ます。顧客の映像が入っている場合は、社内の手順で消去してから渡します。"},
  {"t": "法人は書類を先に確認する", "d": "カメラ高く売れるドットコムは、法人の場合、登記簿謄本、担当者の身分証明書、名刺などが必要になる場合があるとしています。スタジオ閉鎖などで台数が多いときは出張買取を相談します。"},
];

const SUMMARY = [
  "ストロボだけ、ジンバルだけでも売れます。ストロボは Profoto B10 Plus の74,000円、ジンバルは DJI RS 5 Combo の47,000円が、今回の実績で最も高い金額でした。",
  "種類別の中央値は、業務用ビデオカメラ10件が100,000円（3,500〜258,000円）、ストロボ本体9件が17,000円（1,000〜74,000円）、ジンバル5件が10,000円（5,000〜47,000円）でした。",
  "カメラ高く売れるドットコムは単品の相場を「5,000円〜500,000円前後」としていますが、同社の撮影機材ページの実績9件はすべて業務用ビデオカメラです。高く売れるドットコムの撮影機材ページの12件にも、アクションカメラ2件・レンズ1件・コンパクトカメラ1件が含まれます。",
  "同じ型番でも差があります。Profoto A1 Air TTL-C の2件は26,000円と12,500円、DJI RS 3 Mini の2件は5,000円と7,500円でした。フォトナ HERO-24α は、ヘッドとジェネレーターのセットで8,000円です。",
  "カメラ高く売れるドットコムは、発光しない・電源が入らない・チャージが完了しないなどの故障があると、大幅な減額や買取不可となる場合があるとしています。",
];

const LINKS = [
  {"href": "/digital/video-camera/", "t": "ビデオカメラ買取", "d": "付属品欠品・故障品の扱いを社ごとに比較"},
  {"href": "/guide/sankyaku/", "t": "三脚の買取", "d": "ジッツオ・マンフロットの買取実績の集計"},
  {"href": "/guide/battery/", "t": "カメラのバッテリー買取", "d": "電池だけの買取実績17件の集計"},
  {"href": "/situation/tairyou/", "t": "カメラ・レンズを大量に売る場合の進め方", "d": "リスト化と出張・宅配の使い分け"},
  {"href": "/guide/hikinobashiki/", "t": "引き伸ばし機の買取", "d": "本体17件の買取実績の集計"},
  {"href": "/guide/hot-shoe/", "t": "ホットシューとは", "d": "4社の接点の仕様と古いストロボの注意点"},
];

const ACCEPT: string[][] = [
  ["naniwa", "カメラアクセサリー（ストロボなど）", "ジンバル・スタビライザー", "動かなくても買取や無料引取りができるものもある"],
  ["rakuuru", "ストロボ・フラッシュ・LEDライト", "スタビライザー", "ボタンが正常に動作しない場合などは大幅な減額"],
  ["camera-takakuureru", "撮影機材の買取ページあり（系列の高く売れるドットコムにストロボのページ）", "系列の高く売れるドットコムにスタビライザーのページ", "軽度の故障なら値段が付く可能性がある"],
  ["fujiya", "ストロボ・照明・ライティング用品", "記載を確認できず", "「故障している」ものは買取不可"],
  ["camera-kaitoriyasan", "ストロボ・モノブロック・ソフトボックス・ライトスタンド", "記載を確認できず", "「壊れていても査定OK」"],
  ["janpara", "フラッシュ・スピードライト", "記載を確認できず", "通常は正常に動作するもののみ"],
];

const FAQS = [
  {"q": "ジンバルの買取価格はいくらですか？", "a": "高く売れるドットコムの実績では、DJI RS 3 Mini が5,000円と7,500円、RS 3 PRO が25,000円、RS 5 Combo が47,000円でした（2026年12月4日確認）。買取対象にジンバルまたはスタビライザーを載せている掲載社は、カメラのナニワとラクウル（ソフマップ）です。"},
  {"q": "撮影機材の買取相場はいくらですか？", "a": "種類で大きく変わります。当サイトの集計では、業務用ビデオカメラ10件の中央値が100,000円、ストロボ本体9件が17,000円、ジンバル5件が10,000円でした（2026年12月4日確認）。"},
  {"q": "ストロボだけでも売れますか？", "a": "高く売れるドットコムの実績には、Profoto B10 Plus 74,000円、Godox AD300 Pro 24,000円、Canon 600EX-RT 1,000円などがあります（2026年12月4日確認）。"},
  {"q": "発光しないストロボは買い取ってもらえますか？", "a": "カメラ高く売れるドットコムは、発光しないなどの電気系統の故障がある場合、買取価格が大幅に下がる、または買取自体が難しくなるとしています（2026年12月4日確認）。"},
  {"q": "照明やスタンドなどの周辺機器も対象ですか？", "a": "カメラ買取アローズは、照明・ストロボ・三脚・ドライボックスなどのカメラ用品を買取対象に挙げています。高く売れるドットコムも、照明機材やレフ板などに対応するとしています（2026年12月4日確認）。"},
  {"q": "会社名義の撮影機材も売れますか？", "a": "カメラ高く売れるドットコムは、法人の場合に登記簿謄本や担当者の身分証明書、名刺などが必要になる場合があるとしています（2026年12月4日確認）。"},
];

export default function GuideSatsueiKizaiPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "撮影機材の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">STUDIO EQUIPMENT</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ストロボ・ジンバル・撮影機材の買取｜実績31件の集計と、受付する6社の条件
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          撮影機材は、ストロボ1灯から業務用ビデオカメラまで種類の幅が広く、「撮影機材の相場」を1つの数字で表すことはできません。当サイトは買取相場を独自に推定していません。株式会社マーケットエンタープライズが運営する2サイトの実績を、種類ごとに分けて集計しました。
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
          <h2 className="section-title mb-2">{"当サイトの集計：撮影機材の種類別の買取実績"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"3つの品目ページと2つの撮影機材ページの実績から、重複と、カメラ・レンズなどの6件、品目の違うもの（オーディオ・アーチェリー用品）を除きました。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>種類</th><th>件数</th><th>買取実績の範囲</th><th>中央値（当サイト集計）</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 除いた6件は、Insta360 X5 が2件、28-300mm レンズ、IXY 10S、Z 50 のストロボ付きセット、Osmo Pocket 2 です。1つの会社の実績で、期間は2026年3月14日〜11月26日です。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">ストロボ・ジンバルを買取対象に載せている6社</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            掲載社の公式サイトで、ストロボ・照明とジンバルの記載を調べました。ジンバルは「スタビライザー」の名前で載っていることがあります。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>掲載社</th><th>ストロボ・照明</th><th>ジンバル</th><th>故障品の扱い</th><th>キャンセル時の返送料</th><th>確認日</th></tr>
              </thead>
              <tbody>
                {ACCEPT.map((r) => {
                  const c = getCompany(r[0]);
                  return (
                    <tr key={r[0]}>
                      <th className="text-[13px]">
                        <Link href={`/kaitori/${c.slug}/`} className="underline underline-offset-4 hover:text-vermilion">{c.name}</Link>
                      </th>
                      {r.slice(1).map((v, i) => (
                        <td key={i} className="text-[13px]">{v}</td>
                      ))}
                      <td className="text-[13px]">{fmt(c.hiyou.hensou)}</td>
                      <td className="text-[13px]">{formatChecked(c.confirmed_date)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 「記載を確認できず」は、受け付けないという意味ではありません。各社の公式サイトの記載に基づきます。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"ストロボとその周辺の買取実績（12件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名の後の括弧内は、公式に書かれている状態の区分と、買取した地域（または拠点）です。"}
          </p>
          <PublishedPrices rows={DATA_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"ジンバル・照明・その他の買取実績（9件）"}</h2>
          <PublishedPrices rows={DATA_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"業務用ビデオカメラの買取実績（10件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"商品名に通電時間（使用時間）が書かれている実績があります。"}
          </p>
          <PublishedPrices rows={DATA_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラ高く売れるドットコムの照明・三脚の目安"}</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>製品</th><th>状態（美品）</th><th>状態（中古品）</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 2026年12月4日確認。フォトナの行は「2026年4月現在の最新参考価格」で、状態の表記は「美品/完動」「一般中古」です。Profoto B10 Plus の実績74,000円は中古品の目安の範囲内でした。"}</p>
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
