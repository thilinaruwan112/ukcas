import { T } from '@/context/i18n-provider';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, FileSearch, Award, Lightbulb, BookOpen, Handshake } from "lucide-react";

const icons = [BadgeCheck, Award, FileSearch, Lightbulb, BookOpen, Handshake];

export default function Features() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-14 max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <T k="Features.eyebrow" />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">
            <T k="Features.title" />
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            <T k="Features.subtitle" />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {icons.map((Icon, i) => {
            return (
              <Card
                key={i}
                className="group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <CardHeader className="p-0 pb-2">
                  <CardTitle className="text-xl font-semibold"><T k={`Features.items.${i}.title`} /></CardTitle>
                </CardHeader>
                <CardDescription className="text-sm leading-relaxed">
                  <T k={`Features.items.${i}.desc`} />
                </CardDescription>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
