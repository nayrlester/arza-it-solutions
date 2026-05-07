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

export default function Privacy() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Privacy Policy — ARZA IT SOLUTIONS",
          description:
            "How ARZA IT SOLUTIONS collects, uses, and protects personal data.",
          path: "/privacy",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]),
      ]),
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo
        title="Privacy Policy | ARZA IT SOLUTIONS"
        description="Privacy Policy for ARZA IT SOLUTIONS — data collection, cookies, retention, international transfers, and your rights."
        canonicalPath="/privacy"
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
              Privacy Policy
            </h1>
            <p className="mb-12 text-sm text-slate-500">
              Last updated: May 8, 2026
            </p>

            <div className="prose prose-invert prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:text-white prose-p:text-slate-400 prose-p:leading-relaxed prose-li:text-slate-400 prose-strong:text-slate-200 prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
              <p>
                ARZA IT SOLUTIONS (&quot;Company,&quot; &quot;we,&quot;
                &quot;us,&quot; or &quot;our&quot;) respects your privacy. This
                Privacy Policy describes how we collect, use, disclose, and
                safeguard information when you visit our website{" "}
                <a href={SITE_URL}>{SITE_URL}</a> (the &quot;Service&quot;) or
                otherwise interact with us in connection with our technology
                services. It is adapted from a standard commercial privacy
                structure and tailored to our business.
              </p>

              <h2>Your privacy choices</h2>
              <p>
                Where applicable law requires consent for certain processing
                (for example, non-essential cookies or marketing communications),
                we will request it in a clear manner. You may withdraw consent or
                update preferences by contacting us using the details in{" "}
                <strong>Contact Us</strong> below. We do not sell your personal
                information for monetary consideration.
              </p>

              <h2>1. Information we collect</h2>
              <p>Depending on how you interact with us, we may collect:</p>
              <ul>
                <li>
                  <strong>Identity and contact data:</strong> Name, email
                  address, phone number, company name, job title, and similar
                  details you submit via contact forms, email, or meetings.
                </li>
                <li>
                  <strong>Account or project data:</strong> If you become a
                  client, credentials, billing contacts, and materials you
                  provide under a contract or statement of work.
                </li>
                <li>
                  <strong>Usage data:</strong> Pages viewed, approximate region
                  derived from IP address, referring URLs, and interactions with
                  our website (for example, link clicks and time on page).
                </li>
                <li>
                  <strong>Device and technical data:</strong> Browser type,
                  operating system, device type, and similar technical
                  identifiers supplied by your device or browser.
                </li>
                <li>
                  <strong>Communications:</strong> Records of correspondence when
                  you email or message us, including support or sales inquiries.
                </li>
                <li>
                  <strong>Cookies and similar technologies:</strong> Data
                  collected through cookies, pixels, or local storage as
                  described in the <strong>Cookies &amp; tracking</strong>{" "}
                  section.
                </li>
              </ul>
              <p>
                We do not operate a consumer video or social feed product. We do
                not ask you to upload personal photos or videos through this
                website unless specifically agreed in a project context.
              </p>

              <h2>2. How we use your information</h2>
              <p>We use personal information to:</p>
              <ul>
                <li>Respond to inquiries and provide information about our services.</li>
                <li>
                  Negotiate, perform, and manage contracts and deliverables for
                  clients.
                </li>
                <li>
                  Operate, maintain, and improve our website, security, and
                  internal operations.
                </li>
                <li>
                  Send administrative messages, updates about our relationship,
                  or (where permitted) marketing you can opt out of.
                </li>
                <li>
                  Analyze aggregated or de-identified usage to understand
                  interest in our services and improve content.
                </li>
                <li>
                  Comply with law, enforce our terms, and protect rights, safety,
                  and property.
                </li>
              </ul>

              <h2>3. Legal bases (where applicable)</h2>
              <p>
                If you are in the European Economic Area, the United Kingdom, or
                similar jurisdictions, we rely on one or more of:{" "}
                <strong>contract</strong> (to take steps at your request or
                perform an agreement), <strong>legitimate interests</strong>{" "}
                (for example, securing our website and understanding aggregate
                use), <strong>consent</strong> (where required for cookies or
                marketing), and <strong>legal obligation</strong>.
              </p>

              <h2>4. Sharing and disclosure</h2>
              <p>We may share information with:</p>
              <ul>
                <li>
                  <strong>Service providers</strong> who host our site, send
                  email, provide analytics, or support IT security, bound by
                  confidentiality and processing terms.
                </li>
                <li>
                  <strong>Professional advisers</strong> such as lawyers or
                  accountants where necessary.
                </li>
                <li>
                  <strong>Authorities</strong> when required by law or to protect
                  legal rights.
                </li>
                <li>
                  <strong>Business transfers</strong> in connection with a merger,
                  acquisition, or asset sale, subject to appropriate notices.
                </li>
              </ul>

              <h2>5. Cookies &amp; tracking</h2>
              <p>
                We use cookies and similar technologies to remember preferences,
                maintain session security, measure site performance, and (if
                enabled) analytics. You can control cookies through your browser
                settings. Blocking essential cookies may affect site functionality.
                For advertising cookies, we will honor applicable opt-out
                mechanisms where required.
              </p>

              <h2>6. Your rights</h2>
              <p>
                Depending on your location, you may have rights to: access,
                correct, or delete your personal data; restrict or object to
                certain processing; data portability; and withdraw consent where
                processing is consent-based. You may also have the right to lodge
                a complaint with a supervisory authority. To exercise rights,
                contact us using the information below. We may need to verify your
                identity before fulfilling a request.
              </p>

              <h2>7. Data retention</h2>
              <p>
                We retain personal information only as long as necessary for the
                purposes described, including satisfying legal, accounting, or
                reporting requirements. Retention periods vary by context; for
                example, marketing contacts until you unsubscribe, and client
                records in line with contracts and law.
              </p>

              <h2>8. Changes to this policy</h2>
              <p>
                We may update this Privacy Policy from time to time. The
                &quot;Last updated&quot; date at the top reflects the most recent
                revision. Material changes may be communicated by posting on this
                page or other reasonable means. Please review this policy
                periodically.
              </p>

              <h2>9. Contact us</h2>
              <p>
                If you have questions or concerns about this Privacy Policy or
                our data practices, contact us at:
              </p>
              <ul>
                <li>
                  Email:{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{" "}
                </li>
                <li>
                  Website: <a href={SITE_URL}>{SITE_URL}</a>
                </li>
              </ul>

              <h2>10. Children&apos;s privacy</h2>
              <p>
                Our Service is not directed to children under 13 (or the minimum
                age required in your jurisdiction), and we do not knowingly
                collect personal information from children. If you believe we have
                collected such information, please contact us and we will take
                appropriate steps to delete it.
              </p>

              <h2>11. International data transfers</h2>
              <p>
                We may process and store information in the United Arab Emirates,
                the Philippines, and other countries where we or our providers
                operate. If we transfer personal data across borders, we implement
                appropriate safeguards as required by applicable law (such as
                contractual clauses or adequacy decisions).
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-4 text-sm">
              <Link
                href="/terms"
                className="font-medium text-primary hover:underline"
              >
                Terms of Service →
              </Link>
              <Link
                href="/cookies"
                className="font-medium text-primary hover:underline"
              >
                Cookie Policy →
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
                This Privacy Policy is for general information and does not
                constitute legal advice. Have qualified counsel review it for
                your situation.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
