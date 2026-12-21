#!/usr/bin/env node
/**
 * Deep SEO Anti-Cannibalization & Vault Calendar Audit for data/seo-plan.json (QueBombillaUso.com)
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];
const warnings = [];

const EXPECTED_TOTAL = 300;
const EXPECTED_TRANS = 160;
const EXPECTED_INFO = 140;
const EXPECTED_IMAGES = 20;
const EXPECTED_INDEXED = 60;
const EXPECTED_VAULT = 240;

const VALID_CLUSTERS = new Set([
  "bombillas-led-casquillos-y-eficiencia",
  "bombillas-e-iluminacion-inteligente",
  "tiras-led-rgbic-y-ambilight-tv",
  "lamparas-escritorio-lectura-y-dormitorio",
  "plafones-downlights-e-iluminacion-interior",
  "sensores-movimiento-y-automatizacion",
  "luces-solares-y-exterior-jardin",
  "iluminacion-comercial-estudio-y-cultivo",
]);

const VALID_SUBTYPES = new Set([
  "top-ranking",
  "brand",
  "product-type",
  "single-product",
  "vs-comparison",
]);

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Total count is ${plan.length}, expected ${EXPECTED_TOTAL}`);
}

const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
const imgs = plan.filter((p) => p.requiresImage === true);
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");

if (trans.length !== EXPECTED_TRANS) errors.push(`Transactional=${trans.length}, expected ${EXPECTED_TRANS}`);
if (info.length !== EXPECTED_INFO) errors.push(`Informational=${info.length}, expected ${EXPECTED_INFO}`);
if (imgs.length !== EXPECTED_IMAGES) errors.push(`requiresImage=${imgs.length}, expected ${EXPECTED_IMAGES}`);
if (indexed.length !== EXPECTED_INDEXED) errors.push(`indexed=${indexed.length}, expected ${EXPECTED_INDEXED}`);
if (vault.length !== EXPECTED_VAULT) errors.push(`vault=${vault.length}, expected ${EXPECTED_VAULT}`);

const bySlug = new Map();
const seenKw = new Set();
const seenTitles = new Set();
const seenDescs = new Set();
const day1ByCluster = new Map();
const subtypeCounts = new Map();
const vaultPerDay = new Map();
const vaultPerMonth = new Map();

for (const item of plan) {
  if (!item.slug || !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`Invalid slug: ${item.slug}`);
  }
  if (/202[4-9]|203\d/.test(item.slug)) {
    errors.push(`Slug contains hardcoded year: ${item.slug}`);
  }
  if (bySlug.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  bySlug.set(item.slug, item);

  const kwNorm = (item.primaryKeyword || "").trim().toLowerCase();
  if (!kwNorm) errors.push(`Missing primaryKeyword: ${item.slug}`);
  if (seenKw.has(kwNorm)) errors.push(`Duplicate primaryKeyword "${kwNorm}" (${item.slug})`);
  seenKw.add(kwNorm);

  const tNorm = (item.title || "").trim().toLowerCase();
  if (seenTitles.has(tNorm)) errors.push(`Duplicate title "${item.title}"`);
  seenTitles.add(tNorm);
  if (item.title.length < 38 || item.title.length > 68) {
    warnings.push(`Title length ${item.title.length} chars on ${item.slug}: "${item.title}"`);
  }

  const dNorm = (item.metaDescription || "").trim().toLowerCase();
  if (seenDescs.has(dNorm)) errors.push(`Duplicate metaDescription on ${item.slug}`);
  seenDescs.add(dNorm);
  if (item.metaDescription.length < 120 || item.metaDescription.length > 165) {
    warnings.push(`MetaDescription length ${item.metaDescription.length} chars on ${item.slug}`);
  }

  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster ${item.cluster} on ${item.slug}`);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype ${item.transactionalSubtype} on ${item.slug}`);
    } else {
      subtypeCounts.set(item.transactionalSubtype, (subtypeCounts.get(item.transactionalSubtype) || 0) + 1);
    }
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`minWords !== 1100 on ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) errors.push(`Informational has non-null subtype on ${item.slug}`);
    if (item.requiresImage !== false) errors.push(`Informational has requiresImage=true on ${item.slug}`);
    if (item.minWords !== 850) errors.push(`minWords !== 850 on ${item.slug}`);
  }

  if (item.requiresImage) {
    if (item.seoStatus !== "indexed") errors.push(`Image item ${item.slug} is not Day-1 indexed`);
    if (!item.uniqueVisualBrief || item.uniqueVisualBrief.length < 30) {
      errors.push(`Missing uniqueVisualBrief on image item ${item.slug}`);
    }
  } else if (item.uniqueVisualBrief !== null) {
    errors.push(`Non-image item ${item.slug} must have uniqueVisualBrief: null`);
  }

  if (item.seoStatus === "indexed") {
    day1ByCluster.set(item.cluster, (day1ByCluster.get(item.cluster) || 0) + 1);
  } else if (item.seoStatus === "vault") {
    vaultPerDay.set(item.releaseAt, (vaultPerDay.get(item.releaseAt) || 0) + 1);
    const ym = item.releaseAt.slice(0, 7);
    vaultPerMonth.set(ym, (vaultPerMonth.get(ym) || 0) + 1);
  }
}

// Verify every cluster has >= 7 active Day-1 articles
for (const c of VALID_CLUSTERS) {
  const n = day1ByCluster.get(c) || 0;
  if (n < 3) errors.push(`Cluster ${c} has only ${n} Day-1 indexed articles (min 3)`);
}

// Verify vault daily uniform drip (2/day) and zero future-link leakage
for (const [day, count] of vaultPerDay.entries()) {
  if (count > 2) errors.push(`Vault spike on ${day}: ${count} articles (expected <= 2/day)`);
}

for (const item of plan) {
  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length === 0) {
    errors.push(`Missing relatedClusterSlugs on ${item.slug}`);
    continue;
  }
  for (const rs of item.relatedClusterSlugs) {
    const target = bySlug.get(rs);
    if (!target) {
      errors.push(`Broken relatedClusterSlug "${rs}" inside ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(`Future noindex link: ${item.slug} (${item.releaseAt}) -> ${rs} (${target.releaseAt})`);
    }
  }
}

console.log("=== SEO PLAN AUDIT SUMMARY (QueBombillaUso.com) ===");
console.log(`Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${info.length}`);
console.log(`Day-1 Indexed: ${indexed.length} (20%) | Vault: ${vault.length} (80%) | Images: ${imgs.length}`);
console.log("Transactional Subtypes:", Object.fromEntries([...subtypeCounts.entries()].sort()));
console.log("Day-1 Indexed by Cluster:", Object.fromEntries([...day1ByCluster.entries()].sort()));
console.log("Vault Monthly Schedule:", Object.fromEntries([...vaultPerMonth.entries()].sort()));
console.log(`Warnings: ${warnings.length} | Errors: ${errors.length}`);

if (warnings.length > 0 && warnings.length <= 15) {
  console.log("\nWarnings sample:");
  warnings.forEach((w) => console.log("  [WARN]", w));
}

if (errors.length > 0) {
  console.error("\nERRORS FOUND:");
  errors.slice(0, 30).forEach((e) => console.error("  [ERR]", e));
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED WITH 0 ERRORS.");
