import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "チェキのフィルムの保存方法｜未使用フィルム・撮影した写真の保管と冷蔵・有効期限・X線の注意（富士フイルム公式）【2026年12月15日確認】";
const DESC = "チェキ（instax mini）のフィルムと撮影した写真の保存方法を、富士フイルムの使用説明書とフィルムのデータシートから整理しました。未使用フィルムは涼しい場所に保管し、長期保存は10℃以下の冷蔵庫、冷蔵庫から出したら12時間以上室温になじませてから開封するとしています。";
const PATH = "/guide/cheki-film-hokan/";
const PAGE_DATE = "2026-12-15";
const CHECKED = "2026年12月15日";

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
    "name": "富士フイルム instax mini 13 使用説明書（PDF）",
    "url": "https://instax.jp/mini13/assets/pdf/manual_jp_202603.pdf"
  },
  {
    "name": "FUJIFILM INSTANT COLOR FILM instax mini データシート（英語・PDF）",
    "url": "https://asset.fujifilm.com/www/ph/files/2020-12/5cc03b7f067001e7045d7c6d0f3070df/instax_mini_datasheet.pdf"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "未使用のフィルムの保存についての富士フイルムの案内",
    "lead": "instax mini 13 の使用説明書と、instax mini フィルムのデータシートに書かれている内容です。",
    "head": [
      "項目",
      "記載の内容（出典）"
    ],
    "rows": [
      [
        "保管場所",
        "フィルムは涼しい場所に保管し、閉め切った自動車の中などの極端に高温の場所に長時間放置しないよう案内しています（使用説明書）。データシートは、高温・高湿やホルマリン蒸気などの有害なガスがフィルムに悪影響を与えるため、乾燥した風通しのよい場所に保管するとしています。"
      ],
      [
        "有害なガスの発生源",
        "データシートは、新しい建材（塗装合板など）や新しい家具、塗料、接着剤がホルマリン蒸気の発生源になり得るため、フィルムやフィルムを入れたカメラをその近くに保管しないよう案内しています。"
      ],
      [
        "長期間の保存",
        "データシートは、長期間保存する場合は冷蔵庫（10℃以下）に入れるとしています。開封したフィルムパックは、ポリエチレンかビニールの袋に入れてから冷蔵するよう案内しています。"
      ],
      [
        "冷蔵庫から出したとき",
        "データシートは、冷蔵庫から出したフィルムは開封前に少なくとも12時間置いて室温に戻すとしています。冷えたまま開封すると、結露の影響を受けることがあるためです。"
      ],
      [
        "有効期限",
        "フィルムは有効期限内に使うよう案内しています（使用説明書）。データシートは、写真の特性は時間とともに変化することがあるため、パッケージに記載の期限までに使うよう案内しています。"
      ],
      [
        "カメラに入れたフィルム",
        "カメラに入れたフィルムは、できるだけ早くプリントするよう案内しています（使用説明書）。"
      ],
      [
        "撮影時の温度",
        "極端に温度の低い場所や高い場所に置いたフィルムは、通常の温度になじんでから撮影するよう案内しています（使用説明書）。データシートは、25℃で最適な性能になるよう設計されており、5〜40℃の範囲で使えるとしています。"
      ],
      [
        "空港のX線検査",
        "空港の預け入れ荷物検査などでの強いX線照射を避けるよう案内しています。未使用のフィルムにカブリなどの影響が出る場合があり、手荷物としての機内持ち込みを勧めています（使用説明書）。"
      ]
    ]
  },
  {
    "h2": "撮影した写真（プリント）の保存についての案内",
    "lead": "撮影後の写真についての記載です。",
    "head": [
      "項目",
      "記載の内容（出典）"
    ],
    "rows": [
      [
        "保存場所",
        "写真は強い光を避け、涼しく乾燥した場所に保存するよう案内しています（使用説明書）。データシートは、長期間保存する場合は、有害なガスから離れた暗く乾燥した風通しのよい場所に置くとしています。"
      ],
      [
        "密閉した袋",
        "撮影した写真を密閉した袋などに入れると変色する場合があるため、密閉した状態では保管しないよう案内しています（使用説明書）。"
      ],
      [
        "経年による変化",
        "データシートは、強い光、高温、高湿にさらすと保存中に写真の品質が変化し、ほかの感光材料と同じく時間とともに変色や退色が起こり得るとしています。"
      ],
      [
        "フィルムの中のペースト",
        "フィルムの中には黒色苛性アルカリのペーストが入っているため、切ったり分解したりしないよう案内しています。誤ってペーストに触れたときは、すぐに水で十分に洗うよう案内しています（使用説明書）。"
      ]
    ]
  }
];

