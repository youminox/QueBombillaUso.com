#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueBombillaUso.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quebombillauso-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --all
 *   node scripts/generate-image.mjs slug-one slug-two
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quebombillauso-images";
const TOKEN = process.env.QBU_IMG_TOKEN || "qbu-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level architectural interior framing",
  "50mm shallow depth-of-field close-up focusing on warm glass bulb filament and fixture texture",
  "three-quarter wide living space perspective capturing layered lighting falloff",
  "45-degree diagonal studio desk composition highlighting asymmetric beam control",
  "85mm crisp detail shot on recessed ceiling spotlight bezel and matte ceiling plaster",
  "low-angle upward perspective along a softly lit indirect ceiling cove",
  "horizontal editorial framing beside a minimalist oak sideboard and table lamp",
  "wide twilight architectural view of an illuminated terrace and stone facade",
  "tight profile shot emphasizing continuous spotless COB LED strip inside brushed aluminum channel",
  "clean three-quarter workshop view showing uniform overhead industrial LED brightness",
];

const LIGHTINGS = [
  "warm 2700K cozy tungsten evening glow balanced with soft dusk ambient light",
  "crisp neutral 4000K architectural daylight rendering authentic stone and wood colors",
  "dramatic twilight blue-hour contrast against warm 2400K outdoor amber accents",
  "subtle indirect wall-wash bounce illumination with rich soft shadows",
  "vibrant multi-zone RGBIC ambient halo gently reflecting off a matte plaster wall behind TV",
  "focused asymmetric 4200K workspace lighting with zero glare on dark monitor glass",
  "soft sunrise amber gradient transitioning into pale morning natural window light",
];

const SETTINGS = [
  "minimalist Mediterranean apartment living room with pale oak flooring and linen sofa",
  "contemporary matte-white kitchen island and textured stone backsplash",
  "calm Scandinavian bedroom corner with walnut nightstand and textured plaster wall",
  "modern ergonomic home office desk with ultrawide monitor and acoustic wood slats",
  "architectural concrete hallway with recessed stair step lights and clean skirting",
  "sunlit terracotta patio pergola with climbing olive branches at twilight",
  "sleek tiled bathroom vanity with brushed brass mirror frame and porcelain tiles",
  "organized modern residential garage workshop with clean epoxy floor and tool pegboard",
  "cozy reading nook with leather armchair, oak bookshelf, and warm linen curtains",
  "modern stone garden walkway lined with lush rosemary and warm exterior wall lights",
];

const PALETTES = [
  "warm amber gold, charcoal graphite, raw travertine, soft alabaster",
  "pure neutral white, smoked oak, anodized matte black, muted slate",
  "twilight cobalt sky, warm honey 2200K glow, weathered terracotta, olive green",
  "soft lavender-indigo ambient accent, warm walnut, matte graphite, crisp white",
  "champagne brass, chalk ivory, warm taupe linen, deep espresso",
  "cool steel gray, balanced 4000K white, brushed aluminum, natural birch",
  "sunset coral glow, matte obsidian, pale sandstone, warm cream",
  "eucalyptus sage, pure porcelain, warm copper filament, charcoal",
  "soft oatmeal, frosted opal glass, warm walnut, brushed nickel",
  "deep slate blue, glowing cyan-amber dual tone, light concrete, natural ash",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic architectural and residential lighting review photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, in a ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(inputBuffer) {
  const attempts = [
    { width: 840, height: 560, quality: 78 },
    { width: 840, height: 560, quality: 68 },
    { width: 840, height: 560, quality: 58 },
    { width: 780, height: 520, quality: 56 },
    { width: 720, height: 480, quality: 52 },
  ];
  for (const cfg of attempts) {
    const out = await sharp(inputBuffer)
      .resize(cfg.width, cfg.height, { fit: "cover", position: "center" })
      .webp({ quality: cfg.quality, effort: 6 })
      .toBuffer();
    if (out.length < MAX_BYTES) {
      return { buffer: out, width: cfg.width, height: cfg.height, bytes: out.length };
    }
  }
  const last = await sharp(inputBuffer)
    .resize(690, 460, { fit: "cover", position: "center" })
    .webp({ quality: 45, effort: 6 })
    .toBuffer();
  return { buffer: last, width: 690, height: 460, bytes: last.length };
}

async function generateOne(item, idx, usedPrompts) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(stat.size / 1024).toFixed(1)} KB)`);
      return { skipped: true, bytes: stat.size };
    }
  }

  // HARD SECURITY GATE
  const onDisk = countExistingImagesOnDisk();
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: ${item.slug} is not transactional + requiresImage:true`);
  }
  if (onDisk >= MAX_TOTAL_IMAGES && !fs.existsSync(outPath)) {
    throw new Error(`HARD LIMIT REACHED: ${onDisk}/${MAX_TOTAL_IMAGES} images already on disk.`);
  }

  const spec = buildUniquePromptParts(item, idx, usedPrompts);
  console.log(`[GEN ${onDisk + 1}/${MAX_TOTAL_IMAGES}] Calling gpt-image-2.5-flare (low) for ${item.slug}...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qbu-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: spec.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: status=${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuf);
  if (compressed.bytes >= MAX_BYTES) {
    throw new Error(`Image ${item.slug} still >= 100 KB (${compressed.bytes} bytes)`);
  }

  fs.writeFileSync(outPath, compressed.buffer);

  const filtered = usedPrompts.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    cluster: item.cluster,
    model: "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    subject: spec.subject,
    action: spec.action,
    setting: spec.setting,
    lighting: spec.lighting,
    palette: spec.palette,
    cameraAngle: spec.angle,
    signature: spec.signature,
    width: compressed.width,
    height: compressed.height,
    bytes: compressed.bytes,
    createdAt: new Date().toISOString(),
  });
  usedPrompts.length = 0;
  usedPrompts.push(...filtered);
  saveUsedPrompts(usedPrompts);

  console.log(
    `[OK] ${item.slug}.webp saved (${compressed.width}x${compressed.height}, ${(compressed.bytes / 1024).toFixed(1)} KB)`
  );
  return compressed;
}

async function main() {
  if (!fs.existsSync(SEO_PLAN_PATH)) {
    console.error("Missing data/seo-plan.json");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const eligible = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (eligible.length > MAX_TOTAL_IMAGES) {
    console.error(`Plan error: ${eligible.length} items have requiresImage:true (max ${MAX_TOTAL_IMAGES})`);
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const runAll = args.includes("--all");
  const slugs = args.filter((a) => !a.startsWith("--"));
  const targets = runAll ? eligible : eligible.filter((e) => slugs.includes(e.slug));

  if (targets.length === 0) {
    console.error("Usage: node scripts/generate-image.mjs --all | <slug1> [slug2...]");
    process.exit(1);
  }

  const usedPrompts = loadUsedPrompts();
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const planIdx = eligible.findIndex((e) => e.slug === item.slug);
    await generateOne(item, planIdx >= 0 ? planIdx : i, usedPrompts);
  }
  console.log(`Done. Images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
