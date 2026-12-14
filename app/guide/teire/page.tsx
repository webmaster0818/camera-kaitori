import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラ・レンズの手入れ方法｜キヤノン・ニコンの公式手順とセンサー清掃サービスの料金（3,300円〜）【2026年12月14日確認】";
const DESC =
  "カメラ本体・レンズ・センサーの手入れ方法を、キヤノンのセルフメンテナンスの案内とニコンの活用ガイドで比べました。両社が勧める道具、センサーの掃除で避けること、メーカーの点検・清掃サービスの料金（キヤノン5,500円、ニコン3,300円など）を表にしています。";
const PATH = "/guide/teire/";
const PAGE_DATE = "2026-12-14";
const CHECKED = "2026年12月14日";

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

const SRC = [{"name": "キヤノン セルフメンテナンスについて（デジタル一眼レフカメラ編）", "url": "https://canon.jp/support/repair-index/maintenance/self"}, {"name": "キヤノン セルフメンテナンスについて（ミラーレスカメラ編）", "url": "https://canon.jp/support/repair-index/maintenance/self-ml"}, {"name": "キヤノン あんしんメンテ（カメラ・レンズの点検・クリーニングサービス）", "url": "https://canon.jp/support/repair-index/maintenance"}, {"name": "ニコン Z6III 活用ガイド カメラのお手入れについて", "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_393.html"}, {"name": "ニコン プラザ点検パック", "url": "https://nij.nikon.com/support/servicecenter/maintenance.html"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "部位ごとの手入れ方法（キヤノンとニコンの公式の案内）",
    "lead": "キヤノンのセルフメンテナンスの案内と、ニコン Z6III の活用ガイドの記載を、部位ごとに並べました。",
    "head": [
      "部位",
      "キヤノン",
      "ニコン"
    ],
    "rows": [
      [
        "使う道具",
        "クリーニングクロス、ブロアー、ブラシ",
        "ブロアー、柔らかい乾いた布、レンズクリーナー（指紋や油脂の汚れ）"
      ],
      [
        "カメラ本体",
        "ブラシでボディーのホコリを落とす",
        "ほこりや糸くずをブロアーで払い、柔らかい乾いた布で軽く拭く。海辺で使った後は真水で湿らせた布で砂や塩を拭き取り、よく乾かす"
      ],
      [
        "レンズ",
        "ブロアーで表面のホコリを落とし、指紋や汚れはクロスで優しく拭く。ホコリが残ったまま拭くと傷になる場合がある（ミラーレス編）",
        "ほこりや糸くずをブロアーで払う。指紋や油脂は柔らかい布にレンズクリーナーを少量付けて拭く"
      ],
      [
        "モニター",
        "ブロアーでホコリを落とし、クリーニングクロスで拭く",
        "ブロアーで払い、柔らかい布かセーム革で軽く拭く。強く拭くと破損や故障の原因になることがある"
      ],
      [
        "センサー",
        "カメラを下向きにして、ブロアーでセンサー内のホコリを落とす",
        "まずイメージセンサークリーニング（メニュー操作か電源OFF時）を使う。取りきれない場合はブラシの付いていないブロアーで払う"
      ],
      [
        "キャップ",
        "ブラシとブロアーでボディーキャップの裏、フロント・リアキャップを掃除する",
        "ほこりの多い場所でのレンズ交換やボディーキャップの着脱を避ける"
      ]
    ],
    "note": "※ ニコンは、アルコールやシンナーなど揮発性の薬品を使わないこと、スプレー缶タイプのブロアーは缶を傾けずに使うことを案内しています。"
  },
  {
    "h2": "メーカーの点検・清掃サービスの料金（税込）",
    "lead": "センサーの汚れが取れない場合や、動作に不安がある場合は、メーカーの点検・清掃を利用できます。両社の公式ページに載っている料金です。",
    "head": [
      "メーカー・メニュー",
      "内容",
      "料金"
    ],
    "rows": [
      [
        "キヤノン あんしんメンテ スタンダード",
        "カメラとレンズ1本のセット。センサー清掃・ボディ外観清掃・ミラーボックス内清掃・操作部点検など",
        "5,500円（追加レンズ1本2,200円。カメラかレンズ単体でも同じ料金）"
      ],
      [
        "キヤノン あんしんメンテ プレミアム",
        "スタンダードの内容に加え、AFピント・フランジバック・露出などを点検",
        "カメラ 11,000円〜、交換レンズ 8,800円〜（交換した部品代金は別）"
      ],
      [
        "ニコン プラザ点検パック Aコース",
        "点検＋センサー清掃＋外観清掃＋ピント点検調整",
        "3,960円"
      ],
      [
        "ニコン プラザ点検パック Bコース",
        "点検＋センサー清掃＋外観清掃",
        "3,300円"
      ],
      [
        "ニコン プラザ点検パック Cコース",
        "点検＋外観清掃（フィルム一眼レフ・レンズ・コンパクトデジタルカメラも対象）",
        "2,200円"
      ]
    ],
    "note": "※ ニコンのプラザ点検パックは保証内・保証外に関わらず有料で、現在の作動の確認を行うもので点検後の動作を保証するものではないと案内されています。"
  }
];

