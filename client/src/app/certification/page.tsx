import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { T } from "@/context/i18n-provider";
import { PageIntro, ScopeNotice, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Certification Services',
  description: 'UKCAS provides certification services for eligible educational and training programmes delivered through approved partnership arrangements.',
};

const solutions = [<T key={0} k="Certification.solutions.0" />, <T key={1} k="Certification.solutions.1" />, <T key={2} k="Certification.solutions.2" />, <T key={3} k="Certification.solutions.3" />, <T key={4} k="Certification.solutions.4" />];

export default function CertificationPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow={<T k="Certification.eyebrow" />} title={<T k="Certification.title" />}>
          <T k="Certification.intro" />
        </PageIntro>

        <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
          <T k="Certification.p1" />
        </p>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline"><T k="Certification.solutionsTitle" /></h2>
          <BulletList items={solutions} />
          <p className="text-sm text-muted-foreground">
            <T k="Certification.each" />
          </p>
        </section>

        <ScopeNotice title={<T k="Certification.noticeTitle" />}>
          <p>
            <T k="Certification.n1" />
          </p>
          <p>
            <T k="Certification.n2" />
          </p>
        </ScopeNotice>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/partnerships"><T k="Certification.partner" /></Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full px-7">
            <Link href="/verify-certificate"><T k="Certification.verify" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
