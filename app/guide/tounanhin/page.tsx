import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "盗難品の買取はどうなる？古物商の確認義務と、盗まれたカメラを取り戻せる期間【2026年12月13日確認】";
const DESC =
  "盗難品のカメラが買取に出された場合の決まりを、古物営業法・民法・刑法の条文で整理しました。古物商は疑いがあれば警察官に申告する義務があり、被害者は盗難から1年以内なら古物商に無償での回復を求められます。警察庁の令和7年の申告件数と、盗まれたときの手順もまとめています。";
const PATH = "/guide/tounanhin/";
const PAGE_DATE = "2026-12-13";
const CHECKED = "2026年12月13日";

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
  dateModified: "2026-12-24",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [{"name": "e-Gov法令検索 古物営業法（第15条・第16条・第19条・第20条）", "url": "https://laws.e-gov.go.jp/law/324AC0000000108"}, {"name": "e-Gov法令検索 古物営業法施行規則（第16条）", "url": "https://laws.e-gov.go.jp/law/407M50400000010"}, {"name": "e-Gov法令検索 民法（第192条〜第194条）", "url": "https://laws.e-gov.go.jp/law/129AC0000000089"}, {"name": "e-Gov法令検索 刑法（第256条）", "url": "https://laws.e-gov.go.jp/law/140AC0000000045"}, {"name": "警察庁 令和7年中における古物営業・質屋営業の概況", "url": "https://www.npa.go.jp/publications/statistics/safetylife/R7kobutsushichiyagaikyo.pdf"}, {"name": "警察庁 インターネット・オークション事業者が申告をすべき「盗品等の疑いを認めるとき」の参考事例", "url": "https://www.npa.go.jp/bureau/safetylife/business/sankoujirei.pdf"}, {"name": "警視庁 古物営業法施行規則の一部改正について（令和7年10月1日施行）", "url": "https://www.keishicho.metro.tokyo.lg.jp/tetsuzuki/kobutsu/kaisetsu/kobutsu_sekoukisoku.html"}, {"name": "警視庁 総合相談センター（#9110）", "url": "https://www.keishicho.metro.tokyo.lg.jp/sodan/madoguchi/sogo.html"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "買取店（古物商）に課されている決まり",
    "lead": "カメラの買取店は、古物営業法の許可を受けた古物商として営業しています。盗難品の流通を防ぐため、次の義務が定められています。",
    "head": [
      "決まり",
      "内容",
      "条文"
    ],
    "rows": [
      [
        "相手方の確認",
        "買い受けるときに、住所・氏名・職業・年齢を確認する",
        "古物営業法第15条第1項"
      ],
      [
        "確認を省ける取引",
        "対価の総額が1万円未満のとき。バイクやゲームソフトなど施行規則で定めた品は1万円未満でも確認が必要で、カメラはこの品目に含まれていない",
        "同法第15条第2項・施行規則第16条"
      ],
      [
        "不正品の申告",
        "不正品の疑いがあると認めるときは、直ちに警察官に申告する",
        "同法第15条第3項"
      ],
      [
        "取引の記録",
        "取引の年月日、品目と数量、古物の特徴、相手方の住所・氏名・職業・年齢などを帳簿等に残す。総額1万円未満の買い受けは、確認と同じく原則として免除される（警視庁の案内・2026年12月24日確認）",
        "同法第16条"
      ],
      [
        "品触れへの対応",
        "警察が出す盗品等の通知（品触れ）を6か月間保存し、該当する品を持っているときや期間内に受け取ったときは、直ちに警察官に届け出る",
        "同法第19条"
      ]
    ],
    "note": "※ 確認の対象や方法は法令の原則です。掲載各社が求める本人確認書類は、各社のページと比較表でご確認ください。"
  },
  {
    "h2": "盗まれたカメラを取り戻せる期間",
    "lead": "誰が持っているかによって、根拠になる条文と期間が変わります。",
    "head": [
      "カメラを持っている人",
      "請求できる期間",
      "代金の扱い",
      "条文"
    ],
    "rows": [
      [
        "買い受けた古物商",
        "盗難の時から1年以内",
        "無償での回復を求められる（古物商が、同種の物を扱う営業者などから善意で譲り受けていた場合も同じ）",
        "古物営業法第20条"
      ],
      [
        "占有者一般",
        "盗難の時から2年間",
        "善意・無過失で取得した相手にも回復を請求できる",
        "民法第193条"
      ],
      [
        "競売・公の市場や、同種の物を販売する商人から善意で買った人",
        "盗難の時から2年間",
        "相手が支払った代価を弁償しなければ回復できない",
        "民法第194条"
      ]
    ],
    "note": "※ 期間の起点は、盗難に気づいた日ではなく「盗難の時」です。"
  },
  {
    "h2": "古物商による不正品の申告件数（令和7年中）",
    "lead": "警察庁「令和7年中における古物営業・質屋営業の概況」から、件数の多い区分と写真機類を抜き出しました。総数は129件です。",
    "head": [
      "古物の区分",
      "申告件数",
      "総数に占める割合（当サイトの計算）"
    ],
    "rows": [
      [
        "道具類",
        "37件",
        "28.7%"
      ],
      [
        "時計・宝飾品類",
        "31件",
        "24.0%"
      ],
      [
        "機械工具類",
        "22件",
        "17.1%"
      ],
      [
        "書籍",
        "17件",
        "13.2%"
      ],
      [
        "写真機類",
        "0件",
        "0.0%"
      ]
    ],
    "note": "※ このほか、盗品売買等防止団体への情報提供に基づき、団体の加盟店が届け出た件数が638件あります。質屋による不正品申告は47件で、うち写真機類は1件でした。"
  }
];

