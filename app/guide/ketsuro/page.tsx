import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { faqPageLd } from "@/components/JsonLd";
import { formatChecked } from "@/lib/companies";
import { SITE_NAME, SITE_URL, OPERATOR } from "@/lib/site";

const TITLE = "カメラの結露対策｜キヤノン・ニコン・ソニーの公式の防ぎ方と、結露したときの対処（約1時間置く）【2026年12月15日確認】";
const DESC = "カメラの結露を防ぐ方法と結露したときの対処を、キヤノン・ニコン・ソニーの使用説明書から整理しました。3社とも温度差のある場所へ移る前に袋に入れて密閉する方法を案内し、ソニーは結露したら電源を切って約1時間置くとしています。各社の仕様表の使用温度・湿度もまとめました。";
const PATH = "/guide/ketsuro/";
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
  },
  {
    "name": "キヤノン EOS R100 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/r100/spec"
  },
  {
    "name": "キヤノン EOS R8 仕様",
    "url": "https://personal.canon.jp/product/camera/eos/r8/spec"
  },
  {
    "name": "ニコン Z50II 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/mirrorless/z50_2/spec.html"
  },
  {
    "name": "ニコン Z6III 主な仕様",
    "url": "https://nij.nikon.com/products/lineup/mirrorless/z6_3/spec.html"
  }
];

const SECTIONS: { h2: string; lead: string; head: string[]; rows: string[][]; note?: string }[] = [
  {
    "h2": "メーカー3社の結露の防ぎ方と対処",
    "lead": "各社の使用説明書の「取り扱い上のご注意」などに書かれている内容です。",
    "head": [
      "メーカー（出典の機種）",
      "結露を防ぐ方法",
      "結露したときの対処"
    ],
    "rows": [
      [
        "キヤノン（EOS R100）",
        "寒いところから急に暑いところに移すときは、カメラをビニール袋に入れて袋の口を閉じ、周囲の温度になじませてから袋から取り出します。",
        "カメラを使用したり、レンズ・カード・バッテリーを取り外したりしないでください。電源をOFFにして、水滴が完全に消えるまで待ちます。水滴が消えても内部が低温のときは、周囲の温度になじむまで取り外さないよう案内しています。"
      ],
      [
        "ニコン（Z6III）",
        "温度差のある場所にカメラを持ち込むときは、あらかじめバッグやポリエチレン袋などに入れて密閉し、周囲の温度になじんだら袋から取り出します。",
        "寒い場所から暖かい場所、または暖かい場所から寒い場所に持ち込むと、カメラ内外に水滴が生じて故障の原因になるとしています。"
      ],
      [
        "ソニー（α7S III のヘルプガイド）",
        "寒い所から急に暖かい所に持ち込むときは、ビニール袋に入れて空気が入らないように密閉し、約1時間置いて移動先の温度になじんでから取り出します。",
        "電源を切り、結露がなくなるまで約1時間置いてから使います。レンズの内側に結露が残ったまま撮影すると、きれいな画像を記録できないとしています。"
      ]
    ],
    "note": "※ ニコンは、暖かい場所から寒い場所に持ち込む場合も水滴が生じるとしています。"
  },
  {
    "h2": "仕様表に載っている使用温度・湿度",
    "lead": "各社の仕様表の「動作環境」の欄です。使用できる温度と湿度の範囲が示されています。",
    "head": [
      "機種",
      "使用温度",
      "使用湿度"
    ],
    "rows": [
      [
        "キヤノン EOS R100",
        "0℃～＋40℃",
        "85％以下"
      ],
      [
        "キヤノン EOS R8",
        "0℃～＋40℃",
        "85％以下"
      ],
      [
        "ニコン Z50II",
        "0℃～40℃",
        "85％以下（結露しないこと）"
      ],
      [
        "ニコン Z6III",
        "−10℃～40℃",
        "85％以下（結露しないこと）"
      ]
    ],
    "note": "※ 使用温度・湿度は機種によって異なります。お使いの機種の仕様表をご確認ください。"
  }
];

const SUMMARY = [
  "結露は、カメラを寒い場所から急に暖かい場所へ持ち込んだときなどに、カメラの内部や外部に水滴が付く現象です。3社とも、結露したまま使うと故障の原因になるとしています。",
  "防ぎ方は3社とも共通で、移動の前にカメラをビニール袋（ニコンはバッグやポリエチレン袋など）に入れて密閉し、周囲の温度になじんでから取り出します。ソニーは約1時間置くよう案内しています。",
  "結露したときは、キヤノンは電源をOFFにして水滴が完全に消えるまで待ち、その間はレンズ・カード・バッテリーを取り外さないよう案内しています。ソニーは電源を切って約1時間置くとしています。",
  "各社の仕様表の使用湿度はいずれも85％以下で、ニコンは「結露しないこと」と付記しています。使用温度は、キヤノン EOS R100・EOS R8 とニコン Z50II が0〜40℃、ニコン Z6III が−10〜40℃です。"
];

