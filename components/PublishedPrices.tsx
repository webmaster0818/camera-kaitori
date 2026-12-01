import Link from "next/link";

/**
 * 各社が公式サイトに公開している金額（買取実績・買取上限価格・目安など）を、
 * 公式の表記の種類と日付をそのまま並べる表。当サイトで相場を算出・推定した値は入れない。
 */
export interface PublishedPriceRow {
  /** 掲載社名（公式の表記） */
  company: string;
  /** 当サイトの業者ページ（あれば） */
  href?: string;
  /** 公式に載っている商品名（表記どおり。長いものは型番部分を省略しない範囲で抜粋） */
  item: string;
  /** 公式の値の種類（「買取相場」の目安・買取上限価格・買取実績 など。公式の呼び方のまま） */
  kind: string;
  /** 公式に載っている金額（表記どおり） */
  value: string;
  /** 実績の買取日、価格表の更新日など公式に載っている日付。無ければ「日付の記載なし」 */
  date: string;
}

export default function PublishedPrices({
  rows,
  checkedLabel,
  note,
}: {
  rows: PublishedPriceRow[];
  checkedLabel: string;
  note?: string;
}) {
  return (
    <>
      <div className="overflow-x-auto border border-chalk-line">
        <table className="spec-table">
          <thead>
            <tr>
              <th className="w-32 md:w-40">掲載社</th>
              <th>公式に載っている商品名</th>
              <th>公式の値の種類</th>
              <th>金額（公式の表記）</th>
              <th>公式に載っている日付</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.company}-${r.item}-${r.value}`}>
                <th>
                  {r.href ? (
                    <Link href={r.href} className="underline underline-offset-4 hover:text-vermilion">
                      {r.company}
                    </Link>
                  ) : (
                    r.company
                  )}
                </th>
                <td className="text-[13px]">{r.item}</td>
                <td className="text-[13px]">{r.kind}</td>
                <td className="text-[13px] whitespace-nowrap">{r.value}</td>
                <td className="text-[13px]">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-loose text-steel-500">
        ※ 横にスクロールできます。金額はいずれも各社の公式サイトに載っている値を{checkedLabel}に書き写したもので、当サイトが算出した相場ではありません。「買取実績」はその個体の状態と買取日の時点の金額、「買取上限価格」「買取相場」の目安は状態が良く付属品がそろった個体を前提とした上限側の値で、実際の買取額を約束するものではありません。
        {note ? ` ${note}` : ""}
      </p>
    </>
  );
}
