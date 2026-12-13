import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, ClipboardCheck, Award, SearchCheck, Lightbulb, BookOpen, Handshake, Users } from "lucide-react";
import type { Metadata } from 'next';
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'UKCAS supports education providers through institutional accreditation, programme endorsement, certification, certificate verification, educational consultancy and institutional partnerships.',
  openGraph: {
    title: 'Our Services | UKCAS',
    description: 'UKCAS supports education providers through institutional accreditation, programme endorsement, certification, certificate verification, educational consultancy and institutional partnerships.',
  },
};

const services = [
  {
    icon: BadgeCheck,
    title: "01. Institutional Accreditation",
    description: "Assessment of education and training providers against the UKCAS private institutional quality assurance framework.",
    href: "/accreditation",
  },
  {
    icon: ClipboardCheck,
    title: "02. Programme Endorsement",
    description: "Review of selected training programmes, including their learning outcomes, course structure, delivery methods and assessment practices.",
  },
  {
    icon: Award,
    title: "03. Certification Services",
    description: "Certificate issuance and management for eligible non-regulated learning programmes, subject to agreed partnership requirements and documented learner achievement.",
    href: "/certification",
  },
  {
    icon: SearchCheck,
    title: "04. Certificate Verification",
    description: "Online verification of certificate records maintained within the UKCAS system.",
    href: "/verify-certificate",
  },
  {
    icon: Lightbulb,
    title: "05. Educational Consultancy",
    description: "Support for institutional development, academic administration and educational quality improvement.",
  },
  {
    icon: BookOpen,
    title: "06. Curriculum Development",
    description: "Guidance on course structure, learning materials, assessment methods and programme improvement.",
  },
  {
    icon: Handshake,
    title: "07. Institutional Partnerships",
    description: "Collaboration with education and training providers to develop mutually agreed educational initiatives.",
    href: "/partnerships",
  },
  {
    icon: Users,
    title: "08. Digital Student Management",
    description: "Online solutions supporting student registration, academic records and certificate administration.",
  },
];

export default function ServicesPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 space-y-14">
        <PageIntro eyebrow="What We Offer" title="Our Services">
          Supporting education providers through quality-focused solutions.
        </PageIntro>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            const card = (
              <Card className="group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <CardHeader className="p-0 pb-2">
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-sm leading-relaxed">{service.description}</CardDescription>
              </Card>
            );
            return service.href ? (
              <Link key={service.title} href={service.href}>{card}</Link>
            ) : (
              <div key={service.title}>{card}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
