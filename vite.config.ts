import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

const SITE = "https://www.mokhadesigns.com";

// Project pages get their own HTML file, so search results and shared links
// (WhatsApp, Instagram, Facebook) show that home's title and photo instead of
// the homepage's. The app itself is the same.
const projectPages = (): Plugin => ({
  name: "project-pages",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist");
    const base = fs.readFileSync(path.join(dist, "index.html"), "utf8");
    const page = JSON.parse(fs.readFileSync(path.resolve(__dirname, "src/data/sanghavi-residence.json"), "utf8"));
    const set = (html: string, pattern: RegExp, value: string) => {
      if (!pattern.test(html)) throw new Error(`project-pages: ${pattern} not found in index.html`);
      return html.replace(pattern, (_m, before, after) => `${before}${value}${after}`);
    };
    let html = set(base, /(<title>)[^<]*(<\/title>)/, page.title);
    html = set(html, /(property="og:title" content=")[^"]*(")/, page.title);
    html = set(html, /(name="description" content=")[^"]*(")/, page.description);
    html = set(html, /(property="og:description" content=")[^"]*(")/, page.description);
    html = set(html, /(rel="canonical" href=")[^"]*(")/, SITE + page.path);
    html = set(html, /(property="og:url" content=")[^"]*(")/, SITE + page.path);
    html = set(html, /(property="og:image" content=")[^"]*(")/, SITE + page.image);
    html = set(html, /(name="twitter:image" content=")[^"]*(")/, SITE + page.image);
    const out = path.join(dist, `${page.path}.html`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
  },
});

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), projectPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
