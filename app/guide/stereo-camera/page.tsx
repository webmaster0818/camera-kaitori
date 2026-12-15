import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "ステレオカメラとは？2つのレンズで立体に写す仕組みと用途、キヤノンの3D撮影レンズ3本の仕様【2026年12月16日確認】";
const DESC = "ステレオカメラは、左右に並べたレンズで同じ被写体を同時に写し、視差を利用して立体感や距離を得るカメラです。立体写真用と車載・計測用の違い、キヤノンの3D・VR撮影用レンズ3本の画角・質量・対応機種を公式ページで確認しました。";
const PATH = "/guide/stereo-camera/";
const PAGE_DATE = "2026-12-16";
const CHECKED = "2026年12月16日";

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
  {
    "name": "キヤノン RF-S7.8mm F4 STM DUAL",
    "url": "https://personal.canon.jp/product/camera/rf/rf-s78-f4d"
  },
  {
    "name": "キヤノン RF-S7.8mm F4 STM DUAL 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf-s78-f4d/spec"
  },
  {
    "name": "キヤノン RF-S3.9mm F3.5 STM DUAL FISHEYE",
    "url": "https://personal.canon.jp/product/camera/rf/rf-s39-f35-dfe"
  },
  {
    "name": "キヤノン RF-S3.9mm F3.5 STM DUAL FISHEYE 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf-s39-f35-dfe/spec"
  },
  {
    "name": "キヤノン RF5.2mm F2.8 L DUAL FISHEYE",
    "url": "https://personal.canon.jp/product/camera/rf/rf52-f28l-dfe"
  },
  {
    "name": "キヤノン RF5.2mm F2.8 L DUAL FISHEYE 仕様",
    "url": "https://personal.canon.jp/product/camera/rf/rf52-f28l-dfe/spec"
  },
  {
    "name": "SUBARU アイサイト",
    "url": "https://www.subaru.jp/safety/eyesight/"
  },
  {
    "name": "日本カメラ博物館「カメラはじめて物語」",
    "url": "https://www.jcii-cameramuseum.jp/museum/special-exhibition/2011/07/12/8819/"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "写真用と車載用のステレオカメラの違い",
    "lead": "同じ「視差」を使いますが、得たい結果が異なります。",
    "head": [
      "項目",
      "写真・映像用",
      "車載・計測用"
    ],
    "rows": [
      [
        "目的",
        "立体に見える写真や映像を残す",
        "前方の物体や距離を認識する"
      ],
      [
        "画像を見るのは",
        "人（ビューアーやVRゴーグルを使う）",
        "コンピューター"
      ],
      [
        "例",
        "ローライドスコープ、キヤノンの2眼レンズ",
        "SUBARUのアイサイト"
      ],
      [
        "中古カメラ店での扱い",
        "フィルムカメラや交換レンズとして査定の対象になり得る",
        "自動車部品のため、カメラの買取とは別の分野"
      ]
    ],
    "note": "※ SUBARUは、最新のアイサイトを「視野が広角化したステレオカメラ」と超広角の単眼カメラを組み合わせたシステムと説明しています。"
  },
  {
    "h2": "キヤノンの3D・VR撮影用レンズ3本の仕様",
    "lead": "キヤノンの製品ページと仕様表から、選ぶときに差が出る項目を並べました。",
    "head": [
      "レンズ",
      "画角（仕様表）",
      "最短撮影距離",
      "質量",
      "対応カメラの例"
    ],
    "rows": [
      [
        "RF-S7.8mm F4 STM DUAL",
        "63°",
        "0.15m",
        "約131g",
        "EOS R7、EOS R50、EOS R50 V"
      ],
      [
        "RF-S3.9mm F3.5 STM DUAL FISHEYE",
        "144°",
        "0.2m",
        "約290g",
        "EOS R7、EOS R50、EOS R50 V"
      ],
      [
        "RF5.2mm F2.8 L DUAL FISHEYE",
        "190°",
        "0.2m",
        "約350g",
        "EOS R5、EOS R6 Mark II、EOS R5 C"
      ]
    ],
    "note": "※ 製品の説明では、RF-S7.8mmは約60°の3D映像用、RF5.2mmは180°の3D VR映像用とされています。3本ともEOS R8 Mark IIにも対応します。カメラのファームウエア更新が必要な組み合わせがあります。"
  }
];

