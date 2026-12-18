import { describe, expect, test } from "bun:test";

// Exercise the actual HTTP responses, not a simulated sitemap or a generated snapshot.
const preview = process.env["SEO_TEST_ORIGIN"] || "http://localhost:8080";
const publicOrigin = "https://viniciusdearaujo.com.br";

describe("Public SEO URL rules", () => {
  test("sitemap is an XML HTTP response rather than the page fallback", async () => {
    const response = await fetch(`${preview}/sitemap.xml`);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toMatch(/(?:application|text)\/xml/);
    const body = await response.text();
    expect(body.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(body).not.toMatch(/<!doctype html|<html/i);
    const entries = [...body.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<priority>([^<]+)<\/priority>\s*<\/url>/g)];
    expect(entries.map((entry) => entry.slice(1))).toEqual([
      [`${publicOrigin}/`, "2026-11-30", "1.0"],
      [`${publicOrigin}/links`, "2026-11-30", "0.8"],
    ]);
  });

  for (const path of ["/", "/links"]) {
    test(`${path} canonical and social URLs self-reference the primary domain`, async () => {
      const response = await fetch(`${preview}${path}`);
      expect(response.status).toBe(200);
      const html = await response.text();
      const expected = `${publicOrigin}${path}`;
      const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)].map((match) => match[1]);
      expect(canonicals).toEqual([expected]);
      expect(html.match(/<meta\b[^>]*property="og:url"[^>]*content="([^"]+)"/)?.[1]).toBe(expected);
      const share = html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1];
      expect(share).toMatch(/^https:\/\/viniciusdearaujo\.com\.br\//);
      expect(html.match(/<meta\b[^>]*name="twitter:image"[^>]*content="([^"]+)"/)?.[1]).toBe(share);
    });
  }

  test("Person and WebSite expose the requested identity and public profiles", async () => {
    const html = await (await fetch(`${preview}/`)).text();
    const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
      .map((match) => JSON.parse(match[1] || "{}"));
    const person = schemas.find((schema) => schema["@type"] === "Person");
    expect(person?.["name"]).toBe("Vinícius Araújo");
    expect(person?.["jobTitle"]).toBe("UGC Creator");
    expect(person?.["url"]).toBe(`${publicOrigin}/`);
    expect(person?.["address"]).toEqual({ "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" });
    expect(person?.["knowsAbout"]).toEqual(["UGC", "User Generated Content", "criação de conteúdo para marcas", "vídeos para anúncios"]);
    expect(person?.["sameAs"]).toEqual(["https://www.instagram.com/_oviniciusaraujo/", "https://www.tiktok.com/@viniviews_"]);
    expect(schemas.find((schema) => schema["@type"] === "WebSite")?.["url"]).toBe(`${publicOrigin}/`);
  });
});