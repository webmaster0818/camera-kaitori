import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの故障の原因｜衝撃・水・砂・結露・高温などメーカーが挙げる注意点（キヤノン・ニコン・ソニー）【2026年12月15日確認】";
const DESC = "カメラが故障する原因として、キヤノン・ニコン・ソニーの使用説明書が挙げている項目（落下・衝撃、水、砂やほこり、結露、高温、強い光、バッテリーの扱い、保管環境）を整理しました。故障ではない表示の例と、故障したときの相談先もご説明します。";
const PATH = "/guide/koshou-genin/";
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
    "name": "キヤノン EOS R100 製品マニュアル「取り扱い上のご注意」",
    "url": "https://cam.start.canon/ja/C015/manual/html/UG-00_Before_0100.html"
  },
  {
    "name": "ニコン Z6III オンラインマニュアル「カメラとバッテリーの使用上のご注意」",
    "url": "https://onlinemanual.nikonimglib.com/z6III/ja/caring_for_the_camera_and_battery_cautions_394.html"
  },
  {
    "name": "ソニー ILCE-7SM3（α7S III）ヘルプガイド「使用上のご注意」",
    "url": "https://helpguide.sony.net/ilc/2410/v1/ja/contents/1001P_precautions.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "メーカーが挙げる故障の原因",
    "lead": "各社の使用説明書やヘルプガイドで、故障や破損の原因になると書かれている項目です。",
    "head": [
      "原因",
      "メーカーの記載（出典）"
    ],
    "rows": [
      [
        "落下・衝撃",
        "ニコンは、カメラやレンズを落としたりぶつけたりして強い衝撃や振動を加えると、破損したり精密に調整された部分に悪影響を及ぼすとしています（Z6III）。キヤノンも、精密機器のため落としたり衝撃を与えたりしないよう案内しています（EOS R100）。"
      ],
      [
        "水濡れ",
        "ニコンは、カメラ内部に水滴が入ると部品がさびつき、修理費用が高額になるだけでなく修理不能になることがあるとしています（Z6III）。ソニーは、防じん・防滴に配慮した構造でもほこりや水滴の浸入を完全に防ぐものではないとしています（α7S III）。"
      ],
      [
        "砂・ほこり・塩分",
        "ソニーは、海辺や砂地などで砂がかかると故障の原因になるばかりか修理できなくなることもあるとし、水・砂・ほこり・塩分などが残っていると故障の原因になるため使用後に清掃するよう案内しています（α7S III）。"
      ],
      [
        "結露（急激な温度変化）",
        "ニコンは、寒い場所から暖かい場所、または暖かい場所から寒い場所に持ち込むと、カメラ内外に水滴が生じて故障の原因となるとしています（Z6III）。ソニーは、結露した状態で使うと故障の原因になるとしています（α7S III）。"
      ],
      [
        "高温",
        "キヤノンは、直射日光下の車の中などは予想以上に高温になり、故障の原因になることがあるとしています（EOS R100）。ソニーは、炎天下や夏場の窓を閉め切った自動車内に放置すると変形したり故障したりすることがあるとしています（α7S III）。"
      ],
      [
        "太陽光・レーザーなどの強い光",
        "ニコンは、太陽などの高輝度被写体に向けて撮影したり放置したりすると、撮像素子の褪色、焼き付き、破損を起こすおそれがあるとしています（Z6III）。ソニーは、レーザーなどの光線をレンズに直接照射するとイメージセンサーが破損することがあるとしています（α7S III）。"
      ],
      [
        "電源が入った状態でのバッテリーの取り外し",
        "ニコンは、電源がONの状態でバッテリーやACアダプターを取り外すと故障の原因となるとしています（Z6III）。"
      ],
      [
        "電気接点の汚れ・腐食",
        "キヤノンは、電気接点に手で触ると腐食の原因になることがあり、腐食が生じると作動不良を起こすことがあるとしています（EOS R100）。"
      ],
      [
        "保管環境（湿気・カビ・バッテリーの液もれ）",
        "ニコンは、カビや故障などを防ぐため風通しのよい乾燥した場所に保管し、長期間使用しないときはバッテリーの液もれなどから保護するためにバッテリーを取り出すよう案内しています（Z6III）。キヤノンは、薬品を扱う場所はさび・腐食の原因になるため保管場所として避けるよう案内しています（EOS R100）。"
      ]
    ]
  },
  {
    "h2": "故障ではないとメーカーが明記している現象",
    "lead": "次の現象は、各社の使用説明書で故障ではないと書かれています。",
    "head": [
      "現象",
      "メーカーの記載（出典）"
    ],
    "rows": [
      [
        "モニターの画素欠け・点が消えない",
        "キヤノンは、0.01%以下の画素欠けや黒や赤などの点が現れたままになることがあるが故障ではないとしています（EOS R100）。ソニーも、黒い点や白・赤・青・緑の点が消えないことがあるが故障ではないとしています（α7S III）。"
      ],
      [
        "モニターの残像・低温や高温での表示",
        "キヤノンは、モニターを長時間点灯したままにしたときの残像は一時的なもので、低温下での表示反応の遅れや高温下で表示が黒くなる現象は、常温に戻れば正常に表示されるとしています（EOS R100）。"
      ],
      [
        "長時間の撮影でカメラが温かくなる",
        "キヤノンは、連続撮影や動画撮影を長時間行うとカメラの温度が高くなることがあるが故障ではないとしています（EOS R100）。ソニーも、使用中に本体とバッテリーが温かくなるが故障ではないとしています（α7S III）。"
      ]
    ]
  }
];