const SUMMARY = [
  "古物商（買取店）は、買い受けようとする品に不正品の疑いがあると認めるときは、直ちに警察官に申告しなければなりません（古物営業法第15条第3項）。盗難品と知って有償で譲り受けた場合は、刑法第256条第2項の対象になります。",
  "盗まれたカメラを古物商が買い受けていた場合、被害者は古物商に対し、無償で回復することを求められます。期間は盗難の時から1年以内です（古物営業法第20条）。",
  "古物商以外の人が持っている場合も含め、民法第193条は、盗難の時から2年間、占有者に回復を請求できると定めています。占有者が同種の物を販売する商人などから善意で買っていたときは、支払った代価の弁償が必要です（同第194条）。",
  "警察庁の統計では、令和7年中に古物商が不正品として申告した件数は129件で、このうち写真機類は0件でした。盗難届を出すときに製造番号を伝えられるよう、番号の控えを残しておくことが備えになります。"
];

const STEPS = [
  {
    "t": "製造番号と特徴を書き出す",
    "d": "保証書、元箱、購入時の書類、修理の伝票などから、機種名と製造番号を確かめます。傷やシールなど、写真で見分けられる特徴も書き出します。"
  },
  {
    "t": "警察に盗難届を出す",
    "d": "最寄りの警察署または交番に届け出ます。機種名・製造番号・盗まれた日時と場所を伝え、担当の部署名を控えます。届け出る前の相談は、警察の相談電話「#9110」でも受け付けています。通話料は通常どおりかかります。"
  },
  {
    "t": "売られているのを見つけたら、証拠を保存して警察に伝える",
    "d": "商品ページの画面、URL、掲載日時、製造番号が写った画像を保存します。出品者や店と直接やり取りする前に、届け出た警察署へ連絡してください。"
  },
  {
    "t": "オークションの出品は、運営事業者にも知らせる",
    "d": "警察庁の参考事例は、通報者が氏名・連絡先・被害品とする出品物・被害の状況を明示し、出品物の製造番号が保証書の写しなどと合う場合を、運営事業者が盗品等の疑いに注意を払うべき例に挙げています。"
  },
  {
    "t": "1年の期限を意識して回復を求める",
    "d": "古物商に無償での回復を求められるのは、盗難の時から1年以内です。店が応じない場合は、警察や弁護士に相談してください。"
  }
];

