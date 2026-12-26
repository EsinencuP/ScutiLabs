import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ArrowRight } from "./icons";

/** The main offer: each row shows a visitor's step on the website and what it becomes in the CRM. */
export function WebsiteCrmOffer({ locale, offer }: { locale: Locale; offer: Dictionary["offer"] }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <p className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 text-sm text-white">
          <span aria-hidden="true" className="size-2 rounded-full bg-scuti" />
          {offer.badge}
        </p>
        <h2 id="offer-title" className="display h-page mt-6">
          {offer.title}
        </h2>
        <p className="lead mt-5 max-w-[44ch]">{offer.lead}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={`/${locale}/brief`} className="btn btn-primary">
            {offer.cta}
          </Link>
          <Link href={`/${locale}#clients`} className="btn btn-ghost">
            {offer.cases}
          </Link>
        </div>
        <p className="mt-5 max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-2">{offer.price}</p>
      </div>

      <div className="lg:col-span-7">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{offer.tableCaption}</caption>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="w-1/2 pb-4 pr-4 align-bottom font-normal">
                <span className="display h-block">{offer.site}</span>
              </th>
              <th scope="col" className="w-1/2 pb-4 pl-4 align-bottom font-normal md:pl-8">
                <span className="display h-block">{offer.crm}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {offer.rows.map((row) => (
              <tr key={row.site} className="border-b border-line align-top">
                <td className="py-5 pr-4 leading-snug text-ink-2">{row.site}</td>
                <td className="relative py-5 pl-4 font-medium leading-snug md:pl-8">
                  <ArrowRight className="absolute -left-2 top-[1.45rem] size-4 text-ink-3 md:left-0" />
                  {row.crm}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3 className="mt-8 font-medium">{offer.extrasTitle}</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {offer.extras.map((e) => (
            <li key={e} className="rounded-full bg-panel px-3 py-1 text-sm text-ink-2">
              {e}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
