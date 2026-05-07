import { useMemo } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { ARZA_LOGO } from "@/lib/branding";
import { HELLO_EMAIL, SITE_URL } from "@/lib/constants";
import {
  breadcrumbSchema,
  serializeRouteJsonLd,
  webPageSchema,
} from "@/lib/seo";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
  const jsonLdSerialized = useMemo(
    () =>
      serializeRouteJsonLd([
        webPageSchema({
          name: "Terms of Service — ARZA IT SOLUTIONS",
          description:
            "Legal terms for using ARZA IT SOLUTIONS websites, content, and professional services.",
          path: "/terms",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ]),
      ]),
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo
        title="Terms of Service | ARZA IT SOLUTIONS"
        description="Terms of Service for ARZA IT SOLUTIONS — rules for using our website, intellectual property, engagements, and liability limitations."
        canonicalPath="/terms"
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
              Terms of Service
            </h1>
            <p className="mb-12 text-sm text-slate-500">
              Last updated: May 8, 2026
            </p>

            <div className="prose prose-invert prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:text-white prose-p:text-slate-400 prose-p:leading-relaxed prose-li:text-slate-400 prose-strong:text-slate-200 prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
              <h2>Interpretation and Definitions</h2>
              <h3>Interpretation</h3>
              <p>
                Words with the initial letter capitalized have meanings defined
                under the following conditions. The following definitions apply
                whether they appear in singular or plural.
              </p>

              <h3>Definitions</h3>
              <ul>
                <li>
                  <strong>Affiliate</strong> means an entity that controls, is
                  controlled by, or is under common control with a party, where
                  &quot;control&quot; means ownership of 50% or more of the
                  shares, equity interest, or other securities entitled to vote
                  for election of directors or other managing authority.
                </li>
                <li>
                  <strong>Company</strong> (referred to as &quot;the
                  Company,&quot; &quot;We,&quot; &quot;Us,&quot; or
                  &quot;Our&quot;) refers to <strong>ARZA IT SOLUTIONS</strong>.
                </li>
                <li>
                  <strong>Country</strong> refers to the <strong>United Arab Emirates</strong>.
                </li>
                <li>
                  <strong>Service</strong> refers to the Website and any related
                  information, communication, or engagement channels We make
                  available.
                </li>
                <li>
                  <strong>Terms and Conditions</strong> mean these Terms of
                  Service that form the entire agreement between You and the
                  Company regarding use of the Service.
                </li>
                <li>
                  <strong>Third-Party Social Media Service</strong> means any
                  services or content (including data, information, products, or
                  services) provided by a third party that may appear on or be
                  linked from the Service.
                </li>
                <li>
                  <strong>Website</strong> refers to ARZA IT SOLUTIONS,
                  accessible from{" "}
                  <a href={SITE_URL}>{SITE_URL}</a> and related subdomains We
                  operate.
                </li>
                <li>
                  <strong>You</strong> means the individual accessing or using
                  the Service, or the company or other legal entity on behalf of
                  which such individual is accessing or using the Service, as
                  applicable.
                </li>
                <li>
                  <strong>Client Materials</strong> means specifications,
                  content, data, credentials, trademarks, or other materials You
                  provide to Us in connection with professional services, if any.
                </li>
              </ul>

              <h2>Acknowledgement</h2>
              <p>
                These Terms govern Your use of the Service and the agreement
                that operates between You and the Company. By accessing or using
                the Service, You agree to be bound by these Terms. If You
                disagree with any part of these Terms, You may not access the
                Service. You represent that You are over the age of 18. Your
                access to and use of the Service is also conditioned on Your
                acceptance of and compliance with Our Privacy Policy (when
                published on the Website).
              </p>

              <h2>Use of the Website and Communications</h2>
              <h3>Permitted use</h3>
              <p>
                You may use the Website to learn about Our services, contact Us,
                and engage in good-faith business inquiries. You agree not to use
                the Service: (a) in any way that violates applicable law; (b) to
                transmit malware, spam, or harmful code; (c) to attempt
                unauthorized access to Our systems or third-party systems; (d) to
                scrape or harvest data in a manner that burdens the Service; or
                (e) to impersonate the Company or any person or entity.
              </p>

              <h3>Professional services</h3>
              <p>
                Any custom software development, consulting, cloud, or other
                professional services are subject to a separate written
                statement of work, order form, or master services agreement.
                These Terms govern the Website only unless expressly incorporated
                by reference in such an agreement.
              </p>

              <h3>Client content and intellectual property</h3>
              <p>
                You retain ownership of Client Materials You provide. You grant
                Us a limited license to use Client Materials solely to evaluate
                or perform agreed services. Unless otherwise agreed in writing, We
                retain ownership of Our pre-existing tools, methodologies, and
                general know-how. Deliverables and IP ownership for paid
                engagements are defined only in a signed contract between the
                parties.
              </p>

              <h2>Links to Other Websites</h2>
              <p>
                Our Service may contain links to third-party websites or
                services that are not owned or controlled by the Company. The
                Company has no control over, and assumes no responsibility for,
                the content, privacy policies, or practices of any third-party
                websites or services. You acknowledge and agree that the
                Company shall not be responsible or liable for any damage or loss
                caused by Your use of any such content or services.
              </p>

              <h2>Termination</h2>
              <p>
                We may terminate or suspend Your access immediately, without
                prior notice, for conduct that We believe violates these Terms,
                is harmful to other users, Us, or third parties, or for other
                legitimate reasons including security or legal compliance.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, in no event
                shall the Company or its suppliers be liable for any special,
                incidental, indirect, or consequential damages (including loss
                of profits, data, or goodwill) arising out of or in connection
                with Your use of the Service or these Terms. In any case, the
                Company&apos;s aggregate liability arising from these Terms or
                the Service shall be limited to the greater of amounts You paid
                to the Company for the specific matter giving rise to the claim
                in the twelve (12) months preceding the claim, or{" "}
                <strong>one hundred U.S. dollars (USD $100)</strong>, except
                where limitation is prohibited by law.
              </p>

              <h2>&quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer</h2>
              <p>
                The Service is provided to You &quot;AS IS&quot; and &quot;AS
                AVAILABLE&quot; with all faults and defects without warranty of
                any kind. To the maximum extent permitted under applicable law,
                the Company, on its own behalf and on behalf of its Affiliates
                and licensors, expressly disclaims all warranties, whether
                express, implied, statutory, or otherwise, including implied
                warranties of merchantability, fitness for a particular purpose,
                title, and non-infringement. We do not warrant that the Service
                will meet Your requirements, achieve any particular result, or be
                error-free or uninterrupted.
              </p>

              <h2>Governing Law</h2>
              <p>
                The laws of the Country, excluding its conflicts of law rules,
                shall govern these Terms and Your use of the Service. Your use
                of the Service may also be subject to other local, national, or
                international laws.
              </p>

              <h2>Changes to These Terms</h2>
              <p>
                We reserve the right to modify or replace these Terms at any
                time. If a revision is material, We will make reasonable efforts
                to provide notice (for example, by posting on the Website).
                Continued use of the Service after changes become effective
                constitutes acceptance of the revised Terms.
              </p>

              <h2>Contact Us</h2>
              <p>
                If You have questions about these Terms, please contact Us:
              </p>
              <ul>
                <li>
                  By email:{" "}
                  <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>
                </li>
                <li>
                  Website:{" "}
                  <a href={SITE_URL}>{SITE_URL}</a>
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
                These Terms are adapted for ARZA IT SOLUTIONS from a standard
                structure. They do not constitute legal advice. Have qualified
                counsel review before reliance.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
