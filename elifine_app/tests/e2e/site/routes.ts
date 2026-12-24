// The site's pages; update this list when pages are added, removed, or renamed.
// The unlisted yardwork page is intentionally excluded: it's an ad-hoc link target, not part of the site.
export const PAGE_ROUTES = ["/", "/services/", "/projects/", "/open-source/"] as const;

// For tests that need some page other than the home page: any of the routes above but "/" would do.
export const ARBITRARY_SUBPAGE_ROUTE = "/open-source/";

export const PRODUCTION_HOST = "www.elifine.com";
export const BARE_DOMAIN_HOST = "elifine.com";