const SUMMARY = [
  "キヤノンは、カメラとレンズの手入れにクリーニングクロス・ブロアー・ブラシを使い、ブロアーでホコリを落としてから、指紋や汚れをクロスで優しく拭く手順を案内しています。",
  "センサーは、ニコンの活用ガイドでは、まずカメラのイメージセンサークリーニング機能を使い、取りきれない場合はブラシの付いていないブロアーで払うとしています。手でこすったり布で拭き取ったりしないよう注意を促しています。",
  "メーカーの清掃サービスは、キヤノンの「あんしんメンテ スタンダード」が5,500円、ニコンの「プラザ点検パック」のセンサー清掃を含むBコースが3,300円です（いずれも税込）。",
  "キヤノンは、保管中も月に一度（目安）は電源を入れて撮影するよう案内しています。売却を考えている場合も、動作の確認と簡単な手入れを済ませてから査定に出せます。"
];

const STEPS = [
  {
    "t": "ブロアーでほこりを払う",
    "d": "両社とも、拭く前にブロアーでほこりを払う手順を案内しています。キヤノンは、ホコリが残ったまま拭くと傷になる場合があるとしています。"
  },
  {
    "t": "指紋や汚れを柔らかい布で拭く",
    "d": "レンズはクリーニングクロスや、レンズクリーナーを少量付けた柔らかい布で拭きます。アルコールやシンナーは使いません。"
  },
  {
    "t": "センサーは機能かブロアーまでにとどめる",
    "d": "イメージセンサークリーニング機能やブロアーで取れない汚れは、メーカーのサービスに依頼します。ニコンは、撮像素子は非常に傷つきやすいとして、サービス機関へのクリーニングの依頼を勧めています。"
  },
  {
    "t": "売る前に動作を確かめる",
    "d": "キヤノンの「5分でできる動作チェック」は、電源・モニターとファインダーの表示・オートフォーカス・シャッター・メモリーカードへの保存・内蔵ストロボ・絞り・レンズの汚れの8項目です。査定の前に確認しておくと、状態の申告に使えます。"
  }
];

const LINKS = [
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "メーカーが挙げる衝撃・水・砂・結露・高温"
  },
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "シグマの公開料金90本の集計"
  },
  {
    "href": "/guide/hokan/",
    "t": "カメラの保管方法",
    "d": "湿度の目安とバッテリーの扱い"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・データ削除・状態申告"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "修理対応期間とシャッター耐久回数"
  },
  {
    "href": "/guide/boushitsuko/",
    "t": "防湿庫の買取",
    "d": "買取実績の集計"
  }
];

const FAQS = [
  {
    "q": "カメラの手入れに必要な道具は何ですか？",
    "a": "キヤノンは、クリーニングクロス・ブロアー・ブラシの3つを使う手順を案内しています。ニコンは、指紋や油脂の汚れには柔らかい布にレンズクリーナーを少量付けて拭く方法を案内しています。"
  },
  {
    "q": "センサーのほこりは自分で掃除できますか？",
    "a": "ニコンの活用ガイドでは、まずイメージセンサークリーニング機能を使い、取りきれない場合はブラシの付いていないブロアーで払う手順を示しています。ブロアーで取れない汚れはサービス機関に依頼し、手でこすったり布で拭き取ったりしないよう注意を促しています。"
  },
  {
    "q": "メーカーにセンサー清掃を頼むといくらかかりますか？",
    "a": "2026年12月14日時点で、キヤノンの「あんしんメンテ スタンダード」（センサー清掃を含む点検・クリーニング）は5,500円、ニコンの「プラザ点検パック Bコース」（点検＋センサー清掃＋外観清掃）は3,300円です（いずれも税込）。"
  },
  {
    "q": "レンズを拭くときに注意することはありますか？",
    "a": "先にブロアーでほこりを払います。キヤノンは、ホコリが残ったまま拭くと傷になる場合があるとしています。ニコンは、アルコールやシンナーなど揮発性の薬品を使わないよう案内しています。"
  },
  {
    "q": "売る前にカメラを掃除したほうがよいですか？",
    "a": "ブロアーや柔らかい布で外側のほこりや汚れを落とす程度にとどめます。センサーやカメラの内部、レンズの分解を伴う清掃は、ご自身では行わないでください。"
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

export default function GuideTeirePage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラ・レンズの手入れ方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CARE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラ・レンズの手入れ方法｜キヤノン・ニコンの公式手順とセンサー清掃サービスの料金
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラ本体・レンズ・センサーの手入れ方法を、キヤノンとニコンの公式の案内にもとづいてご説明します。自分でできる範囲と、メーカーの点検・清掃サービスに依頼する場合の料金もまとめました。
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
          <h2 className="section-title mb-2">手入れの手順と売る前の確認</h2>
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
          ※ 本ページの数値は{CHECKED}時点の各公式ページの掲載を書き写したもので、部位ごとの整理は当サイトが行いました。手順は機種によって異なるため、お使いの機種の取扱説明書もご確認ください。料金や内容は変更されることがあるため、各公式ページで最新の内容をご確認ください。
        </p>
      </article>
    </>
  );
}
