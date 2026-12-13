import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="text-center space-y-3 max-w-3xl mx-auto">
      <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </span>
      <h1 className="text-3xl md:text-5xl font-bold font-headline tracking-tight">{title}</h1>
      {children && <p className="text-base md:text-lg text-muted-foreground">{children}</p>}
    </div>
  );
}

export function ScopeNotice({ title = "Scope", children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-300/60 bg-amber-50 p-5 text-sm text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100 space-y-1.5">
      <p className="font-semibold">{title}</p>
      <div className="leading-relaxed space-y-2">{children}</div>
    </div>
  );
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 rounded-lg border bg-card p-3.5 text-sm">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}
