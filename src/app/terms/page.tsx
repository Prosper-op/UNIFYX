import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CTABand } from "@/components/Page";
import { CONTACT_EMAIL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service — Using the UNIFYX Website",
  description: "UNIFYX website terms of service: acceptable use, project enquiry terms, intellectual property and limitation of liability.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" crumb="Terms of Service" title="Terms of Service" intro="The terms governing your use of this website. Last updated: December 2026. Project engagements themselves are governed by a separate written agreement agreed before any work begins." />
      <section className="py-14"><div className="container-x max-w-3xl space-y-9 leading-relaxed text-slate-300">
        <Block h="1. About this website">
          <p>This website is operated by UNIFYX, a Zimbabwean technology company. Content describes our services and selected work. Project examples marked as &ldquo;Demonstration system&rdquo; are demonstrations, not commissioned client deployments, and figures shown in interface previews are illustrative demonstration data.</p>
        </Block>
        <Block h="2. Project enquiries">
          <p>Submitting an enquiry does not create a contract, an obligation to purchase, or a commitment by either party. Any engagement begins only when scope, deliverables, timelines and fees are agreed in writing. Budget ranges selected on the enquiry form are indicative only and do not constitute a quotation.</p>
        </Block>
        <Block h="3. Acceptable use">
          <p>You agree not to misuse this website, attempt to gain unauthorised access to the administration area or database, submit false enquiries, or interfere with the site&apos;s operation. Security controls (authentication, rate limiting, validation) enforce these terms.</p>
        </Block>
        <Block h="4. Intellectual property">
          <p>The UNIFYX name, brand and original website content are owned by UNIFYX. Client system names shown in our work section belong to their respective owners and are referenced descriptively. You may not reproduce site content for commercial purposes without permission.</p>
        </Block>
        <Block h="5. Accuracy">
          <p>We work hard to keep service descriptions and capabilities accurate. We do not publish invented client names, testimonials, awards or quantified results. If you spot an error, please tell us via the <Link href="/contact" className="text-cyanx underline">contact page</Link>{CONTACT_EMAIL ? <> or <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyanx underline">{CONTACT_EMAIL}</a></> : null}.</p>
        </Block>
        <Block h="6. Liability">
          <p>This website is provided &ldquo;as is&rdquo; for information purposes. To the extent permitted by applicable law, UNIFYX is not liable for losses arising from reliance on website content or from interruptions beyond our reasonable control. Nothing here limits liability that cannot legally be limited.</p>
        </Block>
        <Block h="7. Governing law">
          <p>These terms are governed by the laws of Zimbabwe. Questions about these terms: use the <Link href="/contact" className="text-cyanx underline">contact page</Link>.</p>
        </Block>
      </div></section>
      <CTABand />
    </>
  );
}
function Block({ h, children }: { h: string; children: React.ReactNode }) {
  return <section><h2 className="font-display text-xl font-bold text-white">{h}</h2><div className="mt-3 space-y-3 text-[15.5px]">{children}</div></section>;
}
