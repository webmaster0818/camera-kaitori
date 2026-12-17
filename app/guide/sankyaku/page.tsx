import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { fmt, formatChecked, getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "三脚・一脚・雲台の買取｜単体の価格と受付する8社、ジッツオ・マンフロットの実績【2026年12月】";
const DESC =
  "三脚だけでなく、一脚だけ・雲台だけでも買取実績があります。単体の価格8件と、受付する8社の条件を比べました。ジッツオ三脚12件・マンフロット三脚7件の買取実績の集計、壊れた三脚の扱いも掲載しています。";
const PATH = "/guide/sankyaku/";
const MODIFIED = "2026-12-17";
const PAGE_DATE = "2026-12-03";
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
  datePublished: PAGE_DATE,
  dateModified: MODIFIED,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [
  {"name": "高く売れるドットコム カメラ三脚買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/tripod/"},
  {"name": "高く売れるドットコム ジッツオ買取ページ", "url": "https://www.takakuureru.com/camera/tripod/gitzo/"},
  {"name": "高く売れるドットコム マンフロット買取ページ", "url": "https://www.takakuureru.com/camera/tripod/manfrotto/"},
  {"name": "カメラ高く売れるドットコム 三脚買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/472/"},
  {"name": "カメラのナニワ 三脚・一脚買取ページ", "url": "https://www.cameranonaniwa.co.jp/kaitori/tripod-monopod/"},
  {"name": "フジヤカメラ 三脚・一脚・雲台の高額買取商品一覧", "url": "https://www.fujiya-camera.co.jp/shop/e/ec-kksi/"},
  {"name": "カメラ買取アローズ トップページ（買取できないものの案内）", "url": "https://camera-arrows.com/"},
];

const TABLE_0: string[][] = [
  ["ジッツオ（型番が GT で始まるもの）", "7件", "5,000〜18,000円", "15,000円"],
  ["ジッツオ（型番が G と数字のもの）", "5件", "1,000〜5,000円", "3,000円"],
  ["マンフロット（ビデオ三脚を含む）", "7件", "2,000〜28,000円", "5,000円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツォ GT3543LS 三脚 カーボン（一般中古・埼玉県）", "kind": "買取実績", "value": "18,000円", "date": "2026年11月21日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ GT5531S カーボン 三脚 雲台（一般中古・茨城県）", "kind": "買取実績", "value": "17,000円", "date": "2026年11月17日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO CARBON 6X GT2531EX 三脚（一般中古・大阪府）", "kind": "買取実績", "value": "5,000円", "date": "2026年11月12日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO CARBON 6X GT3541L カーボン 三脚（一般中古・大阪府）", "kind": "買取実績", "value": "12,000円", "date": "2026年11月12日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ GT3532 GH3780QD カーボン 三脚 雲台（一般中古・山口県）", "kind": "買取実績", "value": "15,000円", "date": "2026年11月4日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO GT3532LS CARBON 6X カーボン 三脚（一般中古・徳島県）", "kind": "買取実績", "value": "13,000円", "date": "2026年9月7日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Gitzo GT2542T 三脚 トラベラー カーボン ポール雲台（一般中古・東京都）", "kind": "買取実績", "value": "18,000円", "date": "2026年7月21日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO G1370M G1509 雲台 三脚 セット 一本石突なし 訳あり（一般中古・東京都）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月11日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ 三脚 G1518MK2（一般中古・千葉県）", "kind": "買取実績", "value": "5,000円", "date": "2026年9月17日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO G1312 MK2 三脚 プロフェッショナル 雲台付（一般中古・福岡県）", "kind": "買取実績", "value": "4,000円", "date": "2026年9月10日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ G0011 ミニ三脚（一般中古・広島県）", "kind": "買取実績", "value": "1,000円", "date": "2026年8月9日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ G417 三脚 GITZO FRANCE 570 01B 雲台付き（一般中古・神奈川県）", "kind": "買取実績", "value": "3,000円", "date": "2026年7月31日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MVH502A 546GB 雲台 三脚 セット（一般中古・神奈川県）", "kind": "買取実績", "value": "10,000円", "date": "2026年10月1日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MT190CXPRO4 190 プロカーボンファイバー三脚（一般中古・東京都）", "kind": "買取実績", "value": "4,000円", "date": "2026年10月1日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MT190XPRO4 190 プロアルミニウム（一般中古・東京都）", "kind": "買取実績", "value": "3,000円", "date": "2026年10月1日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MKELES5CF-BH Element 三脚（美品・長野県）", "kind": "買取実績", "value": "5,000円", "date": "2026年9月25日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto MT057C3-G カーボン三脚 3段（一般中古・富山県）", "kind": "買取実績", "value": "12,000円", "date": "2026年9月8日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto ビデオ三脚 NITROTECH N8 MVHN8AH MVTTWINFA 雲台セット ケース付（一般中古・京都府）", "kind": "買取実績", "value": "28,000円", "date": "2026年9月5日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Manfrotto 190NAT3 438 三脚 水準器 ボールカメラレベラー セット（一般中古・愛知県）", "kind": "買取実績", "value": "2,000円", "date": "2026年8月31日"},
];

const ROWS_3: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Leofoto LS-323C 三脚（一般中古・宮城県）", "kind": "買取実績", "value": "8,000円", "date": "2026年11月10日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ GM4552L カーボン一脚 5段（一般中古・大阪府）", "kind": "買取実績", "value": "10,500円", "date": "2026年9月3日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO GM4562 一脚 4型 6段 カーボン製（一般中古・東京都）", "kind": "買取実績", "value": "8,000円", "date": "2026年8月29日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "GITZO ジッツオ GH2750QR オフセンターボール雲台2型QR（一般中古・広島県）", "kind": "買取実績", "value": "4,000円", "date": "2026年7月2日"},
];

