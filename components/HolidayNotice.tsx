import type { Company } from "@/lib/companies";

/** 公式が告知している年末年始の休業・振込の締切（companies.json の holiday）。期間が過ぎたら holiday を削除する */
export default function HolidayNotice({ company }: { company: Company }) {
  const h = company.holiday;
  if (!h) return null;
  return (
    <section className="mt-6 max-w-3xl border border-steel-200 bg-chalk-warm p-5 md:p-6">
      <h2 className="font-display text-base text-steel-900 md:text-lg">{h.heading}</h2>
      <div className="mt-4 overflow-x-auto border border-chalk-line">
        <table className="spec-table">
          <tbody>
            {h.rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row" className="w-32 md:w-44">{r[0]}</th>
                <td>{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {h.note && <p className="mt-3 text-[13px] leading-loose text-steel-700">{h.note}</p>}
      <p className="mt-3 text-xs leading-relaxed text-steel-500">
        出典：
        {h.sources.map((src, i) => (
          <span key={src.url}>
            {i > 0 && "／"}
            <a href={src.url} rel="nofollow noopener" target="_blank" className="text-vermilion underline underline-offset-4">
              {src.label}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
