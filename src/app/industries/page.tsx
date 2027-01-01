import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import { Icon } from "@/components/ui";
import { PageHero, CTABand, ListBlock } from "@/components/Page";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries We Serve — Fuel, Agriculture, Retail, Automotive, Education Software Zimbabwe",
  description: "UNIFYX builds industry-specific business systems: fuel station management software, farm & irrigation monitoring, retail stock systems, repair job-card systems and education administration — for Zimbabwean businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Industries" crumb="Industries"
        title="Systems that understand your industry's day-to-day reality"
        intro="A fuel station reconciles shifts; a farm thinks in seasons; a workshop thinks in job cards. We design around the operational challenges your industry actually faces." />
      <section className="py-16 sm:py-20">
        <div className="container-x space-y-10">
          {INDUSTRIES.map((ind) => (
            <Reveal key={ind.slug}>
              <article id={ind.slug} className="card scroll-mt-28 p-7 sm:p-9">
                <div className="flex flex-wrap items-start gap-4">
                  <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-cyanx/10 text-cyanx" style={{ height: 52, width: 52 }}><Icon name={ind.icon} size={26} /></span>
                  <div className="min-w-[220px] flex-1">
                    <h2 className="font-display text-2xl font-extrabold">{ind.title}</h2>
                    <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-muted">{ind.summary}</p>
                  </div>
                  <Link href={`/contact?industry=${encodeURIComponent(ind.title)}`} className="btn-secondary !px-5 !py-2.5 text-sm">Discuss Your Operation <Icon name="arrow" size={15} /></Link>
                </div>
                <div className="mt-8 grid gap-7 border-t border-line pt-7 md:grid-cols-2">
                  <ListBlock title="Operational challenges we see" items={ind.challenges} />
                  <ListBlock title={`How UNIFYX helps ${ind.title.toLowerCase()}`} items={ind.solutions} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTABand title="Your industry isn't listed? Talk to us anyway." text="If your business runs on processes, records and people, a custom system can probably help — we'll tell you honestly if it can't." />
    </>
  );
}
