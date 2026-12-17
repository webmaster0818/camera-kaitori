import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import PublishedPrices, { PublishedPriceRow } from "@/components/PublishedPrices";
import { fmt, formatChecked, getCompany } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "天体望遠鏡・アイピースの買取｜実績26件を鏡筒・赤道儀・パーツ別に集計、部品だけの価格も【2026年12月】";
const DESC =
  "天体望遠鏡は、アイピースや赤道儀だけでも買取実績があります。買取実績26件（2026年7月27日〜11月19日）を、鏡筒・本体、赤道儀、パーツ、天体撮影用カメラに分けて集計しました（2026年12月3日確認）。メーカー別の目安との違い、カビ・動作不良・付属品の扱い、宅配で送るときの梱包も公式の記載で確認しています。";
const PATH = "/guide/tentai-bouenkyou/";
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
  {"name": "高く売れるドットコム 天体望遠鏡買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.takakuureru.com/camera/telescope/"},
  {"name": "高く売れるドットコム カメラ三脚買取ページ（赤道儀の実績）", "url": "https://www.takakuureru.com/camera/tripod/"},
  {"name": "カメラ高く売れるドットコム 天体望遠鏡買取ページ（運営：株式会社マーケットエンタープライズ）", "url": "https://www.camera-takakuureru.com/articles/tentai/"},
  {"name": "おいくら 双眼鏡・望遠鏡の買取ページ", "url": "https://oikura.jp/cg_camera/item12408/"},
];

const TABLE_0: string[][] = [
  ["鏡筒・望遠鏡本体（セットを含む）", "8件", "7,000〜300,000円", "70,500円"],
  ["赤道儀（三脚付き・セットを含む）", "4件", "38,000〜150,000円", "85,000円"],
  ["補正レンズ・アイピース・フォーカサー・ピラー脚などのパーツ", "8件", "2,000〜65,000円", "10,000円"],
  ["天体撮影用カメラ（冷却カメラ・D810A）", "6件", "100,000〜270,000円", "168,750円"],
];

const ROWS_1: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Vixen GP 赤道儀 AL90 アルミ三脚セット 天体望遠鏡（一般中古・広島県）", "kind": "買取実績", "value": "7,000円", "date": "2026年11月19日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "高橋製作所 μ-210 Mewlon D=210 f=2415 鏡筒（程度良好・香川県）", "kind": "買取実績", "value": "140,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "高橋製作所 FSQ-106ED 鏡筒 防結露フード、オプションセット（程度良好・香川県）", "kind": "買取実績", "value": "300,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ FS-60C フローライト 屈折式 鏡筒 オプションセット（程度良好・香川県）", "kind": "買取実績", "value": "30,000円", "date": "2026年11月14日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Askar FRA300 pro 天体望遠鏡 アストログラフ（一般中古・岐阜県）", "kind": "買取実績", "value": "60,000円", "date": "2026年10月11日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "UNISTELLAR eVscope v1.0 電子望遠鏡 バックパック付（程度良好・東京都）", "kind": "買取実績", "value": "81,000円", "date": "2026年9月15日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "高橋製作所 TOA-130NS 鏡筒 口径130mm 焦点距離1000mm（一般中古・北海道）", "kind": "買取実績", "value": "238,000円", "date": "2026年9月13日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ZWO Seestar S50 スマート天体望遠鏡（一般中古・北海道）", "kind": "買取実績", "value": "50,000円", "date": "2026年9月3日"},
];

const ROWS_2: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ EM-200 Temma 2M 赤道儀 三脚付（程度良好・香川県）", "kind": "買取実績", "value": "110,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Vixen AP-SM マウント STAR BOOK ONE CONTROLLER /P-TL130 三脚 赤道儀 セット（程度良好・香川県）", "kind": "買取実績", "value": "38,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Vixen SX2 赤道儀 極軸望遠鏡 コントローラー SX-GP 三脚付（程度良好・香川県）", "kind": "買取実績", "value": "60,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Vixen SXP2 赤道儀 三脚セット STAR BOOK TEN ケース付き（一般中古・東京都）", "kind": "買取実績", "value": "150,000円", "date": "2026年11月10日"},
];