const ROWS_4: PublishedPriceRow[] = [
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "GITZO マウンテニア三脚2型3段 GT2532", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "42,000円／41,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Leofoto G3", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "16,000円／13,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Velbon Professional Geo N640 脚のみ", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "15,000円／13,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Velbon Professional Geo N630 脚のみ", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "15,000円／13,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Manfrotto 546GB（スプレッダー付の価格）", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "9,000円／9,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "GITZO ラピッドセンターポール 5型 GS5512S", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "8,000円／6,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Libec HS-350MQC", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "100,000円／90,000円", "date": "日付の記載なし"},
  {"company": "フジヤカメラ", "href": "/kaitori/fujiya/", "item": "Libec QL40C", "kind": "高額買取商品の買取金額（新品同様／良品）", "value": "25,000円／23,000円", "date": "日付の記載なし"},
];

const ROWS_5: PublishedPriceRow[] = [
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ウインバリー WH-200 ヘツド", "kind": "参考買取価格（買取上限価格・税込）", "value": "22,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ジッツオ G1349 MK2 カーボン三脚", "kind": "参考買取価格（買取上限価格・税込）", "value": "15,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ジッツオ オフセンターポール雲台 QR GH3750QR", "kind": "参考買取価格（買取上限価格・税込）", "value": "9,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "スリック テレマスター800 ジンバル雲台", "kind": "参考買取価格（買取上限価格・税込）", "value": "8,100円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ビクセン ポラリエ WT", "kind": "参考買取価格（買取上限価格・税込）", "value": "8,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ベルボン ジオ カルマーニュ E433M+QHD-43D", "kind": "参考買取価格（買取上限価格・税込）", "value": "6,500円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ベルボン UT-63Q", "kind": "参考買取価格（買取上限価格・税込）", "value": "6,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "マンフロット 694CX カーボン一脚 4段", "kind": "参考買取価格（買取上限価格・税込）", "value": "5,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ベルボン ULTREK 45L", "kind": "参考買取価格（買取上限価格・税込）", "value": "5,000円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ジッツオ G220 脚ノミ", "kind": "参考買取価格（買取上限価格・税込）", "value": "3,300円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "ジッツオ G1276 ウンダイ", "kind": "参考買取価格（買取上限価格・税込）", "value": "2,500円", "date": "日付の記載なし（相場は日々変動と注記）"},
  {"company": "カメラのナニワ", "href": "/kaitori/naniwa/", "item": "マンフロット 701HDV", "kind": "参考買取価格（買取上限価格・税込）", "value": "2,100円", "date": "日付の記載なし（相場は日々変動と注記）"},
];

