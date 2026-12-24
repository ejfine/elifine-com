import type { NavigationMenuItem } from "@nuxt/ui";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Open Source", to: "/open-source" },
] satisfies NavigationMenuItem[];
