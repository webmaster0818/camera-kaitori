import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, OPERATOR, PUBLISHED_DATE } from "@/lib/site";

const TITLE = "カメラ・レンズを売る前の準備｜付属品・データ削除・状態申告の方法";
const DESC =
  "カメラ・レンズを売る前の準備を一般知識として整理しています。付属品の揃え方、メモリーカードの取り外しと初期化、Wi-Fiやクラウド連携の解除、適度なクリーニング、状態の申告方法、シャッター回数の確認、梱包とバッテリー輸送の注意点を解説します。";
const PATH = "/guide/uru-mae/";
const PAGE_DATE = "2026-12-29";
const CHECKED = "2026年12月29日";

const SRC = [
  { name: "高く売れるドットコム デジカメ買取ページ（査定時に確認する箇所・付属品・データ消去）", url: "https://www.takakuureru.com/camera/digital-camera/" },
  { name: "高く売れるドットコム レンズ買取ページ（内部の確認箇所・付属品・清掃）", url: "https://www.takakuureru.com/camera/lens/" },
  { name: "高く売れるドットコム 撮影機材買取ページ（故障品・後から見つかった付属品）", url: "https://www.takakuureru.com/camera/camera-kizai/" },
  { name: "消費者庁 特定商取引法ガイド「訪問購入」", url: "https://www.no-trouble.caa.go.jp/what/doortodoorpurchases/" },
];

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
  datePublished: PUBLISHED_DATE,
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

