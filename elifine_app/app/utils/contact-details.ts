// Scrapers harvest addresses from page source (and from this public repository), so the email address and scheduling
// link must never appear whole in the source, the generated HTML, the Nuxt payload, or the JS bundles. They are kept
// as separate parts with no "@" next to any of them. The minifier constant-folds concatenations of plain string
// literals back into the whole address, so each part is stored reversed and only un-reversed at runtime.
export function unreverse(reversed: string): string {
  return [...reversed].reverse().join("");
}

export const CONTACT_DETAILS = {
  email: `${unreverse("enif.j.e")}@${unreverse("liamg")}.com`,
  schedulerUrl: `https://${unreverse("yldnelac")}.com/${unreverse("enif-ile")}/30min`,
} satisfies ContactDetails;
