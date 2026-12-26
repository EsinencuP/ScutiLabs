import Image from "next/image";
import type { Client } from "@/content/clients";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ExternalLink, StatusBadge } from "./ui";

function Built({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="border-b border-ink pb-4 text-lg font-medium">{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item} className="border-b border-line-2 py-4 leading-snug text-ink-2 last:border-b-0">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A real client: the partner's logo and story first, then what was built on each side. */
export function ClientCase({ client, locale, t }: { client: Client; locale: Locale; t: Dictionary }) {
  const c = client.text[locale];
  return (
    <article className="grid gap-x-3 rounded-[1.75rem] bg-white p-3 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex h-52 items-center justify-center rounded-[1.25rem] bg-panel p-8 md:h-60">
          <Image src={client.logo} alt="" sizes="18rem" className="max-h-full w-auto max-w-[min(100%,18rem)] object-contain" />
        </div>
        <div className="px-3 pt-6 lg:pb-5 lg:pr-6">
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-2">
            <StatusBadge status={client.status} label={t.status[client.status]} />
            <span>{c.origin}</span>
          </div>
          <h3 className="display h-section mt-5">{c.name}</h3>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-2">{c.about}</p>
          {client.url && (
            <ExternalLink href={client.url.href} hint={t.projectPage.external} className="btn btn-ghost mt-6">
              {client.url.label}
            </ExternalLink>
          )}
        </div>
      </div>
      <div className="grid content-start gap-8 px-3 pb-5 pt-10 sm:grid-cols-2 md:px-6 lg:col-span-7 lg:py-8">
        <Built title={t.clients.site} items={c.site} />
        <Built title={t.clients.system} items={c.system} />
      </div>
    </article>
  );
}
