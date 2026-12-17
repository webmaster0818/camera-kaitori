import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "蛍石レンズとは？色のにじみを抑える仕組みとEDガラスとの違い・キズや温度変化への注意【2026年12月16日確認】";
const DESC = "蛍石レンズは、フッ化カルシウムの結晶「蛍石（フローライト）」を使ったレンズです。普通の光学ガラスでは取り切れない色のにじみを抑えられます。EDガラスとの違い、硬さや温度変化への弱さ、扱い方を国立科学博物館の資料で確認しました。";
const PATH = "/guide/hotaruishi-lens/";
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
    "name": "国立科学博物館 技術の系統化調査報告 Vol.24「光学顕微鏡の技術系統化調査」p.310〜312・365〜370・376〜381（PDF）",
    "url": "https://sts.kahaku.go.jp/albums/abm.php?d=3277&f=abm00011058.pdf&n=101.pdf"
  },
  {
    "name": "国立科学博物館研究報告E類 第31巻「わが国の双眼鏡製造技術の発達史」（PDF）",
    "url": "https://www.kahaku.go.jp/albums/abm.php?d=1446&f=abm00002828.pdf&n=BNMNS_E3104.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "蛍石・EDガラス・普通の光学ガラスの違い",
    "lead": "報告書の記述を、色のにじみの抑えやすさと扱いやすさに分けて並べました。",
    "head": [
      "項目",
      "蛍石",
      "EDガラス（特殊低分散ガラス）",
      "普通の光学ガラス"
    ],
    "rows": [
      [
        "材料",
        "フッ化カルシウムの結晶",
        "ガラス",
        "ガラス"
      ],
      [
        "光の分かれ方（分散）",
        "小さく、異常分散性がある",
        "アッベ数80超。異常分散性がある",
        "種類により異なる"
      ],
      [
        "色のにじみの補正",
        "3色目まで補正しやすい",
        "3色目まで補正しやすい",
        "2色までが基本で、3色目が残る"
      ],
      [
        "加工",
        "結晶のため高精度の研磨が難しい",
        "蛍石より扱いやすい",
        "一般的"
      ],
      [
        "弱点",
        "キズ・温度変化",
        "種類による",
        "種類による"
      ]
    ],
    "note": "※ アッベ数は、色による曲がり方の差を表す数値です。大きいほど差が小さくなります。"
  },
  {
    "h2": "蛍石と代替ガラスの歴史",
    "lead": "蛍石は、カメラより先に顕微鏡のレンズで使われました。",
    "head": [
      "年",
      "出来事"
    ],
    "rows": [
      [
        "1886年",
        "アッベが天然の蛍石と新しいガラスを組み合わせ、3色を補正した顕微鏡用レンズを完成"
      ],
      [
        "1904年",
        "ツァイス社のケーラーが、蛍石や石英のレンズを使った紫外線顕微鏡を製作"
      ],
      [
        "1970年代初め",
        "カメラの明るい超望遠レンズに蛍石が使われ始めている"
      ],
      [
        "1975年",
        "オハラが低分散ガラス FK01（現 S-FPL51）を開発"
      ],
      [
        "1989年",
        "オハラが蛍石とほぼ同じ光学特性のガラス FK03（現 S-FPL53）を開発"
      ]
    ]
  }
];

const SUMMARY = [
  "蛍石（フローライト）は、フッ化カルシウム（CaF2）の結晶です。ガラスではなく、鉱物と同じ成分の材料をレンズに使います。",
  "凸レンズに使うと、赤・青の2色に加えて3つ目の色までピントの位置をそろえやすくなり、写真の輪郭に出る色のにじみを抑えられます。",
  "カメラでは、1970年代初めに、明るい超望遠レンズで使われ始めていたと国立科学博物館の論文に記載されています。",
  "モース硬度4でキズがつきやすく、温度の影響もガラスと異なります。現在は、性質が近い特殊なガラスも広く使われています。"
];

