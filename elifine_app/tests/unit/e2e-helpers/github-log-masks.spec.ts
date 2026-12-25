import { faker } from "@faker-js/faker";
import { describe, expect, onTestFinished, test, vi } from "vitest";
import { maskInGitHubLog } from "../../e2e/helpers/github-log-masks";

function spyOnConsoleLog({ githubActions }: { githubActions: "true" | undefined }) {
  onTestFinished(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });
  vi.stubEnv("GITHUB_ACTIONS", githubActions);
  return vi.spyOn(console, "log").mockReturnValue(undefined);
}

// A rare exception: test helpers don't normally get tests of their own, because a broken one makes the tests that use it
// fail. If this one broke, every test would still pass while the contact details showed up in the public CI log.
describe("maskInGitHubLog", () => {
  test("Given running in GitHub Actions, When called with several values, Then it prints GitHub's command for masking each one", () => {
    expect.hasAssertions();
    const firstValue = faker.string.uuid();
    const secondValue = faker.string.uuid();
    const consoleLog = spyOnConsoleLog({ githubActions: "true" });

    maskInGitHubLog([firstValue, secondValue]);

    expect(consoleLog).toHaveBeenCalledTimes(2);
    expect(consoleLog).toHaveBeenNthCalledWith(1, `::add-mask::${firstValue}`);
    expect(consoleLog).toHaveBeenNthCalledWith(2, `::add-mask::${secondValue}`);
  });

  test("Given not running in GitHub Actions, When called with a value, Then it prints nothing", () => {
    expect.hasAssertions();
    const consoleLog = spyOnConsoleLog({ githubActions: undefined });

    maskInGitHubLog([faker.string.uuid()]);

    expect(consoleLog).not.toHaveBeenCalled();
  });
});