const TABLE_6: string[][] = [
  ["壊れた三脚", "傷や故障があっても状態により買取可", "ロックが動かない・パイプの曲がり・カーボンのひびでも買取できる場合がある", "立脚ができない三脚、欠品があるものは断る場合がある"],
  ["雲台だけ・一脚", "一脚・雲台も取扱商品に記載", "雲台単体も買取可能", "記載を確認できず"],
  ["付属品", "ショルダーストラップや、3/8\"-1/4\"のネジを反転させる工具などの欠品は減額の可能性", "元箱・ケース・石突・工具・説明書で査定額アップ", "記載を確認できず"],
  ["事前の査定額の確認", "問い合わせフォームで相談可", "無料査定あり", "無料査定あり"],
];

const STEPS_7 = [
  {"t": "型番を脚と雲台で分けて書き写す", "d": "脚と雲台は別の型番です。ジッツオは「GT」と「G」、マンフロットは「MT」「190」「057」などの表記まで書き写します。集計でも型番の違いで金額の水準が分かれました。"},
  {"t": "段数分の脚を伸ばし、ロックを確かめる", "d": "カメラのナニワは、長さを調整するとジャリジャリする、ロックの動きが固い、部品がさびるといった症状が、砂や水滴を残したまま収納したことで起きると説明しています。全段を伸ばして固定できるかを確かめ、結果を申告します。"},
  {"t": "砂と汚れを落とす", "d": "カメラのナニワは、土ぼこりをブラシで落とし、細かい部分はブロアーで吹き飛ばすよう案内しています。雲台はボールの側面も拭きます。"},
  {"t": "クイックシュー・石突・工具をそろえる", "d": "カメラに付けたままのクイックシュープレート、交換用の石突、六角レンチ、ケースを探します。高く売れるドットコムの実績には「一本石突なし」と書かれた訳ありの個体が2,000円で載っています。"},
  {"t": "カメラやレンズと一緒に依頼する", "d": "カメラ高く売れるドットコムは、本体・レンズ・ストロボなどとまとめて売ると買取価格が上乗せされやすいと説明しています。1点だけ送るより、まとめて見積もりを依頼すると比べやすくなります。"},
];

const SUMMARY = [
  "一脚だけ、雲台だけでも売れます。高く売れるドットコムの実績では、ジッツオの一脚が8,000円と10,500円、雲台 GH2750QR が4,000円でした。掲載社では、フジヤカメラ・カメラのナニワ・ラクウル（ソフマップ）が、三脚・一脚・雲台の3つとも買取対象に載せています。",
  "ジッツオの三脚12件のうち、型番が「GT」で始まる7件の中央値は15,000円（5,000〜18,000円）、「G」に数字が続く型番の5件は3,000円（1,000〜5,000円）でした。型番の表記が金額の見当を付ける手がかりになります。",
  "マンフロットの三脚7件の中央値は5,000円（2,000〜28,000円）です。最も高いのはビデオ三脚 NITROTECH N8 の雲台セットで28,000円、190シリーズの3件は2,000〜4,000円でした。",
  "公開されている目安とは差があります。カメラ高く売れるドットコムはジッツオのカーボン三脚の目安を中古品24,000〜36,000円としていますが、上の集計で型番が GT で始まる7件はすべて18,000円以下でした。",
  "高く売れるドットコムの「カメラ三脚の買取実績」12件のうち6件は、赤道儀やアクションカメラなど三脚以外の品が主の実績でした。金額だけを見ずに、商品名を確認する必要があります。",
];

