import { readdirSync, readFileSync } from "node:fs";
import {
  CloudFrontClient,
  type CloudFrontClientConfig,
  waitUntilInvalidationCompleted,
} from "@aws-sdk/client-cloudfront";
import { AssumeRoleCommand, GetCallerIdentityCommand, STSClient } from "@aws-sdk/client-sts";
import { maskInGitHubLog } from "./helpers/github-log-masks";
import { CONTACT_EMAIL, SCHEDULER_LINK } from "./site/contact-details";
import { stackOutput, stackOutputs } from "./target";

// CloudFront's API is served only from us-east-1, wherever the stack lives. IAM roles are global, so STS there works too.
const AWS_API_REGION = "us-east-1";
// A full-site invalidation usually completes in a few minutes; allow well beyond that before failing the run
const INVALIDATION_MAX_WAIT_SECONDS = 15 * 60;

// In CI the ambient credentials already are the stack's E2E testing role, which can do only what the stack granted it:
// returning undefined keeps them. On a developer's machine they are the developer's own, so swap to that role.
async function e2eTestingRoleCredentials({
  roleArn,
}: {
  roleArn: string;
}): Promise<CloudFrontClientConfig["credentials"]> {
  const sts = new STSClient({ region: AWS_API_REGION });
  const identity = await sts.send(new GetCallerIdentityCommand({}));
  const roleName = roleArn.split("/").at(-1);
  if (identity.Arn?.includes(`:assumed-role/${roleName}/`)) {
    return undefined;
  }
  const { Credentials } = await sts.send(new AssumeRoleCommand({ RoleArn: roleArn, RoleSessionName: "e2e-tests" }));
  if (Credentials?.AccessKeyId === undefined || Credentials.SecretAccessKey === undefined) {
    throw new Error(`Assuming ${roleArn} returned no credentials`);
  }
  return {
    accessKeyId: Credentials.AccessKeyId,
    secretAccessKey: Credentials.SecretAccessKey,
    sessionToken: Credentials.SessionToken,
    expiration: Credentials.Expiration,
  };
}

export default async function globalSetup(): Promise<void> {
  // TEMPORARY, reverted in the next commit: looks for the removed variables (names only) in every process it can read
  if (process.env.CI === "true" && stackOutputs !== undefined) {
    const removed = ["ACTIONS_ID_TOKEN_REQUEST_URL", "ACTIONS_ID_TOKEN_REQUEST_TOKEN", "IAC_GITHUB_API_TOKENS"];
    const ownKey = process.env.AWS_ACCESS_KEY_ID;
    const readable: string[] = [];
    const unreadable: string[] = [];
    for (const pid of readdirSync("/proc").filter((entry) => /^\d+$/.test(entry))) {
      let name = "gone";
      try {
        name = readFileSync(`/proc/${pid}/comm`, "utf8").trim();
        const variables = readFileSync(`/proc/${pid}/environ`, "utf8").split("\0");
        readable.push(name);
        const found = variables
          .map((variable) => variable.split("=")[0] ?? "")
          .filter((variable) => removed.includes(variable));
        const otherKey = variables.some(
          (variable) => variable.startsWith("AWS_ACCESS_KEY_ID=") && variable !== `AWS_ACCESS_KEY_ID=${ownKey}`,
        );
        if (found.length > 0 || otherKey) {
          console.log(`PROOF LEAK in ${name} (${pid}): ${JSON.stringify(found)}, other AWS key: ${otherKey}`);
        }
      } catch {
        unreadable.push(name);
      }
    }
    console.log(`PROOF scan done. Read ${readable.length}: ${JSON.stringify(readable)}`);
    console.log(`PROOF not readable: ${unreadable.length}`);
  }
  // Playwright's own failure messages include the address of any link or request that failed, and this repository's CI
  // logs are public.
  maskInGitHubLog([CONTACT_EMAIL, SCHEDULER_LINK]);
  if (stackOutputs === undefined) {
    return;
  }
  // Only a stack without CloudFront is served over plain HTTP, and it has no invalidation to wait for
  if (stackOutput({ outputs: stackOutputs, name: "-app-url" }).startsWith("http://")) {
    return;
  }
  const credentials = await e2eTestingRoleCredentials({
    roleArn: stackOutput({ outputs: stackOutputs, name: "-e2e-testing-role-arn" }),
  });
  await waitUntilInvalidationCompleted(
    {
      client: new CloudFrontClient({ region: AWS_API_REGION, credentials }),
      maxWaitTime: INVALIDATION_MAX_WAIT_SECONDS,
    },
    {
      DistributionId: stackOutput({ outputs: stackOutputs, name: "-app-cloudfront-distribution-id" }),
      Id: stackOutput({ outputs: stackOutputs, name: "-app-cloudfront-invalidation-id" }),
    },
  );
}
