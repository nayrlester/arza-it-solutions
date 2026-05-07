import { useMemo } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { ARZA_LOGO } from "@/lib/branding";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function Cookie() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Cookie Policy — ARZA IT SOLUTIONS",
          description:
            "How ARZA IT SOLUTIONS uses cookies and similar technologies on its websites.",
          path: "/cookies",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookies" },
        ]),
      ]),
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo
        title="Cookie Policy | ARZA IT SOLUTIONS"
        description="Cookie Policy for ARZA IT SOLUTIONS — types of cookies, purposes, retention, and how to manage preferences."
        canonicalPath="/cookies"
        jsonLdSerialized={jsonLdSerialized}
      />
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Link
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>

            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              Legal
            </p>
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Cookie Policy
            </h1>
            <p className="mb-12 text-sm text-slate-500">
              Last updated: May 8, 2026
            </p>

            <div className="prose prose-invert prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:text-white prose-p:text-slate-400 prose-p:leading-relaxed prose-li:text-slate-400 prose-strong:text-slate-200 prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
              <p>
                This Cookie Policy explains how ARZA IT SOLUTIONS
                (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or
                &quot;our&quot;) uses cookies and similar technologies when you
                visit <a href={SITE_URL}>{SITE_URL}</a> (the &quot;Site&quot;).
                It should be read together with our{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                , which describes how we handle personal data more broadly.
              </p>

              <h2>1. What are cookies?</h2>
              <p>
                Cookies are small text files stored on your device when you visit
                a website. They help the site function, remember preferences,
                measure performance, and (where allowed) support marketing.
                Similar technologies include local storage, session storage, pixels,
                and scripts with comparable purposes.
              </p>

              <h2>2. How we use cookies</h2>
              <p>We use cookies and similar technologies to:</p>
              <ul>
                <li>
                  <strong>Operate the Site:</strong> security, load balancing,
                  form submissions, and remembering choices you make (such as
                  language or cookie consent where we offer it).
                </li>
                <li>
                  <strong>Understand usage:</strong> aggregated statistics on
                  pages viewed, referrals, and technical errors — to improve
                  content and performance.
                </li>
                <li>
                  <strong>Support communications:</strong> if you arrive from a
                  campaign link, we may use cookies to attribute visits in line
                  with our privacy notices and applicable law.
                </li>
              </ul>

              <h2>3. Types of cookies we may use</h2>
              <p>
                The exact cookies on the Site may change over time. In general we
                categorize them as follows:
              </p>
              <ul>
                <li>
                  <strong>Strictly necessary:</strong> required for the Site to
                  work (for example, security, network management, or
                  consent storage). These do not require consent in many
                  jurisdictions, but you can still block them via your browser
                  (which may break some features).
                </li>
                <li>
                  <strong>Functional:</strong> remember preferences and improve
                  your experience.
                </li>
                <li>
                  <strong>Analytics / performance:</strong> help us understand
                  how the Site is used. We aim to use these in a privacy-conscious
                  way (for example, aggregated or anonymized data where
                  possible).
                </li>
                <li>
                  <strong>Marketing (if ever used):</strong> to deliver or
                  measure advertising relevance. We will only deploy these where
                  required by law after appropriate consent or legitimate
                  interest assessment.
                </li>
              </ul>

              <h2>4. Third parties</h2>
              <p>
                Some cookies are set by service providers who assist us — for
                example hosting, analytics, or embedded content. Those providers
                process information in accordance with their own policies and our
                agreements with them. We encourage you to review their privacy and
                cookie notices if you interact with their services through our
                Site.
              </p>

              <h2>5. Retention</h2>
              <p>
                Session cookies expire when you close your browser. Persistent
                cookies remain for a defined period (from days to months) depending
                on their purpose. You can clear cookies at any time through your
                browser settings.
              </p>

              <h2>6. Your choices</h2>
              <p>You can control cookies by:</p>
              <ul>
                <li>
                  Adjusting your browser settings to block or delete cookies.
                </li>
                <li>
                  Using industry opt-out tools where available (for certain
                  advertising cookies, depending on region).
                </li>
                <li>
                  Contacting us if our Site offers a consent tool and you wish to
                  change your preferences.
                </li>
              </ul>
              <p>
                Blocking all cookies may affect Site functionality. For more on
                how we use information collected via cookies, see our{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>

              <h2>7. Changes to this policy</h2>
              <p>
                We may update this Cookie Policy to reflect changes to our
                practices or legal requirements. The &quot;Last updated&quot;
                date at the top will be revised when we post a new version.
                Material changes may also be highlighted on the Site where
                appropriate.
              </p>

              <h2>8. Contact us</h2>
              <p>
                If you have questions about our use of cookies, contact us at:
              </p>
              <ul>
                <li>
                  Email:{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
                </li>
                <li>
                  Website: <a href={SITE_URL}>{SITE_URL}</a>
                </li>
              </ul>
            </div>

            <div className="mt-12 flex flex-wrap gap-4 text-sm">
              <Link
                href="/privacy"
                className="font-medium text-primary hover:underline"
              >
                Privacy Policy →
              </Link>
              <Link
                href="/terms"
                className="font-medium text-primary hover:underline"
              >
                Terms of Service →
              </Link>
            </div>

            <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <img
                src={ARZA_LOGO}
                alt="ARZA IT SOLUTIONS"
                className="mb-4 h-8 w-auto object-contain object-left opacity-90"
                width={140}
                height={32}
                decoding="async"
              />
              <p className="text-xs text-slate-500">
                This Cookie Policy is for general information and does not
                constitute legal advice. Have qualified counsel review it for your
                situation.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
