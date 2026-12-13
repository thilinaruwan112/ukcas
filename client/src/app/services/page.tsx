import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, ClipboardCheck, Award, SearchCheck, Lightbulb, BookOpen, Handshake, Users } from "lucide-react";
import type { Metadata } from 'next';
import { PageIntro } from "@/components/layout/PageIntro";
import { T } from "@/context/i18n-provider";

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'UKCAS supports education providers through institutional quality review, programme endorsement, certification, certificate verification, educational consultancy and institutional partnerships.',
  openGraph: {
    title: 'Our Services | UKCAS',
    description: 'UKCAS supports education providers through institutional quality review, programme endorsement, certification, certificate verification, educational consultancy and institutional partnerships.',
  },
};

const services = [
  {
    icon: BadgeCheck,
    href: "/quality-review",
  },
  {
    icon: ClipboardCheck,
  },
  {
    icon: Award,
    href: "/certification",
  },
  {
    icon: SearchCheck,
    href: "/verify-certificate",
  },
  {
    icon: Lightbulb,
  },
  {
    icon: BookOpen,
  },
  {
    icon: Handshake,
    href: "/partnerships",
  },
  {
    icon: Users,
  },
];

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 space-y-14">
        <PageIntro eyebrow={<T k="Services.eyebrow" />} title={<T k="Services.title" />}>
          <T k="Services.subtitle" />
        </PageIntro>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const card = (
              <Card className="group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <CardHeader className="p-0 pb-2">
                  <CardTitle className="text-lg"><T k={`Services.items.${i}.title`} /></CardTitle>
                </CardHeader>
                <CardDescription className="text-sm leading-relaxed"><T k={`Services.items.${i}.desc`} /></CardDescription>
              </Card>
            );
            return service.href ? (
              <Link key={i} href={service.href}>{card}</Link>
            ) : (
              <div key={i}>{card}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