export default function UruMaeGuidePage() {
  const conclusions = [
    "売る前の準備は「付属品を揃える」「データと個人情報を消す」「状態を正確に申告する」「安全に梱包する」の4つに集約されます。特別な道具は要りません。",
    "デジタルカメラは、メモリーカードを抜くだけでは不十分です。本体内メモリの初期化、Wi-Fi・Bluetooth・クラウド連携の解除、所有者名や著作権情報の設定削除まで済ませてから手放してください。",
    "クリーニングは必要最小限にとどめるのが原則です。外装のほこりを落とす程度にとどめ、分解や内部の清掃はしないでください。高く売れるドットコムも、無理な分解や内部の清掃はレンズを傷めるおそれがあるとしています。",
    "カビ・くもり・傷・動作不良は、ありのままに申告します。申告と実機の状態を合わせておくと、査定後の食い違いを防ぎやすくなります。",
  ];

  const accessories = [
    {
      label: "バッテリー・充電器",
      value:
        "高く売れるドットコムは、揃えておきたい付属品にバッテリーと充電器を挙げ、バッテリーの膨張・劣化の有無も査定で確認するとしています。バッテリーは本体に入れた状態か、別に梱包するかを業者の案内に従って決めます。膨らんでいるバッテリーや、極端に劣化しているバッテリーは、輸送や査定で受け付けられない場合があるため、状態を申告してください。社外品のバッテリーは純正と区別して伝えます。",
    },
    {
      label: "ストラップ・アイカップ・ボディキャップ",
      value:
        "純正のストラップ、ファインダーのアイカップ、ボディキャップなどの小物も、揃っていれば一緒に出します。高く売れるドットコムは、揃えておきたい付属品にストラップも挙げています。ボディキャップは輸送中にマウント部やセンサーを守る役割もあるため、必ず装着して送ってください。",
    },
    {
      label: "元箱・取扱説明書・保証書",
      value:
        "高く売れるドットコムは、元箱・取扱説明書・保証書が揃っていると査定額の評価につながるとしています。保証書は期限が切れていても捨てずに一緒に出してください。元箱は傷んでいても構いませんが、そのまま送らず、外箱に入れて保護してください。",
    },
    {
      label: "レンズキャップ・リアキャップ・フード・フィルター",
      value:
        "レンズは前キャップと後ろキャップを装着した状態で出すのが基本です。高く売れるドットコムは、レンズキャップ・フード・フィルター・ケースが揃っていると買取価格が高くなりやすいとしています。保護フィルターに傷やカビがある場合は、レンズ本体の傷と取り違えられないよう、その旨を申告してください。",
    },
    {
      label: "ケーブル・ソフトウェア・その他",
      value:
        "USBケーブル、AVケーブル、付属のソフトウェアディスク、ショルダーケースなど、購入時に同梱されていたものは一通り揃えておきます。高く売れるドットコムは、付属品がなくても買取は可能で、後から見つかった付属品も追加で査定の対象になるとしています。付属品の扱いは業者によって異なります。",
    },
  ];

  const dataSteps = [
    {
      t: "メモリーカードを抜く",
      d: "SDカード・CFカード・CFexpressカードなどの記録メディアは、必ず本体から取り出します。カードには撮影した写真や動画がそのまま残っているため、入れたまま手放すと個人情報の流出につながります。カードスロットが複数ある機種は、すべてのスロットを確認してください。カードは業者に渡す必要はなく、手元に残すのが基本です。",
    },
    {
      t: "本体内メモリを初期化する",
      d: "本体に内蔵メモリを持つ機種は、メニューから内蔵メモリのフォーマット（初期化）を行います。カードを抜いた状態でフォーマットを実行すると、内蔵メモリが対象になる機種が一般的です。高く売れるドットコムは、通常の削除では内部にデータが残る場合があるとして、SDカードは完全フォーマットでの消去をすすめています。",
    },
    {
      t: "Wi-Fi・Bluetooth・クラウド連携を解除する",
      d: "スマートフォンとの接続設定、Wi-Fiのパスワード、メーカーのクラウドサービスや画像転送サービスとの連携は、本体側で解除します。あわせてスマートフォン側のアプリからも、そのカメラの登録を削除しておきます。連携が残ったままだと、次の持ち主が操作したときに元の所有者のアカウントに影響が及ぶおそれがあります。",
    },
    {
      t: "所有者名・著作権情報の設定を削除する",
      d: "多くのデジタルカメラには、撮影した画像に自動で記録される「作成者名」「著作権者名」の設定項目があります。ここに氏名を登録している場合は、空欄に戻しておきます。設定の場所は機種によって異なり、セットアップメニューの中にある機種もあります。取扱説明書やメーカーのサポートページで「著作権情報」「作成者名」といった項目を確認してください。",
    },
    {
      t: "設定をすべて初期化する",
      d: "最後に、メニューの「設定リセット」「全設定初期化」に相当する機能で、カメラを工場出荷状態に戻します。これにより、Wi-Fi設定や著作権情報などをまとめて消去できる機種が一般的ですが、機種によっては個別に消す必要がある項目もあります。初期化後に、Wi-Fi設定と著作権情報の欄が空になっていることを念のため確認してください。",
    },
  ];

  const cleaningRows = [
    {
      label: "外装（ボディ・レンズ鏡筒）",
      value:
        "柔らかい布でほこりや指紋を拭き取る程度にとどめます。溝やダイヤルの隙間はブロアーで吹き飛ばすか、柔らかいブラシで軽く払います。アルコールや洗剤は塗装や貼り革を傷めることがあるため、使用しないことをおすすめします。貼り革が浮いている場合も、ご自身で接着し直さずそのままにしておきます。",
    },
    {
      label: "レンズ面",
      value:
        "ほこりはブロアーで飛ばします。高く売れるドットコムは、査定前に表面のほこりや指紋をクリーニングクロスで拭き取っておくと、状態を評価しやすくなるとしています。乾いたティッシュや服では拭かないでください。落ちない汚れは、こすらずに申告します。カビやくもりはご自身で取り除こうとせず、そのまま申告します。",
    },
    {
      label: "センサー・ミラー・ファインダー内部",
      value:
        "デジタルカメラのセンサーや、一眼レフのミラー・ファインダー内部は、ご自身で清掃しないでください。センサーの汚れとドット抜けは、高く売れるドットコムが査定で確認する箇所に挙げています。センサーのゴミが気になる場合は、そのまま「センサーにゴミあり」と申告すれば十分です。",
    },
    {
      label: "分解を伴う清掃",
      value:
        "レンズの分解清掃、カメラ内部の清掃、モルトの張り替えなどは、専門知識のない状態で行うと、部品を傷めるおそれがあります。売る前提であれば、分解せずに現状のまま出してください。",
    },
  ];

  const disclosure = [
    {
      t: "カビ・くもり・バルサム切れ",
      d: "レンズ内部の状態は、暗い場所でライトを当てて確認できる範囲で申告します。「後玉に小さなカビあり」「全体にうっすらくもり」のように、場所と程度を具体的に書くと、業者側が実機確認と照合しやすくなります。見つけられなかった場合は「目視では確認できず」と書けば問題ありません。",
    },
    {
      t: "外観の傷・凹み・塗装剥がれ",
      d: "目立つ傷や凹みは、場所を挙げて申告します。写真を添付できる申込フォームであれば、傷の部分を撮って送ると認識のズレが減ります。使用に伴う細かなスレまで細かく書く必要はありませんが、落下歴がある場合はその旨を伝えておくと確実です。",
    },
    {
      t: "動作不良・動作未確認",
      d: "シャッターが切れない、絞りが動かない、ズームが固い、液晶が映らない、電源が入らない、といった症状は、わかる範囲で具体的に申告します。確認できていない項目は「未確認」と書けば十分です。高く売れるドットコムは、故障したデジカメもジャンク品として受け付け、値段がつかない場合もあるとしています。",
    },
    {
      t: "修理歴・改造歴・社外部品",
      d: "メーカーや修理店での修理歴、部品交換、社外品のパーツへの交換、改造などがある場合は申告します。修理の時期と内容がわかる伝票や明細があれば、一緒に出してください。",
    },
  ];

  const shutterRows = [
    {
      label: "確認方法はメーカー・機種で異なる",
      value:
        "シャッター回数（レリーズ回数）の確認方法は統一されておらず、メーカーや機種によって異なります。本体のメニューで表示できる機種、撮影した画像ファイルの情報（Exif）に記録されていて専用ソフトやウェブサービスで読み取れる機種、メーカーのサービス窓口でしか確認できない機種などがあります。取扱説明書やメーカーのサポートページで「レリーズ回数」「シャッターカウント」といった項目を探すのが最初の手順です。",
    },
    {
      label: "画像ファイルから読み取る場合",
      value:
        "一部のメーカーの機種では、撮影したJPEGやRAWファイルの情報にシャッター回数が記録されており、パソコン用のソフトやウェブ上のサービスで読み取れるものがあります。ただし、機種によっては記録されない、または読み取れる値が実際と異なることがあるため、参考値として扱うのが適切です。",
    },
    {
      label: "確認できない場合は「不明」と申告する",
      value:
        "ご自身で確認できない場合は、無理に調べずに「不明」と申告して構いません。高く売れるドットコムは、シャッターの動作とシャッター回数を査定で確認するとしています。推測の数字は書かないでください。",
    },
    {
      label: "フィルムカメラには当てはまらない",
      value:
        "フィルムカメラには、電子的にシャッター回数を記録する仕組みは基本的にありません。フィルムカメラの場合は、シャッターが各速度で切れるか、幕の状態はどうか、といった動作の確認が代わりの指標になります。",
    },
  ];

  const packingRows = [
    {
      label: "本体とレンズは分ける",
      value:
        "業者の指定がなければ、レンズを本体から外し、それぞれにキャップを付けて個別に緩衝材で包みます。レンズを装着したまま送ると、輸送中の衝撃でマウント部に負荷がかかるおそれがあります。ただし、業者によっては「付けたまま送ってよい」「梱包キットの指示に従う」としている場合もあるため、業者の案内が優先です。",
    },
    {
      label: "緩衝材で包み、箱の中で動かないようにする",
      value:
        "本体・レンズ・付属品をそれぞれ気泡緩衝材（プチプチ）や柔らかい布で包み、箱の中で動かないように隙間を丸めた紙や緩衝材で埋めます。本体とレンズが箱の中で直接ぶつからないようにするのがポイントです。ひと回り大きい箱を使い、上下左右に緩衝材の層ができるようにします。",
    },
    {
      label: "元箱がある場合",
      value:
        "元箱に本体を収めたうえで、さらに外箱に入れて送ります。元箱をそのまま配送用の箱として使うと、伝票の貼り付けや輸送中の傷みで元箱の価値が下がるおそれがあります。元箱の中の発泡スチロールや仕切りは、あればそのまま使うと保護に役立ちます。",
    },
    {
      label: "バッテリーの輸送",
      value:
        "リチウムイオンバッテリーは、運送会社によって輸送の条件が定められていることがあります。本体に装着して送る場合も、電源は必ず切ります。予備バッテリーを単体で同梱してよいかどうかは運送会社と業者の案内に従ってください。膨張・損傷したバッテリーは受け付けられない場合があります。",
    },
    {
      label: "同梱物のチェック",
      value:
        "申込時に申告した品目と、実際に箱に入れたものが一致しているかを確認します。本人確認書類の写しを同梱する方式の場合は、指定の場所に入れます。送る前に、箱の中身を写真に撮っておくと、万一の紛失や食い違いのときに役立ちます。追跡番号は控えておいてください。",
    },
  ];

  const visitPrep = [
    {
      t: "売りたいものを一か所にまとめておく",
      d: "出張買取は、査定担当者が自宅で実機を確認します。カメラ本体・レンズ・付属品・元箱を一か所にまとめておくと、査定が短時間で済みます。押し入れの奥にあるものを当日に探し始めると、時間がかかるうえに見落としも増えます。査定の対象になるかわからない品も、一緒に出しておけば査定担当者が判断します。",
    },
    {
      t: "型番リストを作っておく",
      d: "台数が多い場合は、メーカー名・機種名・レンズ名・付属品の有無を簡単にリストにしておくと、査定担当者とのやり取りが円滑に進みます。事前に業者へリストを送ることで、当日の査定の準備が進められる場合もあります。",
    },
    {
      t: "保証書・購入記録・本人確認書類を用意する",
      d: "保証書や購入時の記録があれば、手元に用意しておきます。出張買取では、古物営業法にもとづいて本人確認が行われるのが一般的なため、運転免許証などの本人確認書類も必要です。使える書類の種類は業者によって異なるため、予約時に確認してください。",
    },
    {
      t: "クーリングオフの説明を確認する",
      d: "業者が自宅を訪れて買い取る出張買取は、特定商取引法の「訪問購入」にあたります。法律で決められた書面を受け取った日から数えて8日以内なら、書面か電子メールなどでクーリングオフができ、その期間は品物の引き渡しを拒むこともできます。自宅での契約を自分から求めた場合など、適用されないこともあります。書面は保管してください。",
    },
  ];

  const checklist = [
    { label: "付属品", value: "バッテリー・充電器・ストラップ・キャップ・フード・フィルター・元箱・取扱説明書・保証書を、あるだけ集めた" },
    { label: "メモリーカード", value: "すべてのスロットからカードを抜き、手元に残した" },
    { label: "本体内メモリ", value: "内蔵メモリをフォーマットした（該当機種のみ）" },
    { label: "通信・連携", value: "Wi-Fi・Bluetooth・クラウド連携を解除し、スマートフォンのアプリからもカメラの登録を削除した" },
    { label: "個人情報の設定", value: "作成者名・著作権情報の設定を空欄に戻し、全設定を初期化した" },
    { label: "クリーニング", value: "外装とレンズ表面のほこりを落とした。センサー・内部には触れていない" },
    { label: "状態の確認", value: "レンズのカビ・くもり、外観の傷、動作の可否をライトを当てて確認し、メモした" },
    { label: "状態の申告", value: "確認した内容と、修理歴・改造歴を申込フォームにありのままに記入した" },
    { label: "シャッター回数", value: "確認できる機種は確認した。確認できない場合は「不明」と申告した" },
    { label: "梱包（宅配）", value: "レンズを外してキャップを付け、個別に緩衝材で包み、箱の隙間を埋めた。バッテリーは業者の案内に従った" },
    { label: "同梱物（宅配）", value: "申告した品目と箱の中身が一致している。本人確認書類の写しを指定どおり入れた。中身を写真に撮った" },
    { label: "準備（出張）", value: "売りたいものを一か所にまとめ、型番リストと本人確認書類を用意した" },
    { label: "業者の条件", value: "査定料・送料・返送料・キャンセル条件・入金までの流れを申込前に確認した" },
  ];

  const faqs = [
    {
      q: "付属品が一部足りません。それでも売れますか？",
      a: "高く売れるドットコムは、付属品がなくても買取は可能としています。一方で、揃っているほど買取価格は上がりやすいとも説明しています（2026年12月29日確認）。手元にあるものは一緒に出してください。足りないものは申込時に「充電器なし」のように申告してください。",
    },
    {
      q: "メモリーカードを抜けば、データ削除はそれで十分ですか？",
      a: "カードを抜くだけでは不十分な場合があります。本体に内蔵メモリがある機種はそのフォーマットが必要ですし、Wi-Fi設定・クラウド連携・作成者名や著作権情報の設定はカードとは別に本体に残っています。最後に全設定の初期化を行い、設定項目が空になっていることを確認してから手放すのが基本です。",
    },
    {
      q: "レンズのカビは清掃してから出した方が有利ですか？",
      a: "分解しての清掃はしないでください。高く売れるドットコムは、無理な分解や内部の清掃はレンズを傷めるおそれがあるとしています。表面の軽いカビは可能な範囲で清掃しておくと評価しやすいとも説明しています（2026年12月29日確認）。内部のカビは、場所と程度をそのまま申告してください。",
    },
    {
      q: "シャッター回数がわかりません。申告しないと不利になりますか？",
      a: "シャッター回数の確認方法はメーカーや機種によって異なり、利用者自身では確認できない機種もあります。わからない場合は「不明」と申告して構いません。高く売れるドットコムは、シャッター回数を査定で確認する箇所に挙げています（2026年12月29日確認）。推測の数字は書かないでください。",
    },
    {
      q: "宅配で送るとき、レンズは本体に付けたままでよいですか？",
      a: "業者の案内や梱包キットの指示があれば、それを優先してください。指定がなければ、レンズを本体から外し、それぞれにキャップを付けて個別に緩衝材で包みます。",
    },
  ];

  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "売る前の準備", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">PRE-SALE PREPARATION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラ・レンズを売る前の準備｜付属品・データ削除・状態申告の方法
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラやレンズを売るとき、先に確認しておきたい点は、付属品が揃っているか、デジタルカメラの中に個人情報が残っていないか、状態を正確に申告できているか、輸送中に壊れない梱包になっているかの4点です。本ページでは、付属品の揃え方、データと個人情報の削除、適度なクリーニング、状態申告の方法、シャッター回数の確認方法の一般論、宅配で送るときの梱包、出張買取を頼むときの準備を整理し、最後にチェックリストにまとめます。査定で見る箇所と付属品の扱いは、高く売れるドットコムの公式ページの記載（{CHECKED}確認）を例に示します。
        </p>

        {/* 結論先出し */}
        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">売却前に済ませる4つの準備</h2>
          <ul className="mt-4 space-y-3">
            {conclusions.map((c) => (
              <li key={c} className="flex gap-2 text-sm leading-loose text-steel-800">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 shrink-0 bg-vermilion" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* 付属品 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">付属品を揃える</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            高く売れるドットコムは、付属品が揃っているほど買取価格は上がりやすく、付属品がなくても買取は可能としています。以下の付属品が手元にあるかを確認してください。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {accessories.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 付属品の扱いは業者によって異なります。付属品が評価に与える考え方は<Link href="/guide/kachi-mikata/" className="text-vermilion underline underline-offset-4">価値の見分け方</Link>でも解説しています。
          </p>
        </section>

        {/* データ削除 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">デジタルカメラのデータ・個人情報を消す</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            デジタルカメラには、写真や動画だけでなく、Wi-Fiのパスワード、スマートフォンとの接続情報、クラウドサービスの認証情報、作成者名や著作権者名といった個人情報が記録されています。メモリーカードを抜けば十分と考えられがちですが、本体側にも消すべき情報があります。以下の手順で順に確認してください。設定の名称や場所は機種によって異なるため、取扱説明書やメーカーのサポートページもあわせて参照してください。
          </p>
          <div className="space-y-5">
            {dataSteps.map((s, i) => (
              <div key={s.t} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex items-baseline gap-3 font-display text-base text-steel-900">
                  <span className="font-display text-sm tracking-widest2 text-vermilion">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.t}
                </h3>
                <p className="mt-3 text-[13px] leading-loose text-steel-700">{s.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ フィルムカメラには電子的なデータは基本的に残りませんが、フィルムが装填されたままになっていないか、裏蓋を開けて確認してください。デジタル機の対応業者は<Link href="/digital/" className="text-vermilion underline underline-offset-4">デジタル一眼・ミラーレスの買取</Link>で整理しています。
          </p>
        </section>

        {/* クリーニング */}
        <section className="mt-14">
          <h2 className="section-title mb-2">クリーニングは必要最小限にとどめる</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            きれいな状態で出したいと考えるのは自然ですが、カメラ・レンズの清掃は必要最小限にとどめるのが原則です。高く売れるドットコムは、買取前に外観を軽く清掃しておくと状態が伝わりやすくなるとする一方、無理な分解や内部の清掃はレンズを傷めるおそれがあるとしています。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {cleaningRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 状態申告 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">状態申告の方法</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            高く売れるドットコムは、デジタルカメラではレンズ内のカビ・くもり、センサーの汚れ、シャッターの動作と回数、ラバー部分のべたつき、バッテリーの膨張を、レンズでは絞り羽根の油染みやチリの混入も確認するとしています。同じ箇所を先に見て、不利になりそうなことも具体的に申告してください。
          </p>
          <div className="space-y-4">
            {disclosure.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 壊れているもの・カビのあるものでも受け付けている業者があります。受付条件は<Link href="/broken/" className="text-vermilion underline underline-offset-4">壊れた・ジャンク・カビありを売る</Link>で整理しています。
          </p>
        </section>

        {/* シャッター回数 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">シャッター回数の確認方法（一般論）</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            デジタルカメラでは、シャッター回数（レリーズ回数）が使用の程度を示す指標のひとつとして見られることがあります。申込フォームで記入を求められることもありますが、確認方法はメーカー・機種によって異なります。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {shutterRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 梱包 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">宅配で送るときの梱包</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            宅配買取では、輸送中に壊れないように包みます。基本は「本体とレンズを分けてそれぞれ包む」「箱の中で動かないようにする」「バッテリーは運送会社と業者の条件に従う」の3点です。梱包キットが届く場合は、キットの説明を優先してください。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {packingRows.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ バッテリー内蔵機器の輸送条件は運送会社ごとに定められています。最新の条件は利用する運送会社および業者の案内で確認してください。
          </p>
        </section>

        {/* 出張買取 */}
        <section className="mt-14">
          <h2 className="section-title mb-2">出張買取を頼むときの準備</h2>
          <p className="mb-6 max-w-3xl text-sm leading-loose text-steel-600">
            台数が多い場合や、遺品整理などでご自身では価値の判断がつかないものが多い場合は、業者が自宅を訪問する出張買取が候補になります。当日の査定を円滑に進めるための準備を整理します。
          </p>
          <div className="space-y-4">
            {visitPrep.map((c) => (
              <div key={c.t} className="border-l-2 border-vermilion bg-chalk-card p-5">
                <h3 className="font-display text-base text-steel-900">{c.t}</h3>
                <p className="mt-2 text-[13px] leading-loose text-steel-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-steel-500">
            ※ 台数が多いときの進め方は<Link href="/situation/tairyou/" className="text-vermilion underline underline-offset-4">大量のカメラをまとめて売る</Link>、遺品の場合は<Link href="/situation/ihin/" className="text-vermilion underline underline-offset-4">遺品のカメラを売る</Link>で解説しています。
          </p>
        </section>

        {/* チェックリスト */}
        <section className="mt-14">
          <h2 className="section-title mb-2">売る前チェックリスト</h2>
          <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">
            ここまでの内容を一覧にまとめました。申込や発送の前に、上から順に確認してください。
          </p>
          <div className="overflow-x-auto border border-chalk-line">
            <table className="spec-table">
              <tbody>
                {checklist.map((r) => (
                  <tr key={r.label}>
                    <th className="w-40 md:w-56">{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/compare/" className="btn-primary">買取業者の条件を比較表で見る</Link>
            <Link href="/shindan/" className="btn-ghost">売り方診断で確認する</Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="section-title mb-6">売る前の準備でよくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-chalk-line bg-chalk-card p-5">
                <h3 className="flex gap-2 font-display text-base text-steel-900">
                  <span aria-hidden="true" className="text-vermilion">Q.</span>
                  {f.q}
                </h3>
                <p className="mt-3 text-sm leading-loose text-steel-700">{f.a}</p>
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

        {/* 関連リンク */}
        <section className="mt-14">
          <h2 className="section-title mb-6">関連ページ</h2>
          <ul className="grid gap-3 text-sm md:grid-cols-2">
            <li>
              <Link href="/guide/kachi-mikata/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">フィルムカメラ・オールドレンズの価値の見分け方</span>
                <span className="mt-1 block text-xs text-steel-500">売る前に確認する7つのポイント</span>
              </Link>
            </li>
            <li>
              <Link href="/digital/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">デジタル一眼・ミラーレスの買取</span>
                <span className="mt-1 block text-xs text-steel-500">シャッター回数・付属品・データ削除の準備と対応業者</span>
              </Link>
            </li>
            <li>
              <Link href="/film/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">フィルムカメラの買取</span>
                <span className="mt-1 block text-xs text-steel-500">一眼レフ・レンジファインダー・二眼レフ・中判の対応業者</span>
              </Link>
            </li>
            <li>
              <Link href="/old-lens/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">オールドレンズの買取</span>
                <span className="mt-1 block text-xs text-steel-500">カビ・くもりの申告方法とレンズ単体の受付業者</span>
              </Link>
            </li>
            <li>
              <Link href="/broken/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">壊れた・ジャンク・カビありを売る</span>
                <span className="mt-1 block text-xs text-steel-500">動作不良品の申告方法と受付業者</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/ihin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">遺品のカメラを売る</span>
                <span className="mt-1 block text-xs text-steel-500">故人のカメラ・レンズを整理するときの進め方</span>
              </Link>
            </li>
            <li>
              <Link href="/situation/tairyou/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">大量のカメラをまとめて売る</span>
                <span className="mt-1 block text-xs text-steel-500">台数が多いときの整理と出張・宅配の使い分け</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/erabikata/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">カメラ買取業者の選び方</span>
                <span className="mt-1 block text-xs text-steel-500">査定料・送料・返送料・キャンセル条件の見方</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/trouble/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取トラブルと相談先</span>
                <span className="mt-1 block text-xs text-steel-500">減額・返送・クーリングオフの考え方</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/zeikin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">カメラを売ったときの税金</span>
                <span className="mt-1 block text-xs text-steel-500">生活用動産の非課税と30万円の例外（国税庁）</span>
              </Link>
            </li>
            <li>
              <Link href="/guide/tounanhin/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">盗難品の買取はどうなる？</span>
                <span className="mt-1 block text-xs text-steel-500">中古で買ったカメラを売る前の確認と古物商の義務</span>
              </Link>
            </li>
            <li>
              <Link href="/compare/" className="block border border-chalk-line bg-chalk-card px-4 py-4 hover:border-vermilion">
                <span className="font-display text-steel-900">買取業者の統一比較表</span>
                <span className="mt-1 block text-xs text-steel-500">査定料・送料・返送料・入金を同じ基準で比較</span>
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </>
  );
}
