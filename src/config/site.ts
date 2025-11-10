/**
 * Site metadata and configuration
 */

export const siteConfig = {
  name: "Next.js User Management",
  description:
    "A production-ready Next.js 14 boilerplate with authentication, user management, and modern tech stack.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com/yourusername/nextjs-user-management",
  },
  author: {
    name: "Your Name",
    url: "https://yourwebsite.com",
  },
};

export type SiteConfig = typeof siteConfig;
