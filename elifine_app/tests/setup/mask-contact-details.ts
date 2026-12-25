import { maskInGitHubLog } from "../e2e/helpers/github-log-masks";
import { CONTACT_EMAIL, SCHEDULER_LINK } from "../e2e/site/contact-details";

export default function maskContactDetails(): void {
  maskInGitHubLog([CONTACT_EMAIL, SCHEDULER_LINK]);
}
