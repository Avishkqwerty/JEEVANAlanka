import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { build } from "vite";

const base = new URL("../", import.meta.url);
const temp = new URL(".prerender/", base);
const output = new URL("dist/", base);
const toHtml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const fontFamilies = {
  ar: "Noto+Sans+Arabic",
  si: "Noto+Sans+Sinhala",
  ta: "Noto+Sans+Tamil",
};

try {
  await build({
    build: { ssr: "src/entry-server.tsx", outDir: ".prerender", emptyOutDir: true },
  });
  const { languages, messages, render, siteUrl } = await import(new URL("entry-server.js", temp));
  const template = await readFile(new URL("index.html", output), "utf8");
  const alternates = [
    ...languages.map(({ code, path }) =>
      `<link rel="alternate" hreflang="${code}" href="${siteUrl}${path}">`),
    `<link rel="alternate" hreflang="x-default" href="${siteUrl}/">`,
  ];
  const urls = languages.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");

  for (const { code, dir, path } of languages) {
    const t = messages(code);
    const font = fontFamilies[code];
    const stylesheet = font
      ? `\n    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font}:wght@400;500;600;700&amp;display=swap">`
      : "";
    const head = [
      `<title>${toHtml(t.pageTitle)}</title>`,
      `<meta name="description" content="${toHtml(t.heroText)}">`,
      `<link rel="canonical" href="${siteUrl}${path}">`,
      ...alternates,
    ].join("\n    ") + stylesheet;
    const html = template
      .replace('<html lang="en">', `<html lang="${code}" dir="${dir}">`)
      .replace(/<title>.*?<\/title>/, () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${render(code)}</div>`);
    const folder = new URL(path.slice(1) || "./", output);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL("index.html", folder), html);
    if (code === "en") {
      const alias = new URL("en/", output);
      await mkdir(alias, { recursive: true });
      await writeFile(new URL("index.html", alias), html);
    }
  }

  const missing = template
    .replace('<html lang="en">', '<html lang="en" dir="ltr">')
    .replace(/<title>.*?<\/title>/, `<title>${toHtml(messages("en").notFound)} | Jeevana Lanka Foundation</title>\n    <meta name="robots" content="noindex">`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="404">${render("en", true)}</div>`);
  await writeFile(new URL("404.html", output), missing);
  await writeFile(new URL("robots.txt", output), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  await writeFile(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
