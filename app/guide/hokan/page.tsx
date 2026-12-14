import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの保管方法｜メーカーが示す湿度・温度の目安と、バッテリー・レンズをしまうときの手順【2026年12月13日確認】";
const DESC =
  "カメラの保管方法を、ニコンとソニーの取扱説明書の記載から整理しました。避ける場所は湿度60％を超える所と50℃以上・−20℃以下の所です。バッテリーを外して乾燥剤と一緒に保管する方法、月に一度の動作、防湿庫の設定湿度30〜50％、売るまでの間にカビを防ぐ確認点をご説明します。";
const PATH = "/guide/hokan/";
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
  dateModified: PAGE_DATE,
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: OPERATOR.name },
  publisher: { "@type": "Organization", name: SITE_NAME },
};

const SRC = [{"name": "ニコン Z6III 活用ガイド カメラのお手入れについて", "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_393.html"}, {"name": "ニコン Z6III 活用ガイド カメラとバッテリーの使用上のご注意", "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_and_battery_cautions_394.html"}, {"name": "ソニー α7S III ヘルプガイド 使用上のご注意", "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/1001P_precautions.html"}, {"name": "ソニー α7S III ヘルプガイド バッテリー/充電についてのご注意", "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/1001_notes_on_battery.html"}, {"name": "東洋リビング 製品の選び方", "url": "https://www.toyoliving.co.jp/chart/selection_guide01.html"}];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "保管の条件：ニコンとソニーの説明書の比較",
    "lead": "ニコン Z6III とソニー α7S III の説明書に書かれている内容です。",
    "head": [
      "項目",
      "ニコン（Z6III）",
      "ソニー（α7S III）"
    ],
    "rows": [
      [
        "湿度",
        "60％を超える場所を避ける",
        "多湿になる場所を避ける。レンズにカビが発生することがある"
      ],
      [
        "温度",
        "50℃以上、−20℃以下の場所を避ける",
        "異常に高温・低温になる場所、直射日光の当たる場所、熱器具の近くを避ける"
      ],
      [
        "そのほかに避ける場所",
        "換気の悪い場所、防虫剤のある所、磁気や強い電磁波を出す機器の周辺、夏の車内",
        "炎天下や夏に窓を閉め切った車内"
      ],
      [
        "キャップ",
        "レンズを外して保管するときは、ボディーキャップを付ける",
        "保管時はレンズキャップを付ける"
      ],
      [
        "長期間使わないとき",
        "バッテリーを外し、乾燥剤と一緒に保管。月に一度を目安に操作する",
        "バッテリーを外し、湿度の低い涼しい場所で保管する"
      ]
    ]
  },
  {
    "h2": "バッテリーの保管方法",
    "lead": "本体とバッテリーは分けて保管します。充電の目安は、メーカーによって異なります。",
    "head": [
      "項目",
      "ニコン（Z6III）",
      "ソニー（α7S III）"
    ],
    "rows": [
      [
        "保管場所",
        "周囲の温度が15〜25℃くらいの乾燥した所",
        "湿度の低い涼しい場所"
      ],
      [
        "充電の目安",
        "少なくとも1年に1回、50％程度まで充電",
        "1年に1回程度、充電して本機で使い切る"
      ],
      [
        "端子",
        "端子カバーを付ける",
        "汚れは柔らかい布や綿棒などで軽く拭く"
      ]
    ]
  },
  {
    "h2": "保管に使う入れ物の選び方",
    "lead": "機材の量と、使う頻度に合わせて選びます。",
    "head": [
      "入れ物",
      "湿度の管理",
      "確認すること"
    ],
    "rows": [
      [
        "密閉できる袋・容器と乾燥剤",
        "乾燥剤が湿気を吸う",
        "乾燥剤は湿気を吸うと効力がなくなるため、ときどき交換する（ニコンの案内）"
      ],
      [
        "防湿庫",
        "オートクリーンドライは30〜50％の間で設定",
        "置き場所と電源、しまう機材の量"
      ],
      [
        "カメラバッグ",
        "湿度を調整する機能はない",
        "撮影後に湿気を含んだまま入れない。長期の保管は別の入れ物に移す"
      ]
    ],
    "note": "※ カメラバッグの欄は、一般的な構造にもとづく当サイトの整理です。"
  }
];

const SUMMARY = [
  "ニコンの Z6III の活用ガイドは、保管を避ける場所として、換気の悪い場所、湿度が60％を超える場所、温度が50℃以上または−20℃以下の場所を挙げています。",
  "長期間使わないときは、必ずバッテリーを取り出します。ニコンは、カメラをポリエチレン袋などに乾燥剤と一緒に入れる方法を示し、月に一度を目安にバッテリーを入れて操作することを勧めています。",
  "バッテリーは、ニコンが15〜25℃くらいの乾燥した所を勧め、少なくとも1年に1回、50％程度まで充電するよう案内しています。ソニーは、1年に1回程度充電して使い切り、本機から外して保管する方法を示しています。",
  "防湿庫を使う場合、東洋リビングのオートクリーンドライは、湿度を30〜50％の間で設定できます。"
];

