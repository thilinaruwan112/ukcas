import Link from "next/link";
import type { Metadata } from 'next';
import { Button } from "@/components/ui/button";
import { T } from "@/context/i18n-provider";
import { PageIntro, ScopeNotice, BulletList } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Institutional Quality Review',
  description: 'UKCAS Institutional Quality Review is a private quality assurance service supporting education and training providers in reviewing and improving their educational practices.',
};

const areas = [<T key={0} k="QualityReview.areas.0" />, <T key={1} k="QualityReview.areas.1" />, <T key={2} k="QualityReview.areas.2" />, <T key={3} k="QualityReview.areas.3" />, <T key={4} k="QualityReview.areas.4" />, <T key={5} k="QualityReview.areas.5" />, <T key={6} k="QualityReview.areas.6" />];

const steps = Array.from({ length: 6 }, (_, i) => `QualityReview.steps.${i}`);

export default function QualityReviewPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-14">
        <PageIntro eyebrow={<T k="QualityReview.eyebrow" />} title={<T k="QualityReview.title" />}>
          <T k="QualityReview.intro" />
        </PageIntro>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline"><T k="QualityReview.areasTitle" /></h2>
          <BulletList items={areas} />
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-headline"><T k="QualityReview.processTitle" /></h2>
          <ol className="space-y-3">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4 rounded-lg border bg-card p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm"><T k={step} /></span>
              </li>
            ))}
          </ol>
        </section>

        <ScopeNotice title={<T k="QualityReview.scopeTitle" />}>
          <p>
            <T k="QualityReview.scope" />
          </p>
        </ScopeNotice>

        <div className="text-center">
          <Button size="lg" asChild className="rounded-full px-7">
            <Link href="/registration"><T k="QualityReview.apply" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
