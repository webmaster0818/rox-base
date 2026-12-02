import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { SITE_URL } from "./lib/site";
import { GYMS, PREFS, AREA_MIN } from "./lib/gyms";

export const dynamic = "force-static";

// 全ルート（ページ追加・削除時は必ずここも同一コミットで更新すること）
const paths = [
  "/",
  "/gyms/",
    "/races/",
  ...PREFS.filter((p) => p.count >= AREA_MIN).map((p) => `/gyms/area/${p.slug}/`),
  ...GYMS.map((g) => `/gyms/${g.slug}/`),
  "/about/",
  "/verification-policy/",
  "/contact/",
  "/terms/",
  "/privacy/",
];

// lastmod は「そのページの中身を作るファイル」の最終コミット日（ビルド時刻にしない）。
// 未コミットの変更があるときだけ今日の日付にする。
function sourcesFor(p: string): string[] {
  if (p === "/") return ["app/page.tsx", "app/lib/site.ts"];
  if (p === "/gyms/") return ["app/gyms/page.tsx", "app/lib/gyms.ts"];
  if (p === "/races/") return ["app/races/page.tsx", "app/lib/races.ts"];
  if (p.startsWith("/gyms/area/")) return ["app/gyms/area", "app/lib/gyms.ts"];
  if (p.startsWith("/gyms/")) return ["app/gyms/[slug]", "app/lib/gyms.ts"];
  return [`app${p}`];
}

function lastModifiedFor(p: string): Date | undefined {
  const files = sourcesFor(p);
  try {
    const dirty = execFileSync("git", ["status", "--porcelain", "--", ...files], { encoding: "utf8" }).trim();
    if (dirty) return new Date();
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified: lastModifiedFor(p),
  }));
}