const LINKS = [
  {"href": "/guide/tentai-bouenkyou/", "t": "天体望遠鏡の買取", "d": "買取実績26件の集計と赤道儀の実績"},
  {"href": "/guide/lens-souba/", "t": "カメラレンズの買取相場", "d": "3社の公開価格を同じレンズで比較"},
  {"href": "/situation/tairyou/", "t": "カメラ・レンズを大量に売る場合の進め方", "d": "リスト化と出張・宅配の使い分け"},
  {"href": "/guide/satsuei-kizai/", "t": "撮影機材の買取", "d": "ストロボ・ジンバル・業務用ビデオの実績31件の集計"},
  {"href": "/guide/boushitsuko/", "t": "防湿庫の買取", "d": "買取実績17件の集計と運び出しの条件"},
  {"href": "/guide/camera-bag/", "t": "カメラバッグの買取", "d": "バッグ単体の買取実績12件の集計"},
  {"href": "/situation/boushitsuko-seiri/", "t": "防湿庫・カメラバッグの整理", "d": "収納ごと出てきた機材の区分方法"},
];

const SINGLE: string[][] = [
  ["一脚", "ジッツオ GM4552L カーボン 5段", "10,500円", "高く売れるドットコムの買取実績（2026年9月3日）"],
  ["一脚", "ジッツオ GM4562 カーボン 6段", "8,000円", "高く売れるドットコムの買取実績（2026年8月29日）"],
  ["一脚", "マンフロット 694CX カーボン 4段", "5,000円", "カメラのナニワの上限価格"],
  ["雲台", "ウインバリー WH-200", "22,000円", "カメラのナニワの上限価格"],
  ["雲台", "ジッツオ GH3750QR", "9,000円", "カメラのナニワの上限価格"],
  ["雲台", "スリック テレマスター800", "8,100円", "カメラのナニワの上限価格"],
  ["雲台", "ジッツオ GH2750QR", "4,000円", "高く売れるドットコムの買取実績（2026年7月2日）"],
  ["雲台", "ジッツオ G1276", "2,500円", "カメラのナニワの上限価格"],
];

const ACCEPT: string[][] = [
  ["fujiya", "記載あり", "記載あり", "記載あり"],
  ["naniwa", "記載あり", "記載あり", "記載あり（三脚・一脚のページ）"],
  ["rakuuru", "記載あり", "記載あり", "記載あり"],
  ["camera-kaitoriyasan", "記載あり", "記載あり", "記載を確認できず"],
  ["camera-takakuureru", "記載あり", "記載を確認できず", "雲台単体も買取可能"],
  ["arrows", "記載あり（立脚できないもの、欠品があるものは断る場合あり）", "記載を確認できず", "記載を確認できず"],
  ["janpara", "記載あり", "記載を確認できず", "記載を確認できず"],
  ["uriel", "周辺機材の例として記載", "記載を確認できず", "記載を確認できず"],
];

const FAQS = [
  {"q": "三脚の買取相場はいくらですか？", "a": "当サイトの集計では、ジッツオの GT で始まる型番7件の中央値が15,000円、G と数字の型番5件が3,000円、マンフロット7件が5,000円でした（2026年12月3日確認）。カメラ高く売れるドットコムは、カーボン三脚10,000〜67,000円程度、アルミ三脚4,000〜11,000円程度を目安としています。"},
  {"q": "古い三脚や傷のある三脚でも売れますか？", "a": "カメラのナニワは使用感のある三脚や、状態により脚・ロック部分に傷や故障があるものも買取可能としています。カメラ買取アローズは、立脚ができない三脚や欠品のあるものは断る場合があるとしています（2026年12月3日確認）。"},
  {"q": "雲台だけでも売れますか？", "a": "カメラ高く売れるドットコムは雲台単体も買取可能とし、高く売れるドットコムの実績にはジッツオ GH2750QR の4,000円が載っています。カメラのナニワの上限価格にはウインバリー WH-200 の22,000円などがあります（2026年12月3日確認）。"},
  {"q": "一脚の買取価格はいくらですか？", "a": "高く売れるドットコムの実績では、ジッツオ GM4552L が10,500円、GM4562 が8,000円でした。カメラのナニワの上限価格では、マンフロット 694CX が5,000円です（2026年12月3日確認）。"},
  {"q": "ビデオ用の三脚も買い取ってもらえますか？", "a": "フジヤカメラの高額買取商品には Libec のビデオ三脚が11件あり、HS-350MQC は新品同様100,000円、良品90,000円です。高く売れるドットコムの実績にはマンフロット NITROTECH N8 の雲台セット28,000円が載っています（2026年12月3日確認）。"},
];

