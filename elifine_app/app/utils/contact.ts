export type ContactKind = "email" | "scheduler";

export type ContactDetails = { email: string; schedulerUrl: string };

export type ContactLink = { href: string; text: string; opensInNewTab: boolean };

export function contactLink({ kind, details }: { kind: ContactKind; details: ContactDetails }): ContactLink {
  if (kind === "email") {
    return { href: `mailto:${details.email}`, text: details.email, opensInNewTab: false };
  }
  return { href: details.schedulerUrl, text: "Schedule a call", opensInNewTab: true };
}
