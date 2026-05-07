import { Link } from "wouter";
import { SiteLayout } from "@/layouts/SiteLayout";
import { Seo } from "@/components/Seo";

export default function NotFound() {
  return (
    <SiteLayout>
      <Seo
        title="Page not found (404) | ARZA IT SOLUTIONS"
        description="The page you requested does not exist. Browse our IT services, portfolio, or contact ARZA IT SOLUTIONS."
        canonicalPath="/"
        noindex
      />
      <main className="container mx-auto px-4 py-32 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#fe4c1c]">
          404
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0c1e3c] md:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-lg text-slate-600">
          The URL may be outdated or mistyped. Use the navigation above or start
          from the home page.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex rounded-sm bg-[#0c1e3c] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#fe4c1c]"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="inline-flex rounded-sm border-2 border-[#0c1e3c] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-[#0c1e3c] hover:border-[#fe4c1c] hover:text-[#fe4c1c]"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex rounded-sm border-2 border-slate-200 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-[#0c1e3c] hover:border-[#fe4c1c]"
          >
            Contact
          </Link>
        </div>
      </main>
    </SiteLayout>
  );
}