export default function GuideSankyakuPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "三脚の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TRIPOD</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          三脚・一脚・雲台の買取｜単体で売れる店と、ジッツオ・マンフロットの買取実績
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、三脚の買取相場を独自に推定していません。本ページでは、高く売れるドットコム（掲載社のカメラ高く売れるドットコムと同じ株式会社マーケットエンタープライズが運営）の三脚・ジッツオ・マンフロットの3ページに載っている買取実績を集計し、フジヤカメラとカメラのナニワの公開価格と並べてご説明します。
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
          <h2 className="section-title mb-2">一脚だけ・雲台だけの買取価格</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            下の各表から、一脚と雲台を単体で売った実績と、単体の上限価格を抜き出しました。実績は実際の1点の金額、上限価格は状態のよい品を前提とした金額です。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>種類</th><th>商品名</th><th>金額</th><th>値の種類</th></tr>
              </thead>
              <tbody>
                {SINGLE.map((r) => (
                  <tr key={r[1]}>
                    <th className="text-[13px]">{r[0]}</th>
                    {r.slice(1).map((v, i) => (
                      <td key={i} className="text-[13px]">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">※ {CHECKED}に各社の公式サイトで確認した金額です。状態や時期で変わります。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">三脚・一脚・雲台を買取対象に載せている8社</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            掲載社の公式サイトの買取品目で、三脚・一脚・雲台のどこまで書かれているかを比べました。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>掲載社</th><th>三脚</th><th>一脚</th><th>雲台</th><th>キャンセル時の返送料</th><th>確認日</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 「記載を確認できず」は、受け付けないという意味ではありません。一脚や雲台だけを送る場合は、先に型番を伝えて確認してください。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"当サイトの集計：三脚の買取実績19件の中央値"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"高く売れるドットコムの3ページに載っている実績から、カメラ用の三脚（脚と雲台のセットを含む）を取り出し、重複を除いて集計しました。一脚・雲台だけ・バッグは除いています。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 1社の直近の実績で、件数が少なく、ほとんどが「一般中古」の区分です。雲台の有無は分けていません。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"ジッツオの三脚の買取実績（12件）"}</h2>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"マンフロットの三脚の買取実績（7件）"}</h2>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"レオフォト・一脚・雲台の買取実績（4件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"三脚以外でも、一脚や雲台だけの実績が載っています。"}
          </p>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"フジヤカメラの高額買取商品（三脚・一脚・雲台）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"フジヤカメラの「三脚・一脚・雲台 高額買取商品」には17件が載っており、そのうち11件は Libec のビデオ三脚でした。Libec 以外の6件と、Libec のうち2件を書き写しました。下取りの場合は10%上がると記載されています。"}
          </p>
          <PublishedPrices rows={ROWS_4} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"カメラのナニワの参考買取価格（12件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"カメラのナニワは、これらの価格を買取上限価格（税込）とし、買取価格を保証するものではないと注記しています。"}
          </p>
          <PublishedPrices rows={ROWS_5} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"受付条件の違い"}</h2>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>項目</th><th>カメラのナニワ</th><th>カメラ高く売れるドットコム</th><th>カメラ買取アローズ</th></tr>
              </thead>
              <tbody>
                {TABLE_6.map((r) => (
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ いずれも2026年12月3日確認。フジヤカメラは 546GB について「スプレッダー付の価格」と注意事項を載せています。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"売る前に確認すること"}</h2>
          <div className="mt-3 space-y-5">
            {STEPS_7.map((s, i) => (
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
