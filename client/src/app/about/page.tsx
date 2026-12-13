import Image from "next/image";
import { Eye, Target, Compass } from "lucide-react";
import type { Metadata } from 'next';
import { Card } from "@/components/ui/card";
import { PageIntro, BulletList } from "@/components/layout/PageIntro";
import { T } from "@/context/i18n-provider";

export const metadata: Metadata = {
  title: 'About Us',
  description: 'United Kingdom College of Advanced Studies Ltd (UKCAS) is a UK-registered private company providing educational support, quality assurance, certification and institutional partnership services.',
  openGraph: {
    title: 'About Us | UKCAS',
    description: 'United Kingdom College of Advanced Studies Ltd (UKCAS) is a UK-registered private company providing educational support, quality assurance, certification and institutional partnership services.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558989292-769fbc427975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxvdXIlMjBtaXNzaW9ufGVufDB8fHx8MTc1Mzc4NjEwOXww&ixlib=rb-4.1.0&q=80&w=1080',
        width: 1200,
        height: 630,
        alt: 'About UKCAS',
      },
    ],
  },
};

const pillars = [Eye, Target, Compass];

const values = [<T key={0} k="About.values.0" />, <T key={1} k="About.values.1" />, <T key={2} k="About.values.2" />, <T key={3} k="About.values.3" />, <T key={4} k="About.values.4" />];

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 space-y-20">
        <PageIntro eyebrow={<T k="About.eyebrow" />} title={<T k="About.title" />}>
          <T k="About.tagline" />
        </PageIntro>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="relative h-80 md:h-[420px] w-full overflow-hidden rounded-2xl border border-border/70 shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1558989292-769fbc427975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxvdXIlMjBtaXNzaW9ufGVufDB8fHx8MTc1Mzc4NjEwOXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Group of professionals in a meeting"
              fill
              className="object-cover"
              data-ai-hint="professionals meeting"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary"><T k="About.whoWeAre" /></span>
            <h2 className="text-3xl font-bold font-headline tracking-tight"><T k="About.heading" /></h2>
            <p className="text-muted-foreground leading-relaxed">
              <T k="About.p1" />
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <T k="About.p2" />
            </p>
            <p className="text-muted-foreground leading-relaxed">
              <T k="About.p3" />
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((Icon, i) => {
            return (
              <Card key={i} className="p-7 text-center flex flex-col items-center space-y-3 hover:shadow-lg transition-shadow">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-1">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold"><T k={`About.pillars.${i}.title`} /></h3>
                <p className="text-sm text-muted-foreground leading-relaxed"><T k={`About.pillars.${i}.desc`} /></p>
              </Card>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-center"><T k="About.valuesTitle" /></h2>
          <BulletList items={values} />
        </div>
      </div>
    </div>
  );
}
