import { chromium } from "playwright";
import fs from "node:fs";

const sites = {
  dukanah: "https://dukanah-cafe-website.vercel.app/",
  alina: "https://alina-salon-website.vercel.app/",
  cork: "https://cork-dental-clinic.vercel.app/",
  lily: "https://lily-restaurant-vxvu.vercel.app/",
  mosavali: "https://mosavali-doha-restaurant-website.vercel.app/",
  omigloss: "https://omigloss-premium-salon-website.vercel.app/",
  camping: "https://camping-stberl-waidring-website.vercel.app/",
  schlnken: "https://schlnken-electrical-website.vercel.app/",
  film: "https://film-maker-portfolio-eight.vercel.app/",
  flavors: "https://flavors-cafe.vercel.app/",
  cafederbl: "https://caf-derbl-website.vercel.app/",
  pars: "https://pars-hairstyling-landing-page.vercel.app/",
  newlook: "https://new-look-salon.vercel.app/",
  greyblend: "https://grey-blending.vercel.app/",
  smile: "https://smile-dental-clinic-three.vercel.app/",
  zahn: "https://zahnarztpraxis-dr-weiss.vercel.app/",
  schober: "https://schober-dr-christian-u-gabriele-zah.vercel.app/",
  premiumden: "https://imshaharyarkhan444-ctrl-premium-den.vercel.app/",
  cleaning: "https://cleaaning-compnay.vercel.app/",
  aquarena: "https://aquarena-website-design.vercel.app/",
};

const only = process.argv.slice(2);
fs.mkdirSync("public/images/sites", { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });

for (const [slug, url] of Object.entries(sites)) {
  if (only.length && !only.includes(slug)) continue;
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  } catch {}
  await page.waitForTimeout(3500);
  const total = await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < Math.min(h, 3000); y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
    return h;
  });
  await page.waitForTimeout(1000);
  const height = Math.max(800, Math.min(total, 2400));
  await page.screenshot({
    path: `public/images/sites/${slug}.jpg`,
    type: "jpeg",
    quality: 72,
    fullPage: true,
    clip: { x: 0, y: 0, width: 1280, height },
  });
  console.log("done", slug, height);
  await page.close();
}
await browser.close();