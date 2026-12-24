import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { renderErrorPage } from "@/lib/error-page";
import { homeStructuredData, pageHead } from "@/lib/seo";

const publicFile = (name: string) => readFileSync(`${process.cwd()}/public/${name}`);

describe("SEO", () => {
  it("gives each page an absolute canonical and share image", () => {
    const head = pageHead({ title: "Título", description: "Descrição", path: "/projetos" });
    expect(head.links).toContainEqual({ rel: "canonical", href: `${site.url}/projetos` });
    expect(head.meta).toContainEqual({
      property: "og:image",
      content: `${site.url}/og-image.jpg`,
    });
    expect(publicFile("og-image.jpg").byteLength).toBeLessThan(300_000);
  });

  it("keeps sitemap and robots on the configured domain", () => {
    const sitemap = publicFile("sitemap.xml").toString();
    for (const path of [
      "/",
      "/projetos",
      "/servicos",
      "/como-funciona",
      "/contato",
      "/privacidade",
      "/termos",
    ]) {
      expect(sitemap).toContain(`<loc>${site.url}${path}</loc>`);
    }
    expect(publicFile("robots.txt").toString()).toContain(`Sitemap: ${site.url}/sitemap.xml`);
  });

  it("does not publish contacts that are not configured", () => {
    const data = JSON.stringify(homeStructuredData([]));
    expect(data.includes("telephone")).toBe(Boolean(site.whatsapp));
    expect(data.includes('"email"')).toBe(Boolean(site.email));
  });

  it("shows the server error page in Portuguese", () => {
    expect(renderErrorPage()).toContain('lang="pt-BR"');
    expect(renderErrorPage()).toContain("Tentar novamente");
  });
});
