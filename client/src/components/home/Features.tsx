import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, FileSearch, Award, Lightbulb, BookOpen, Handshake } from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Institutional Accreditation",
    description: "Institutional assessment and accreditation through the UKCAS private quality assurance framework.",
  },
  {
    icon: Award,
    title: "Certification Services",
    description: "Certificate issuance and management solutions for eligible programmes delivered by partner institutions.",
  },
  {
    icon: FileSearch,
    title: "Certificate Verification",
    description: "Online verification of certificates recorded within the UKCAS system.",
  },
  {
    icon: Lightbulb,
    title: "Educational Consultancy",
    description: "Practical guidance to support institutional development and educational quality improvement.",
  },
  {
    icon: BookOpen,
    title: "Curriculum Review",
    description: "Support for programme development, learning outcomes and assessment practices.",
  },
  {
    icon: Handshake,
    title: "Institutional Partnerships",
    description: "Collaborative opportunities for education and training providers.",
  },
];

export default function Features() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-14 max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">
            Quality-Focused Educational Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Supporting education and training providers through quality assurance, certification and collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <CardHeader className="p-0 pb-2">
                  <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
