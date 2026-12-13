import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { PageIntro, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Become a Partner',
  description: 'UKCAS welcomes applications from education and training providers seeking quality assurance support, certification services and institutional collaboration.',
};

const opportunities = [
  "Private institutional accreditation",
  "Programme review and endorsement",
  "Joint certification arrangements",
  "Student record management",
  "Online certificate verification",
  "Educational development support",
];

export default function PartnershipsPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow="Working Together for Educational Development" title="Become a UKCAS Partner">
          UKCAS welcomes applications from education and training providers seeking quality assurance support, certification services and institutional collaboration.
        </PageIntro>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline">Partnership Opportunities</h2>
          <BulletList items={opportunities} />
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold font-headline">Who Can Apply?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Training institutes, private colleges, professional development providers and other eligible educational organisations.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            All applications are subject to document review, assessment and applicable partnership requirements.
          </p>
        </section>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/registration">Apply for Partnership</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-7">
            <a href="mailto:info@ukcas.co.uk">Contact Us</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
