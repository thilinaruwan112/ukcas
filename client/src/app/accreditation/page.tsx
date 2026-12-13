import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { PageIntro, ScopeNotice, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Institutional Accreditation',
  description: 'UKCAS Institutional Accreditation is a private institutional assessment scheme supporting education and training providers in reviewing and improving their educational practices.',
};

const areas = [
  "Institutional governance and administration",
  "Curriculum and programme structure",
  "Teaching and learning practices",
  "Academic staff and resources",
  "Student support services",
  "Assessment and certification procedures",
  "Quality assurance and continuous improvement",
];

const steps = [
  "Submit an application.",
  "Provide supporting institutional documents.",
  "Undergo a quality assessment.",
  "Receive assessment feedback.",
  "Obtain accreditation upon meeting the applicable UKCAS criteria.",
  "Maintain compliance with renewal requirements.",
];

export default function AccreditationPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow="A Structured Approach to Educational Quality" title="UKCAS Institutional Accreditation">
          UKCAS Institutional Accreditation is a private institutional assessment scheme designed to support education and training providers in reviewing and improving their educational practices.
        </PageIntro>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline">Assessment Areas</h2>
          <BulletList items={areas} />
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline">Accreditation Process</h2>
          <ol className="space-y-3">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-lg border bg-card p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <ScopeNotice title="Scope of Accreditation">
          <p>
            UKCAS accreditation reflects an institution&apos;s assessment against the UKCAS private quality assurance framework. It does not constitute government accreditation, statutory approval or recognition by a national qualifications regulator.
          </p>
        </ScopeNotice>

        <div className="text-center">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/registration">Apply for Accreditation</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
