import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <li className="flex items-center gap-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-medium text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden />
            <span>Home</span>
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.href} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
            {c.href.startsWith("/") && c.href !== "#" ? (
              <Link
                href={c.href}
                className="font-medium text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
              >
                {c.name}
              </Link>
            ) : (
              <a
                href={c.href}
                className="font-medium text-[#0c1e3c] transition-colors hover:text-[#fe4c1c]"
              >
                {c.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