const STEPS = [
  {
    "t": "電源を切り、メモリーカードとバッテリーを外す",
    "d": "ニコンは、バッテリーを取り出す前に電源がOFFになっていることを確認するよう案内しています。"
  },
  {
    "t": "ほこりを落とし、乾いた布で拭く",
    "d": "ブロアーでほこりや糸くずを払い、柔らかい乾いた布で軽く拭きます。海辺で使った後は、真水で湿らせた布で砂や塩を拭き取り、よく乾かします。"
  },
  {
    "t": "キャップを付ける",
    "d": "レンズを外した本体にはボディーキャップを、レンズには前後のキャップを付けます。"
  },
  {
    "t": "乾燥剤と一緒に入れるか、防湿庫にしまう",
    "d": "防虫剤のある押し入れやたんすには入れません。乾燥剤の交換時期を書いておくと、替え忘れを防げます。"
  },
  {
    "t": "月に一度を目安に取り出して動かす",
    "d": "バッテリーを入れ、シャッターやダイヤルを操作し、レンズを光にかざしてカビやくもりがないかを確認します。"
  }
];

const LINKS = [
  {
    "href": "/guide/cheki-film-hokan/",
    "t": "チェキのフィルムの保存方法",
    "d": "未使用フィルムと写真の保管・冷蔵・X線の注意"
  },
  {
    "href": "/guide/ketsuro/",
    "t": "カメラの結露対策",
    "d": "メーカー公式の防ぎ方と結露したときの対処"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "公式の手順とセンサー清掃サービスの料金"
  },
  {
    "href": "/broken/lens-kabi/",
    "t": "カビ・くもりのあるレンズの売却",
    "d": "症状の見分け方と申告方法"
  },
  {
    "href": "/guide/boushitsuko/",
    "t": "防湿庫の買取",
    "d": "買取実績17件の集計"
  },
  {
    "href": "/situation/katami-camera/",
    "t": "形見のカメラを残すか手放すか",
    "d": "使う・保管する・手放すの決め方"
  },
  {
    "href": "/guide/uru-mae/",
    "t": "カメラ・レンズを売る前の準備",
    "d": "付属品・データ・クリーニング"
  },
  {
    "href": "/guide/jumyou/",
    "t": "カメラの寿命",
    "d": "シャッターの耐久回数と修理対応期間"
  }
];

const FAQS = [
  {
    "q": "カメラの保管に適した湿度は何％ですか？",
    "a": "ニコンは、湿度が60％を超える場所での保管を避けるよう案内しています。防湿庫では、東洋リビングのオートクリーンドライが30〜50％の範囲で湿度を設定できます。"
  },
  {
    "q": "防湿庫がない場合はどう保管しますか？",
    "a": "ニコンの案内では、カメラをポリエチレン袋などに乾燥剤と一緒に入れておく方法が示されています。乾燥剤は湿気を吸うと効力がなくなるため、ときどき交換します。"
  },
  {
    "q": "バッテリーは満充電で保管してよいですか？",
    "a": "ニコンは、長期間保管する場合、少なくとも1年に1回、50％程度まで充電するよう案内しています。ソニーは、1年に1回程度充電して使い切ってから外し、保管する方法を示しています。お使いの機種の説明書に従ってください。"
  },
  {
    "q": "寒い場所から持ち帰ったカメラはすぐにしまえますか？",
    "a": "急な温度変化で、カメラの内外に水滴が付くことがあります。ニコンとソニーは、温度差のある場所へ移る前に袋に入れて密閉する方法を案内しています。結露した場合、ソニーは電源を切って約1時間置くよう案内しています。水滴がなくなり、乾いてからしまいます。"
  },
  {
    "q": "使わないカメラは保管と売却のどちらがよいですか？",
    "a": "使う予定があるかどうかで決めます。保管を続ける場合は、月に一度の動作確認と乾燥剤の交換が必要です。カビが発生すると、買取の条件や金額に影響することがあるため、使う予定がない機材は状態のよいうちに査定額を確認します。"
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

export default function GuideHokanPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの保管方法", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">STORAGE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの保管方法｜メーカーが示す湿度・温度の目安と、バッテリー・レンズをしまうときの手順
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラを使わない期間は、湿気によるカビと、入れたままのバッテリーの液もれに注意が必要です。ニコンとソニーの取扱説明書に記載された数値と手順をもとに、保管方法をご説明します。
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
          <h2 className="section-title mb-2">長期間しまう前の手順</h2>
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
          ※ 本ページの数値と手順は{CHECKED}時点の各公式ページの掲載をもとに整理したものです。保管の条件は機種によって異なります。お使いのカメラの取扱説明書もあわせてご確認ください。
        </p>
      </article>
    </>
  );
}