const SUMMARY = [
  "ステレオカメラは、間隔をあけて並べた2つ以上のレンズで、同じ被写体を同時に撮るカメラです。左右の画像に生じるずれ（視差）から、立体感や距離の情報が得られます。",
  "写真用では、左右の画像を左右の目で別々に見ることで立体に見えます。車載用では、2つのカメラの画像を前方の認識に使います。SUBARUの「アイサイト」が代表例です。",
  "キヤノンは、レンズ交換式カメラに取り付けて3D映像を撮る2眼レンズを3本掲載しています。画角は約60°、144°、180°と用途で分かれます。",
  "古いステレオカメラを手放すときは、左右両方のレンズとシャッターの状態、専用のビューアーの有無を確認します。"
];

const STEPS = [
  {
    "t": "レンズの数と役割を見る",
    "d": "ローライドスコープのような三眼式は、左右の撮影用レンズの間にファインダー用のレンズがあります。どのレンズに傷やくもりがあるかを分けて伝えます。"
  },
  {
    "t": "左右のシャッターを確かめる",
    "d": "フィルムを入れずにシャッターを切り、左右が同時に開くかを見ます。片方だけ動かない状態では、立体写真として成立しません。"
  },
  {
    "t": "専用の付属品を探す",
    "d": "ビューアー、マウント用の枠、ケースは本体と離れて保管されていることがあります。立体写真を見る道具は、撮影済みの写真と一緒に残っている場合もあります。"
  },
  {
    "t": "対応するフィルムを控える",
    "d": "乾板、ロールフィルム、35mmなど、機種によって使う感光材料が異なります。裏蓋や取扱説明書の表記を記録しておくと、機種の特定に役立ちます。"
  }
];

const LINKS = [
  {
    "href": "/guide/nigan-reflex/",
    "t": "二眼レフカメラとは",
    "d": "レンズが2つある理由と一眼レフとの違い"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "広角・標準・望遠、マクロ、魚眼の違い"
  },
  {
    "href": "/guide/shoten-kyori-gakaku/",
    "t": "画角とは",
    "d": "焦点距離と写る範囲の関係"
  },
  {
    "href": "/film/",
    "t": "フィルムカメラの買取",
    "d": "動かない・古い機種の受付条件"
  },
  {
    "href": "/maker/canon/",
    "t": "キヤノンのカメラ買取",
    "d": "マウントの見分け方と売却前の準備"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・状態申告・梱包"
  }
];

const FAQS = [
  {
    "q": "ステレオカメラと二眼レフは同じものですか？",
    "a": "別のものです。二眼レフは上がファインダー用、下が撮影用で、写るのは1枚です。ステレオカメラは左右のレンズの両方で撮影し、2枚1組の画像を得ます。"
  },
  {
    "q": "普通のカメラ1台でも立体写真は撮れますか？",
    "a": "動かない被写体であれば、カメラを横にずらして2枚撮る方法があります。動く被写体では2枚の間に位置が変わるため、左右を同時に撮れるステレオカメラが適しています。"
  },
  {
    "q": "キヤノンの2眼レンズで撮った映像はそのまま見られますか？",
    "a": "魚眼の2本は、構造上左右の画像が入れ替わって記録されるため、「EOS VR Utility」などで変換します。RF-S7.8mmの映像は、アプリでの変換によりApple Vision Proの空間ビデオなどの形式へ書き出せます。"
  },
  {
    "q": "ローライフレックスとステレオカメラは関係がありますか？",
    "a": "あります。日本カメラ博物館は、1929年の「ローライフレックス」について、同じ会社の三眼式ステレオカメラ「ローライドスコープ」をもとに作られた機種と説明しています。"
  },
  {
    "q": "ステレオカメラは買い取ってもらえますか？",
    "a": "対象品目や故障品の扱いは買取サービスごとに異なります。機種名と、左右それぞれのレンズ・シャッターの状態を伝えて、受け付けるかを確認してください。"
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

export default function GuideStereoCameraPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "ステレオカメラとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">STEREO CAMERA</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          ステレオカメラとは？立体に写る仕組みと写真用・車載用の違い、現行の3D撮影レンズ3本
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          「ステレオカメラ」は、立体写真を撮るカメラと、距離を測る産業用・車載用のカメラの両方を指します。それぞれの役割と、いま手持ちのミラーレスカメラで3D撮影をする方法を、公式情報にもとづいて整理しました。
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
          <h2 className="section-title mb-2">古いステレオカメラを売る前の確認</h2>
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
          ※ {CHECKED}に確認した公式ページの内容です。対応カメラとファームウエアの条件は更新されることがあります。購入や買い替えの前に、キヤノンの仕様表で最新の対応機種をご確認ください。
        </p>
      </article>
    </>
  );
}