const STEPS = [
  {
    "t": "室内に入る前に袋に入れる",
    "d": "寒い屋外から室内に入る前に、カメラをビニール袋などに入れて口を閉じます。3社とも、温度差のある場所へ移る前に密閉する方法を案内しています。"
  },
  {
    "t": "周囲の温度になじむまで待つ",
    "d": "袋に入れたまま、カメラが室温になじむまで置きます。ソニーは約1時間を目安としています。"
  },
  {
    "t": "結露したら電源を切って待つ",
    "d": "水滴が付いた場合は電源を切り、水滴が消えるまで使わずに待ちます。キヤノンは、その間にレンズ・カード・バッテリーを取り外さないよう案内しています。"
  },
  {
    "t": "しまう前に乾いていることを確かめる",
    "d": "結露が消えてから保管します。長期間保管する場合の湿度の目安は、当サイトの「カメラの保管方法」でご説明しています。"
  }
];

const LINKS = [
  {
    "href": "/guide/koshou-genin/",
    "t": "カメラの故障の原因",
    "d": "メーカーが挙げる衝撃・水・砂・結露・高温"
  },
  {
    "href": "/guide/hokan/",
    "t": "カメラの保管方法",
    "d": "メーカーが示す湿度・温度の目安"
  },
  {
    "href": "/guide/teire/",
    "t": "カメラ・レンズの手入れ方法",
    "d": "キヤノン・ニコンの公式手順"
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
    "href": "/broken/dengen-hairanai/",
    "t": "電源が入らないカメラの売却",
    "d": "故障と判断する前の確認事項"
  },
  {
    "href": "/guide/shuuri-hiyou/",
    "t": "カメラ・レンズの修理費用",
    "d": "公開料金の集計と見積もり"
  },
  {
    "href": "/guide/suibotsu/",
    "t": "カメラが水没したときの修理",
    "d": "メーカーの案内と見積もり・料金の扱い"
  }
];

const FAQS = [
  {
    "q": "カメラの結露はなぜ起きますか？",
    "a": "カメラを寒い場所から急に暖かい場所へ持ち込んだときなどに、カメラの内部や外部に水滴が付くためです。ニコンは、暖かい場所から寒い場所へ持ち込んだ場合も水滴が生じるとしています。"
  },
  {
    "q": "結露を防ぐにはどうすればよいですか？",
    "a": "キヤノン・ニコン・ソニーとも、温度差のある場所に移る前にカメラをビニール袋などに入れて密閉し、周囲の温度になじんでから取り出す方法を案内しています。ソニーは約1時間置くとしています。"
  },
  {
    "q": "結露したらどうすればよいですか？",
    "a": "電源を切り、水滴が消えるまで使わずに待ちます。ソニーは約1時間置くよう案内しています。キヤノンは、水滴が完全に消えるまでレンズ・カード・バッテリーを取り外さないよう案内しています。"
  },
  {
    "q": "結露したカメラはすぐに使えますか？",
    "a": "メーカーは、結露したまま使うと故障の原因になるとしています。ソニーは、レンズの内側に結露が残ったまま撮影すると、きれいな画像を記録できないとしています。"
  },
  {
    "q": "カメラは何度まで使えますか？",
    "a": "機種によって異なります。各社の仕様表では、キヤノン EOS R100・EOS R8 とニコン Z50II が0〜40℃、ニコン Z6III が−10〜40℃です。使用湿度はいずれも85％以下です。"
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

export default function GuideKetsuroPage() {
  return (
    <>
      <JsonLd data={articleLd} />
      <JsonLd data={faqPageLd(FAQS)} />
      <Breadcrumbs
        items={[
          { name: "ホーム", path: "/" },
          { name: "カメラの結露対策", path: PATH },
        ]}
      />
      <article className="mx-auto max-w-site px-4 py-10 md:py-14">
        <p className="kicker mb-3">CONDENSATION</p>
        <h1 className="max-w-4xl font-display text-2xl leading-relaxed text-steel-900 md:text-3xl md:leading-relaxed">
          カメラの結露対策｜メーカー公式の防ぎ方と、結露したときの対処
        </h1>
        <p className="mt-3 text-xs text-steel-500">
          更新日: <time dateTime={PAGE_DATE}>{formatChecked(PAGE_DATE)}</time>
        </p>
        <p className="mt-5 max-w-3xl text-sm leading-loose text-steel-600">
          寒い屋外から暖かい室内に入ったときなどに起きるカメラの結露について、キヤノン・ニコン・ソニーの公式の使用説明書に書かれている防ぎ方と、結露したときの対処を整理しました。各社の仕様表に載っている使用温度・湿度の範囲もまとめています。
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
          <h2 className="section-title mb-2">冬の撮影や持ち運びで結露を防ぐ手順</h2>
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
          ※ 本ページの内容は{CHECKED}時点の各公式ページの掲載をもとにしています。取り扱いの注意は機種によって異なることがあるため、お使いの機種の使用説明書をご確認ください。
        </p>
      </article>
    </>
  );
}
