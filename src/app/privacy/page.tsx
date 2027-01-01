import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CTABand } from "@/components/Page";
import { CONTACT_EMAIL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy — How UNIFYX Handles Enquiry Data",
  description: "UNIFYX privacy policy: what enquiry data we collect, why, how it is stored securely, and your rights. Plain-English summary for website visitors and clients.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" crumb="Privacy Policy" title="Privacy Policy" intro="How UNIFYX collects, uses and protects information submitted through this website. Last updated: December 2026. If anything here is unclear, ask us before submitting." />
      <section className="py-14"><div className="container-x max-w-3xl space-y-9 leading-relaxed text-slate-300">
        <Block h="1. What we collect">
          <p>When you submit the project enquiry form, we collect the details you provide: your name, company, email address, phone number, business location, industry, the service you&apos;re interested in, a description of your business challenge, your estimated budget (optional) and preferred contact method.</p>
          <p>We also record basic, privacy-respecting website analytics (pages visited and timestamps) to understand which pages are useful. We do not sell analytics data and we do not use advertising trackers.</p>
        </Block>
        <Block h="2. Why we collect it">
          <p>Solely to respond to your enquiry, discuss your project, and — where you become a client — to deliver and support your system. We do not send marketing newsletters unless you explicitly ask for one.</p>
        </Block>
        <Block h="3. How it is stored">
          <p>Enquiries are stored in a secure database accessible only to authorised UNIFYX administrators. Access is protected by authentication and server-side authorisation. We never publish enquiry data, and we never expose database credentials in frontend code.</p>
        </Block>
        <Block h="4. Who we share it with">
          <p>No one, except: (a) email/messaging providers technically necessary to contact you (e.g. if you choose WhatsApp, that conversation happens on WhatsApp under its own terms); or (b) where required by law. We do not sell personal information.</p>
        </Block>
        <Block h="5. Cookies">
          <p>This site uses only strictly-necessary cookies: an encrypted session cookie for the administrator login. There are no advertising or tracking cookies for visitors.</p>
        </Block>
        <Block h="6. Your rights">
          <p>You may ask us at any time what personal information we hold about you, ask for it to be corrected, or ask for your enquiry record to be deleted. Contact us via the <Link href="/contact" className="text-cyanx underline">contact page</Link>{CONTACT_EMAIL ? <> or <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyanx underline">{CONTACT_EMAIL}</a></> : null} and we will action verified requests promptly.</p>
        </Block>
        <Block h="7. Changes to this policy">
          <p>We may update this policy as our systems evolve. Material changes will be reflected on this page with a revised date.</p>
        </Block>
      </div></section>
      <CTABand />
    </>
  );
}
function Block({ h, children }: { h: string; children: React.ReactNode }) {
  return <section><h2 className="font-display text-xl font-bold text-white">{h}</h2><div className="mt-3 space-y-3 text-[15.5px]">{children}</div></section>;
}
