import { maskInGitHubLog } from "../e2e/helpers/github-log-masks";
import { CONTACT_EMAIL, SCHEDULER_LINK } from "../e2e/site/contact-details";

export default function maskContactDetails(): void {
  if (process.env.GITHUB_ACTIONS === "true") {
    // color codes inside a failing diff can split a value, and GitHub masks only unbroken matches
    process.env.NO_COLOR = "1";
  }
  maskInGitHubLog([CONTACT_EMAIL, SCHEDULER_LINK]);
}
