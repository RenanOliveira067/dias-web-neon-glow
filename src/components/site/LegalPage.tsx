import type { ReactNode } from "react";
import { Layout } from "./Layout";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Layout>
      <article className="container-site max-w-3xl py-20">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>
        <div className="mt-8 space-y-4 text-muted-foreground [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground">{children}</div>
      </article>
    </Layout>
  );
}