const ROWS_3: PublishedPriceRow[] = [
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TAKAHASHI 645 Reducer QE 0.72X 標準セット（一般中古・東京都）", "kind": "買取実績", "value": "13,000円", "date": "2026年11月18日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ EXTENDER エクステンダー EXQ-1.6x（程度良好・香川県）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ レデューサー QE 0.72X FSQ-106ED用 元箱付（一般中古・香川県）", "kind": "買取実績", "value": "65,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "TELE VUE テレビュー 2x BARLOW（程度良好・香川県）", "kind": "買取実績", "value": "3,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ β-SGR 180FL 電動フォーカサー アダプターリング セット（程度良好・香川県）", "kind": "買取実績", "value": "35,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ FS-60C用 f/6.2 フラットナー 補正レンズ 元箱付（程度良好・香川県）", "kind": "買取実績", "value": "2,000円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "タカハシ LE-12.5 アイピース（程度良好・香川県）", "kind": "買取実績", "value": "2,500円", "date": "2026年11月14日"},
  {"company": "高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "高橋製作所 EM200 EM-200用 ピラー脚 赤道儀（一般中古・香川県）", "kind": "買取実績", "value": "10,000円", "date": "2026年11月14日"},
];

const ROWS_4: PublishedPriceRow[] = [
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "Nikon D810A デジタル一眼レフ 天体写真専用（一般中古・愛知県）", "kind": "買取実績", "value": "162,000円", "date": "2026年10月17日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KYOEI ZWO COOLED DEEP-SKY CAMERA 冷却 天体カメラ（美品・大阪府）", "kind": "買取実績", "value": "270,000円", "date": "2026年9月25日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ZWO ASI COOLED DEEP-SKY CAMERA 天文カメラ（未使用品・大阪府）", "kind": "買取実績", "value": "200,000円", "date": "2026年9月8日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "KYOEI ZWO ASI2600MC PRO 天体撮影用カメラ 冷却モデル 旧型（美品・北海道）", "kind": "買取実績", "value": "100,000円", "date": "2026年9月3日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ZWO ASI2600MM Pro 本体 冷却カメラ（程度良好・大阪府）", "kind": "買取実績", "value": "175,500円", "date": "2026年8月25日"},
  {"company": "カメラ高く売れるドットコム", "href": "/kaitori/camera-takakuureru/", "item": "ZWO ASI2600MC DUO 天体撮影用カメラ 冷却モデル（未使用品・大阪府）", "kind": "買取実績", "value": "150,000円", "date": "2026年7月27日"},
];

const ROWS_5: PublishedPriceRow[] = [
  {"company": "おいくら", "href": "/kaitori/oikura/", "item": "Vixen ビクセン 天体望遠鏡 A80Mf", "kind": "加盟店の買取実績", "value": "18,000円", "date": "日付の記載なし"},
  {"company": "おいくら", "href": "/kaitori/oikura/", "item": "天体望遠鏡 MEADE ETX 鏡筒", "kind": "加盟店の買取実績", "value": "10,600円", "date": "日付の記載なし"},
  {"company": "おいくら", "href": "/kaitori/oikura/", "item": "高橋製作所 タカハシ フローライト FC-7…（公式一覧で商品名が省略）", "kind": "加盟店の買取実績", "value": "18,900円", "date": "日付の記載なし"},
  {"company": "おいくら", "href": "/kaitori/oikura/", "item": "天体望遠鏡 PENTAX-75 ED HF", "kind": "加盟店の買取実績", "value": "30,000円", "date": "日付の記載なし"},
];

const TABLE_6: string[][] = [
  ["タカハシ FSQ-106ED 鏡筒", "287,000〜395,000円／143,000〜215,000円", "300,000円（程度良好・オプションセット・2026年11月14日）"],
  ["タカハシ Mewlon-210 鏡筒", "124,000〜171,000円／62,000〜93,000円", "μ-210 Mewlon 140,000円（程度良好・2026年11月14日）"],
  ["タカハシ EM-200 Temma2 赤道儀", "160,000〜220,000円／80,000〜120,000円", "EM-200 Temma 2M 三脚付 110,000円（程度良好・2026年11月14日）"],
  ["ビクセン SXP2 赤道儀", "194,000〜266,000円／97,000〜145,000円", "三脚セット 150,000円（一般中古・2026年11月10日）"],
  ["ビクセン ポルタII A80Mf", "19,000〜27,000円／9,000〜14,000円", "おいくら加盟店 A80Mf 18,000円（日付の記載なし。架台の種類は記載なし）"],
  ["ZWO Seestar S50", "34,000〜46,000円／17,000〜25,000円", "50,000円（一般中古・2026年9月3日）"],
];

const STEPS_7 = [
  {"t": "鏡筒・架台・三脚・パーツを分けて書き出す", "d": "上の実績では、鏡筒・赤道儀・パーツがそれぞれ別の金額で買い取られています。メーカー名、型番、口径（D）と焦点距離（F／f）、赤道儀の世代（Temma 2M など）を、品目ごとに書き写します。"},
  {"t": "対物レンズ・主鏡のカビとくもりを見る", "d": "高く売れるドットコムは、対物レンズ・主鏡のカビやくもり、鏡筒内部のホコリ、光軸のずれを確認するとしています。カビやくもりのあるものも相談できますが、状態によっては値段が付かない場合があると記載しています。"},
  {"t": "赤道儀とコントローラーの動作を確かめる", "d": "カメラ高く売れるドットコムは、赤道儀のモーターやコントローラーの動作、グリスの劣化による動きの渋さを確認するとしています。電源を入れ、両軸が動くかを確かめて申告します。"},
  {"t": "宅配か出張かを大きさで決める", "d": "高く売れるドットコムは、鏡筒・三脚・架台をそれぞれ緩衝材で包み、レンズや主鏡にキャップを付けて固定するよう案内しています。大型の機種や梱包が難しい場合は、出張買取を利用できるとしています。"},
];

const SUMMARY = [
  "アイピースだけの買取実績もあり、タカハシ LE-12.5 は2,500円でした。倍率を上げるバローレンズ（テレビュー 2x BARLOW）は3,000円で、どちらも高く売れるドットコムの2026年11月14日の実績です。",
  "買取実績26件のうち、鏡筒・本体8件の中央値は70,500円（7,000〜300,000円）、三脚付きなどの赤道儀4件は85,000円（38,000〜150,000円）でした。架台だけでも鏡筒と同じ水準の金額が付いた例があります。",
  "レデューサー・アイピース・ピラー脚などのパーツ8件は、中央値10,000円ですが、2,000〜65,000円と開きがあります。商品名に同じ「QE 0.72X」を含むレデューサーでも、645用は13,000円、FSQ-106ED用は65,000円でした。",
  "天体撮影用カメラ6件は中央値168,750円（100,000〜270,000円）で、4区分の中で最も高い水準でした。望遠鏡と一緒に手放す場合は、カメラを分けて型番を申告します。",
  "カメラ高く売れるドットコムの目安と同社の実績は一致しないことがあります。ZWO Seestar S50 は目安が美品34,000〜46,000円ですが、2026年9月3日の実績は一般中古で50,000円でした。",
];

const LINKS = [
  {"href": "/guide/sougankyou-souba/", "t": "双眼鏡の買取相場", "d": "買取実績12件の集計と上限価格12件"},
  {"href": "/guide/sankyaku/", "t": "三脚の買取", "d": "ジッツオ・マンフロットの買取実績の集計"},
  {"href": "/broken/lens-kabi/", "t": "カビ・くもりのあるレンズの売却", "d": "症状の見分け方と申告方法"},
  {"href": "/kaitori/oikura/", "t": "おいくらの仕組みと利用条件", "d": "一括査定の流れと運営会社"},
];

/** 上のパーツの実績8件のうち、部品の種類がわかるものを整理（ピラー脚を除く7件） */
const PARTS: string[][] = [
  ["アイピース（接眼レンズ）", "タカハシ LE-12.5：2,500円", "メーカー、シリーズ名、焦点距離、本数、差し込み部の径"],
  ["バローレンズ", "テレビュー 2x BARLOW：3,000円", "メーカー、倍率"],
  ["エクステンダー", "タカハシ EXQ-1.6x：10,000円", "型番、対応する鏡筒"],
  ["レデューサー", "タカハシ QE 0.72X（645用）：13,000円／FSQ-106ED用：65,000円", "型番、対応する鏡筒、元箱の有無"],
  ["フラットナー", "タカハシ FS-60C用：2,000円", "型番、対応する鏡筒"],
  ["電動フォーカサー", "タカハシ β-SGR 180FL（アダプター付き）：35,000円", "型番、動作の有無、アダプターの有無"],
];

const ACCEPT: string[][] = [
  ["camera-takakuureru", "買取対象品目に「天体望遠鏡」。専用の買取ページあり", "「壊れている商品でも買取できる可能性があります」（カメラ全般の案内）"],
  ["rakuuru", "買取アイテム検索に「双眼鏡・天体望遠鏡・光学機器」", "「レンズ内にカビ、バルサム切れが確認できるもの」は買取不可（カメラのページの案内）"],
];

const FAQS = [
  {"q": "天体望遠鏡の買取相場はいくらですか？", "a": "当サイトの集計では、鏡筒・望遠鏡本体8件の中央値は70,500円、範囲は7,000〜300,000円でした（2026年12月3日確認）。高級機の実績が多く含まれているため、入門機の金額はこれより低くなる可能性があります。高く売れるドットコムの参考相場では入門機は1,000〜5,000円です。"},
  {"q": "赤道儀や三脚だけでも売れますか？", "a": "高く売れるドットコムは、鏡筒のみ・架台のみの相談も受け付けるとし、赤道儀の買取実績として38,000〜150,000円の4件を載せています（2026年12月3日確認）。"},
  {"q": "アイピースだけでも値段は付きますか？", "a": "高く売れるドットコムの実績には、タカハシ LE-12.5 アイピース2,500円、テレビュー 2x BARLOW 3,000円が載っています（2026年12月3日確認）。いずれも2026年11月14日の香川県の実績です。"},
  {"q": "カビのある古い天体望遠鏡も買い取ってもらえますか？", "a": "高く売れるドットコムは、古い機種も買取可能とし、カビ・くもりや自動導入の不具合がある場合も相談できるとしています。状態によっては値段が付かない場合があります（2026年12月3日確認）。"},
  {"q": "カメラ買取店でも天体望遠鏡を扱っていますか？", "a": "カメラ高く売れるドットコムは天体望遠鏡の買取ページを設けています。ラクウル（ソフマップ）は買取アイテムの検索に「双眼鏡・天体望遠鏡・光学機器」の区分があります（ラクウルは2026年12月10日確認）。"},
];

export default function GuideTentaiBouenkyouPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "天体望遠鏡の買取", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">TELESCOPE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          天体望遠鏡・アイピースの買取｜買取実績26件で見る鏡筒・赤道儀・パーツ・天体カメラの金額の違い
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={MODIFIED}>{formatChecked(MODIFIED)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          当サイトは、天体望遠鏡の買取相場を独自に推定していません。本ページでは、株式会社マーケットエンタープライズが運営する高く売れるドットコムとカメラ高く売れるドットコムに載っている買取実績26件を4つに分けて集計し、おいくら加盟店の実績と、公開されている目安を並べてご説明します。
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
          <h2 className="section-title mb-2">{"当サイトの集計：買取実績26件の中央値（区分別）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"2サイトの天体望遠鏡のページの実績22件と、高く売れるドットコムの三脚のページに載っている赤道儀の実績4件を合わせ、商品名で4つに分けました。"}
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 件数が偶数のため、中央値は中央の2件の平均です。2026年11月14日の香川県の実績が13件あり、タカハシ・ビクセンに偏っています。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"鏡筒・望遠鏡本体の買取実績（8件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"括弧内は公式に書かれている状態の区分と買取した地域です。"}
          </p>
          <PublishedPrices rows={ROWS_1} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"赤道儀の買取実績（4件）"}</h2>
          <PublishedPrices rows={ROWS_2} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"パーツの買取実績（8件）"}</h2>
          <PublishedPrices rows={ROWS_3} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">アイピース・レデューサーなど、部品だけを売る場合</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            上の8件を部品の種類で分けると、アイピースとバローレンズは2,500〜3,000円、写真撮影用のレデューサーと電動フォーカサーは1万円を超えています。アイピースは1本ごとにメーカー名・焦点距離（LE-12.5 など）を書き出し、本数を伝えて見積もりを依頼します。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>部品の種類</th><th>買取実績</th><th>見積もりで伝えること</th></tr>
              </thead>
              <tbody>
                {PARTS.map((r) => (
                  <tr key={r[0]}>
                    <th className="text-[13px]">{r[0]}</th>
                    <td className="text-[13px]">{r[1]}</td>
                    <td className="text-[13px]">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 金額は高く売れるドットコムの買取実績（{CHECKED}確認）で、各1〜2件です。状態や時期で変わります。伝えることの列は当サイトの整理です。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">天体望遠鏡を買取対象に載せている掲載社</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            当サイトの掲載社のうち、公式サイトの買取品目に「天体望遠鏡」と書いている2社です。断った場合の返送料も比べておきます。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>掲載社</th><th>公式の記載</th><th>カビ・故障の扱い</th><th>キャンセル時の返送料</th><th>確認日</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">※ 表にない掲載社が天体望遠鏡を受け付けないという意味ではありません。各社の公式サイトの記載に基づきます。</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"天体撮影用カメラの買取実績（6件）"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"カメラ高く売れるドットコムの天体望遠鏡のページに載っている実績10件のうち6件は、望遠鏡ではなく撮影用のカメラでした。"}
          </p>
          <PublishedPrices rows={ROWS_4} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"おいくら加盟店の天体望遠鏡の買取実績"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"おいくらは、全国のリサイクルショップなどに一括で査定を依頼できるサービスです。双眼鏡・望遠鏡のページに載っていた天体望遠鏡の実績を書き写しました。"}
          </p>
          <PublishedPrices rows={ROWS_5} checkedLabel={CHECKED} />
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"公開されている目安と実績の比較"}</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            {"カメラ高く売れるドットコムは、製品ごとに美品・中古品の買取相場の目安を載せています。同じ名前または近い名前の機種の実績と並べました。"}
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <thead>
                <tr><th>機種</th><th>目安（美品／中古品）</th><th>確認できた実績</th></tr>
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
          <p className="mt-2 text-xs leading-loose text-steel-500">{"※ 目安は「以下は一般的な買取相場の目安です」とされ、時点の記載はありません。同じ会社の高く売れるドットコムは、入門機1,000〜5,000円、中級機5,000〜20,000円、上位機20,000〜60,000円、高級機80,000〜200,000円という2026年8月時点の参考相場を載せています。"}</p>
        </section>

        <section className="mt-14">
          <h2 className="section-title mb-2">{"査定に出す前に確認すること"}</h2>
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
