import type { NavigationMenuItem } from "@nuxt/ui";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Open Source", to: "/open-source" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] satisfies NavigationMenuItem[];
