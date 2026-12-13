import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { PageIntro, ScopeNotice, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Certification Services',
  description: 'UKCAS provides certification services for eligible educational and training programmes delivered through approved partnership arrangements.',
};

const solutions = [
  "Certificate of Completion",
  "Certificate of Achievement",
  "Certificate of Participation",
  "Joint Certification",
  "Digital Certificate Verification",
];

export default function CertificationPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow="Supporting Transparent and Verifiable Learning Records" title="Certification Services">
          UKCAS provides certification services for eligible educational and training programmes delivered through approved partnership arrangements.
        </PageIntro>

        <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
          Certificates may be issued to learners who have successfully fulfilled the relevant programme requirements, subject to verified records and agreed certification procedures.
        </p>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline">Our Certification Solutions</h2>
          <BulletList items={solutions} />
          <p className="text-sm text-muted-foreground">
            Each certificate identifies the relevant programme, learner and issuing organisation.
          </p>
        </section>

        <ScopeNotice title="Important Information">
          <p>
            Certificates issued through UKCAS non-regulated certification arrangements do not constitute government-regulated qualifications or professional licences.
          </p>
          <p>
            Acceptance for employment, further education or professional purposes is determined by the relevant receiving organisation or regulatory authority.
          </p>
        </ScopeNotice>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/partnerships">Become a Partner</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-7">
            <Link href="/verify-certificate">Verify a Certificate</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