const STEPS = [
  {
    "t": "仕様表で使われている場所を調べる",
    "d": "レンズ名だけでは分からない場合があります。メーカーの仕様表やレンズ構成図で、「蛍石」「フローライト」「Fluorite」の記載と、何枚目に使われているかを確認します。"
  },
  {
    "t": "急な温度変化を避けて保管する",
    "d": "蛍石は温度による変化がガラスと異なる材料です。夏の車内や暖房器具の近くに置かず、寒い場所から移したときはケースに入れたまま室温に慣らします。"
  },
  {
    "t": "表面を強くこすらない",
    "d": "ほこりはブロアーで飛ばすところまでにします。汚れが落ちない場合は、拭き続けずにそのまま査定へ出してください。"
  },
  {
    "t": "フードとケースをそろえる",
    "d": "超望遠レンズは、専用のフード・トランクケース・三脚座が付属する製品が多くあります。付属品の有無を先に伝えると、査定が進めやすくなります。"
  }
];

const LINKS = [
  {
    "href": "/guide/bouen-lens/",
    "t": "望遠レンズの買取",
    "d": "焦点距離別の実績と3社の公開価格"
  },
  {
    "href": "/guide/hikyumen-lens/",
    "t": "非球面レンズとは",
    "d": "球面収差と歪みを補正する仕組み"
  },
  {
    "href": "/guide/lens-shurui/",
    "t": "カメラレンズの種類",
    "d": "焦点距離・ズーム・特殊レンズの区分"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "メーカーの公式手順"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  },
  {
    "href": "/guide/lens-souba/",
    "t": "交換レンズの買取相場",
    "d": "同じレンズの公開価格を比較"
  },
  {"href": "/guide/iro-shuusa/", "t": "色収差とは", "d": "軸上色収差と倍率色収差、色消しの仕組み"}
];

const FAQS = [
  {
    "q": "蛍石とフローライトは同じものですか？",
    "a": "同じものです。フローライト（fluorite）は蛍石の英語名で、成分はフッ化カルシウム（CaF2）です。"
  },
  {
    "q": "蛍石レンズを使うと何がよくなりますか？",
    "a": "色収差という、色ごとにピントの位置や像の大きさがずれる現象を抑えられます。普通のガラスの組み合わせでは2色をそろえても3色目が残りますが、蛍石はこの残りの補正に有効です。"
  },
  {
    "q": "EDガラスのレンズは蛍石より劣りますか？",
    "a": "一概には言えません。報告書は、蛍石とほぼ同じ光学特性を持つガラスが1989年に開発され、顕微鏡用レンズで蛍石からの置き換えが進んだと説明しています。仕上がりはレンズ全体の設計によって変わります。"
  },
  {
    "q": "レンズに使う蛍石は天然のものですか？",
    "a": "19世紀の顕微鏡では天然の蛍石が使われましたが、透明で均質なものは入手が難しい材料でした。近年の工業用顕微鏡レンズには、人工の蛍石が使われています。カメラ用の製品は、各メーカーの説明を確認してください。"
  },
  {
    "q": "蛍石レンズにキズがあると買取価格は下がりますか？",
    "a": "レンズのキズは減額の対象になることが多い項目です。程度と位置によって扱いが異なるため、写真を添えて事前に相談してください。"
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

export default function GuideHotaruishiLensPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "蛍石レンズとは", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">FLUORITE LENS</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          蛍石レンズとは？色のにじみを抑える仕組みと、EDガラスとの違い・扱い方
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          望遠レンズの説明に出てくる「蛍石」「フローライト」が何を指すのか、なぜ使われるのかを、国立科学博物館の報告書をもとに説明します。傷つきやすい材料のため、売却前の扱い方も掲載しています。
        </p>

        <section className="mt-10 border-2 border-vermilion bg-chalk-warm p-6">
          <h2 className="font-display text-lg text-steel-900">公的資料からわかること（{CHECKED}確認）</h2>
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
          <h2 className="section-title mb-2">蛍石を使ったレンズを売る前の手順</h2>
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
          ※ {CHECKED}に確認した内容です。国立科学博物館の報告書と論文の内容にもとづきます。顕微鏡用レンズの記述を含むため、カメラ用の個別の製品の仕様はメーカーの資料で確認してください。
        </p>
      </article>
    </>
  );
}