const SUMMARY = [
  "富士フイルムの instax mini 13 の使用説明書は、フィルムは涼しい場所に保管し、閉め切った自動車の中などの極端に高温の場所に長時間放置しないよう案内しています。フィルムは有効期限内に使うとしています。",
  "instax mini フィルムのデータシートは、長期間保存する場合は10℃以下の冷蔵庫に入れ、冷蔵庫から出したら開封前に少なくとも12時間置いて室温に戻すとしています。冷えたまま開封すると結露の影響を受けることがあるためです。",
  "空港の預け入れ荷物検査などの強いX線で未使用のフィルムにカブリなどの影響が出る場合があるため、使用説明書は手荷物としての機内持ち込みを勧めています。",
  "撮影した写真は強い光を避けて涼しく乾燥した場所に保存し、変色する場合があるため密閉した袋には入れないよう案内しています。"
];

const STEPS = [
  {
    "t": "すぐに使うフィルムは涼しい場所に置く",
    "d": "フィルムは涼しい場所に保管し、閉め切った自動車の中などの極端に高温の場所に長時間放置しないよう案内しています（使用説明書）。"
  },
  {
    "t": "長く使わないフィルムは冷蔵庫に入れる",
    "d": "データシートは、長期間保存する場合は10℃以下の冷蔵庫に入れるとしています。"
  },
  {
    "t": "冷蔵庫から出したら室温に戻してから開封する",
    "d": "データシートは、冷蔵庫から出したフィルムは開封前に少なくとも12時間置いて室温に戻すとしています。"
  },
  {
    "t": "旅行では手荷物として持ち込む",
    "d": "預け入れ荷物の強いX線を避けるため、手荷物としての機内持ち込みを勧めています（使用説明書）。詳しくは各空港でご確認ください。"
  },
  {
    "t": "撮影した写真は密閉せずに保存する",
    "d": "写真は強い光を避けて涼しく乾燥した場所に保存し、密閉した袋などには入れないよう案内しています（使用説明書）。"
  }
];

const LINKS = [
  {
    "href": "/digital/cheki/",
    "t": "チェキ（instax）の買取",
    "d": "機種別の実績と動作確認"
  },
  {
    "href": "/guide/hokan/",
    "t": "カメラの保管方法",
    "d": "メーカーが示す湿度・温度の目安"
  },
  {
    "href": "/guide/ketsuro/",
    "t": "カメラの結露対策",
    "d": "メーカー公式の防ぎ方と対処"
  },
  {
    "href": "/situation/koujin-film-data/",
    "t": "故人のフィルム・写真データの扱い",
    "d": "未現像フィルムとデータの取り出し方"
  }
];

const FAQS = [
  {
    "q": "チェキのフィルムはどこに保存すればよいですか？",
    "a": "富士フイルムの使用説明書は、涼しい場所に保管し、閉め切った自動車の中などの極端に高温の場所に長時間放置しないよう案内しています。データシートは、乾燥した風通しのよい場所に保管するとしています。"
  },
  {
    "q": "チェキのフィルムは冷蔵庫に入れてもよいですか？",
    "a": "instax mini フィルムのデータシートは、長期間保存する場合は10℃以下の冷蔵庫に入れるとしています。冷蔵庫から出したら、開封前に少なくとも12時間置いて室温に戻すよう案内しています。"
  },
  {
    "q": "有効期限が切れたフィルムは使えますか？",
    "a": "富士フイルムの使用説明書は、フィルムは有効期限内に使うよう案内しています。データシートは、写真の特性は時間とともに変化することがあるとしています。"
  },
  {
    "q": "飛行機にチェキのフィルムを持ち込めますか？",
    "a": "使用説明書は、預け入れ荷物検査などの強いX線で未使用のフィルムにカブリなどの影響が出る場合があるため、手荷物としての機内持ち込みを勧めています。詳しくは各空港でご確認ください。"
  },
  {
    "q": "撮影したチェキの写真はどう保存すればよいですか？",
    "a": "強い光を避け、涼しく乾燥した場所に保存するよう案内しています。撮影した写真を密閉した袋などに入れると変色する場合があるため、密閉した状態では保管しないよう案内しています。"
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

export default function GuideChekiFilmHokanPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "チェキのフィルムの保存方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">INSTAX FILM STORAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          チェキのフィルムの保存方法｜未使用フィルム・撮影した写真の保管と冷蔵・有効期限・X線の注意
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          チェキ（instax mini）の未使用フィルムと、撮影した写真の保存方法を、富士フイルムの instax mini 13 の使用説明書と、instax mini フィルムのデータシートから整理しました。旅行のときの X 線検査の注意もご説明します。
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
          <h2 className="section-title mb-2">チェキのフィルムを保存する手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。フィルムの扱いは製品の箱や使用説明書の記載をあわせてご確認ください。
        </p>
      </article>
    </>
  );
}