const SUMMARY = [
  "ニコンの使用説明書は、落下・衝撃、水濡れ、急激な温度変化（結露）、太陽などの強い光、電源が入った状態でのバッテリーの取り外しを、破損や故障の原因として挙げています。",
  "ソニーのヘルプガイドは、砂がかかると故障の原因になるばかりか修理できなくなることもあるとし、水・砂・ほこり・塩分などが残っていると故障の原因になるため使用後に清掃するよう案内しています。",
  "キヤノンの使用説明書は、直射日光下の車の中などは予想以上に高温になり故障の原因になることがあるとし、電気接点に手で触ると腐食して作動不良を起こすことがあるとしています。",
  "モニターの画素欠けや長時間の撮影でカメラが温かくなる現象は、キヤノン・ソニーの使用説明書で故障ではないと明記されています。"
];

const STEPS = [
  {
    "t": "落下と衝撃を防ぐ",
    "d": "ソニーは、落下防止のためにショルダーストラップを取り付けて使うよう案内しています。"
  },
  {
    "t": "使用後に水・砂・塩分を取り除く",
    "d": "ソニーは、水・砂・ほこり・塩分などが残っていると故障の原因になるため、使用後に汚れた場合は清掃するよう案内しています。"
  },
  {
    "t": "温度差のある場所では袋に入れてなじませる",
    "d": "キヤノンは、寒いところから急に暑いところに移すときは、カメラをビニール袋に入れて袋の口を閉じ、周囲の温度になじませてから取り出すよう案内しています。"
  },
  {
    "t": "長期間使わないときはバッテリーを取り出して保管する",
    "d": "ニコンは、長期間使用しないときはバッテリーを取り出し、風通しのよい乾燥した場所に保管するよう案内しています。"
  },
  {
    "t": "故障したときは修理窓口に相談する",
    "d": "キヤノンは、精密な回路が内蔵されているため自分で分解しないよう案内しています。故障したときは、メーカーの修理窓口に症状を伝えて見積もりを取ります。"
  }
];

const LINKS = [
  {
    "href": "/guide/rakka/",
    "t": "カメラを落としたときの修理",
    "d": "落下・液晶モニターの割れの見積もりと保証"
  },
  {
    "href": "/guide/suibotsu/",
    "t": "カメラが水没したときの修理",
    "d": "メーカーの案内と見積もり・料金の扱い"
  },
  {
    "href": "/guide/ketsuro/",
    "t": "カメラの結露対策",
    "d": "メーカー公式の防ぎ方と対処"
  },
  {
    "href": "/guide/hokan/",
    "t": "カメラの保管方法",
    "d": "メーカーが示す湿度・温度の目安"
  },
  {
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "シグマの公開料金の集計と見積もり"
  },
  {"href": "/guide/chindoushiki-lens/", "t": "沈胴式レンズとは", "d": "収納の仕組みと動作の確認点"}
];

const FAQS = [
  {
    "q": "カメラが故障する主な原因は何ですか？",
    "a": "ニコン・キヤノン・ソニーの使用説明書は、落下・衝撃、水濡れ、砂やほこり、結露、高温、太陽などの強い光、電源が入った状態でのバッテリーの取り外しなどを、故障の原因として挙げています。"
  },
  {
    "q": "車の中にカメラを置いても大丈夫ですか？",
    "a": "キヤノンは、直射日光下の車の中などは予想以上に高温になり、故障の原因になることがあるため放置しないよう案内しています。"
  },
  {
    "q": "モニターに消えない点があるのは故障ですか？",
    "a": "キヤノン・ソニーの使用説明書は、モニターの0.01%以下の画素欠けや点が消えない現象は故障ではないとしています。"
  },
  {
    "q": "カメラが熱くなるのは故障ですか？",
    "a": "キヤノンは、連続撮影や動画撮影を長時間行うとカメラの温度が高くなることがあるが故障ではないとしています。"
  },
  {
    "q": "故障したカメラは売れますか？",
    "a": "故障品やジャンク品を受け付ける買取店があります。受付の条件は店によって異なるため、当サイトの「壊れたカメラ・ジャンクを売る」のページで各社の記載を確認できます。"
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

export default function GuideKoshouGeninPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの故障の原因", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CAUSES OF FAILURE</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの故障の原因｜衝撃・水・砂・結露・高温などメーカーが挙げる注意点
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          カメラの故障の原因として、キヤノン・ニコン・ソニーの使用説明書やヘルプガイドが注意を促している項目を、原因の種類ごとに整理しました。故障ではないと明記されている現象の例と、故障したときの相談先もご説明します。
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
          <h2 className="section-title mb-2">故障を防ぐための手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。故障の診断や修理の可否は製品と状態によって異なるため、各社の修理窓口でご確認ください。
        </p>
      </article>
    </>
  );
}
