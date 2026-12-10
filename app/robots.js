export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/concepts/" },
    sitemap: "https://makesmallwins.github.io/sitemap.xml",
  };
}