const LINKS = [
  {
    "href": "/guide/trouble/",
    "t": "カメラ買取のトラブル対処法",
    "d": "減額・返送・出張買取の相談先"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・データ削除・状態の申告"
  },
  {
    "href": "/situation/ihin/",
    "t": "遺品のカメラを売るには",
    "d": "持ち主が亡くなっている場合の確認点"
  },
  {
    "href": "/compare/",
    "t": "カメラ買取サービスの比較表",
    "d": "査定料・送料・本人確認書類"
  }
];

const FAQS = [
  {
    "q": "盗難品と知らずに買ったカメラを売るとどうなりますか？",
    "a": "買取店が不正品の疑いがあると認めたときは、警察官に申告します。被害者は、盗難の時から一定の期間内であれば回復を請求できます。中古で買った品は、購入時の領収書や取引画面を残しておくと入手の経緯を説明できます。疑いに気づいた時点で、売却せずに警察へ相談してください。"
  },
  {
    "q": "盗まれたカメラが買取店で売られていたら、代金を払わないと返してもらえませんか？",
    "a": "古物商が買い受けた品が盗品だった場合、被害者は盗難の時から1年以内であれば、無償での回復を求められます（古物営業法第20条）。1年を過ぎるとこの規定は使えず、民法第193条・第194条の扱いになります。"
  },
  {
    "q": "買取店は盗難品かどうかを調べていますか？",
    "a": "古物商には、相手方の確認、取引の記録、品触れの保存と照合、疑いがあるときの申告が義務づけられています。ただし、総額1万円未満で買い受けるカメラは、相手方の確認と記録が原則として免除されています。すべての品が盗難品かどうかを買取時に判別できる仕組みではないため、盗まれた側が製造番号を警察に届け出ることが欠かせません。"
  },
  {
    "q": "盗難品と知っていて買い取った場合の罰則はありますか？",
    "a": "刑法第256条第2項は、盗品等を有償で譲り受けた者などを、10年以下の拘禁刑及び50万円以下の罰金に処すると定めています。無償で譲り受けた場合は、3年以下の拘禁刑です（同条第1項）。"
  },
  {
    "q": "製造番号が消えているカメラは売れますか？",
    "a": "古物商は、不正品の疑いがあると認めれば警察官に申告する義務があります。警察庁の参考事例も、製造番号が判読できないようにされた品の出品を、盗品等の疑いに注意を払うべき例に挙げています。買い取るかどうかは店の判断によるため、入手の経緯がわかる書類を用意して事前に問い合わせてください。"
  }
];

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-chalk-line">
      <table className="spec-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>
              <th className="text-[13px]">{r[0]}</th>
              {r.slice(1).map((v, i) => (
                <td key={i} className="text-[13px]">{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GuideTounanhinPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "盗難品と買取の決まり", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">STOLEN GOODS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          盗難品の買取はどうなる？古物商の確認義務と、盗まれたカメラを取り戻せる期間
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime="2026-12-24">{formatChecked("2026-12-24")}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          盗難品が買取に出された場合に買取店が負う義務と、盗まれた側が取り戻せる期間を、法律の条文と警察庁の統計からご説明します。中古で買ったカメラを売る前の確認点も取り上げます。個別の事案の判断は、警察または弁護士にご相談ください。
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

        {SECTIONS.map((s) => (
          <section key={s.h2} className="mt-14">
            <h2 className="section-title mb-2">{s.h2}</h2>
            <p className="mb-5 max-w-3xl text-sm leading-loose text-steel-600">{s.lead}</p>
            <SimpleTable head={s.head} rows={s.rows} />
            {s.note ? <p className="mt-2 text-xs leading-loose text-steel-500">{s.note}</p> : null}
          </section>
        ))}

        <section className="mt-14">
          <h2 className="section-title mb-2">カメラを盗まれたときの手順</h2>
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
          ※ 本ページは{CHECKED}時点の法令の条文と公的機関の公表資料をもとに、一般的な決まりを整理したものです。個別の事案についての法的な判断を示すものではありません。法令や統計は改められることがあるため、出典の各ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
