import type { SiteConfig } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL;

export const siteConfig: SiteConfig = {
  name: "YamiTools",
  tagline:
    "Curated Best Ai Tools and Softwares for Solo Founders",
  description:
    "YamiTools is a curated directory of high-quality AI tools, softwares and automation agents. Find, submit and launch the tools that actually work.",
  keywords: [
    "YamiTools",
    "AI tools",
    "automation tools",
    "AI agents",
    "directory",
    "tools directory",
    "discovery",
    "software directory",
    "software discovery",
    "curated tools",
    "curated softwares",
  ],
  author: "YamiTools",
  url: SITE_URL,
  logo: "/logo.png",
  // set the logoDark if you have put the logo-dark.png in the public folder
  // logoDark: "/logo-dark.png",
  // please increase the version number when you update the image
  image: `${SITE_URL}/og.png?v=1`,
  mail: "support@yamitools.com",
  utm: {
    source: "yamitools.com",
    medium: "referral",
    campaign: "navigation",
  },
  links: {
    // leave it blank if you don't want to show the link (don't delete)
    twitter: "https://x.com/yamitools",
    github: "https://github.com/yamitools",
    youtube: "https://www.youtube.com/@yamitools",
  },
};
