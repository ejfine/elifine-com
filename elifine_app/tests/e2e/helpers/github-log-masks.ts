export function maskInGitHubLog(values: string[]): void {
  if (process.env.GITHUB_ACTIONS !== "true") {
    return;
  }
  for (const value of values) {
    console.log(`::add-mask::${value}`);
  }
}
