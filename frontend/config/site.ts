export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Trinity",
  description: "T-DEV-702",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Product",
      href: "/product",
    },
    {
      label: "Users",
      href: "/users",
    },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Product",
      href: "/product",
    },
    {
      label: "Users",
      href: "/users",
    },
  ],
  links: {
    github: "https://github.com/nextui-org/nextui",
    twitter: "https://twitter.com/getnextui",
    docs: "https://nextui.org",
    discord: "https://discord.gg/9b6yyZKmH4",
    sponsor: "https://patreon.com/jrgarciadev",
  },
};
