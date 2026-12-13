import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { T } from "@/context/i18n-provider";
import { PageIntro, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Become a Partner',
  description: 'UKCAS welcomes applications from education and training providers seeking quality assurance support, certification services and institutional collaboration.',
};

const opportunities = [<T key={0} k="Partnerships.opps.0" />, <T key={1} k="Partnerships.opps.1" />, <T key={2} k="Partnerships.opps.2" />, <T key={3} k="Partnerships.opps.3" />, <T key={4} k="Partnerships.opps.4" />, <T key={5} k="Partnerships.opps.5" />];

export default function PartnershipsPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow={<T k="Partnerships.eyebrow" />} title={<T k="Partnerships.title" />}>
          <T k="Partnerships.intro" />
        </PageIntro>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline"><T k="Partnerships.oppTitle" /></h2>
          <BulletList items={opportunities} />
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold font-headline"><T k="Partnerships.whoTitle" /></h2>
          <p className="text-muted-foreground leading-relaxed">
            <T k="Partnerships.who1" />
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <T k="Partnerships.who2" />
          </p>
        </section>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/registration"><T k="Partnerships.apply" /></Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-7">
            <a href="mailto:info@ukcas.co.uk"><T k="Partnerships.contact" /></a>
          </Button>
        </div>
      </div>
    </div>
  );
}
