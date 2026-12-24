export function contentLoadError() {
  return createError({
    status: 500,
    statusText: "This page couldn't be loaded",
    message: "Check your connection, then reload the page.",
    fatal: true,
  });
}
