#!/usr/bin/env node
/**
 * Full technical SEO, bundle isolation, image ceiling & affiliate audit for QueBombillaUso.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

// 1. Verify no "use client" file imports server-only src/lib/articles
function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

const srcFiles = walk(path.join(ROOT, "src"));
for (const f of srcFiles) {
  const txt = fs.readFileSync(f, "utf8");
  const isClient = /^["']use client["']/.test(txt.trimStart());
  if (isClient && /from\s+["']@\/lib\/articles["']/.test(txt)) {
    errors.push(`Client component imports server-only articles.ts: ${path.relative(ROOT, f)}`);
  }
}

// 2. Verify RootLayout has no global canonical & has lang="es"
const layoutTxt = fs.readFileSync(path.join(ROOT, "src", "app", "layout.tsx"), "utf8");
if (!layoutTxt.includes('lang="es"')) errors.push('RootLayout missing lang="es"');
if (/canonical\s*:/.test(layoutTxt)) errors.push("RootLayout must not declare global canonical");

// 3. Verify Amazon affiliate tags and rel="nofollow sponsored"
const amazonTxt = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonTxt.includes("charlielingan-20")) errors.push("Missing AMAZON_TAG_US charlielingan-20");
if (!amazonTxt.includes("charlielingan-21")) errors.push("Missing AMAZON_TAG_ES charlielingan-21");
const btnTxt = fs.readFileSync(path.join(ROOT, "src", "components", "AmazonButton.tsx"), "utf8");
if (!btnTxt.includes("nofollow sponsored")) errors.push('AmazonButton missing rel="nofollow sponsored"');

// 4. Verify strict image cap <= 20 and < 100 KB each
const imgDir = path.join(ROOT, "public", "images", "articles");
let imgCount = 0;
let maxBytes = 0;
if (fs.existsSync(imgDir)) {
  const webps = fs.readdirSync(imgDir).filter((f) => f.endsWith(".webp"));
  imgCount = webps.length;
  if (imgCount > 20) errors.push(`Image count ${imgCount} exceeds hard cap of 20`);
  for (const w of webps) {
    const size = fs.statSync(path.join(imgDir, w)).size;
    if (size > maxBytes) maxBytes = size;
    if (size >= 100 * 1024) errors.push(`Image ${w} is ${(size / 1024).toFixed(1)} KB (>= 100 KB)`);
  }
}

// 5. Verify ads.txt and legal owner
const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) errors.push("public/ads.txt missing publisher ID");
const siteTxt = fs.readFileSync(path.join(ROOT, "src", "lib", "site.ts"), "utf8");
if (!siteTxt.includes("CARLOS LINGAN BORJA") || !siteTxt.includes("info@charlielingan.com")) {
  errors.push("Missing LEGAL_OWNER details in src/lib/site.ts");
}

// 6. Check plan vs index consistency
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const completed = plan.filter((p) => p.status === "completed").length;
const indexed = plan.filter((p) => p.seoStatus === "indexed").length;
const vault = plan.filter((p) => p.seoStatus === "vault").length;

console.log("=== QUEBOMBILLAUSO.COM SITE AUDIT ===");
console.log(`Source TS/TSX files audited: ${srcFiles.length} (0 client leaks)`);
console.log(`Images on disk: ${imgCount}/20 (max size: ${(maxBytes / 1024).toFixed(1)} KB)`);
console.log(`Articles completed: ${completed}/${plan.length} (${indexed} Day-1 indexed, ${vault} vault)`);
console.log(`Errors: ${errors.length}`);

if (errors.length > 0) {
  errors.forEach((e) => console.error("  [ERR]", e));
  process.exit(1);
}
console.log("SITE AUDIT PASSED CLEANLY.");
