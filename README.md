
[![pre-commit](https://img.shields.io/badge/pre--commit-enabled-brightgreen?logo=pre-commit&logoColor=white)](https://github.com/pre-commit/pre-commit)
[![Copier](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/copier-org/copier/master/img/badge/badge-black.json)](https://github.com/copier-org/copier)
[![Actions status](https://www.github.com/ejfine/elifine-com/actions/workflows/ci.yaml/badge.svg?branch=main)](https://www.github.com/ejfine/elifine-com/actions)
[![Open in Dev Containers](https://img.shields.io/static/v1?label=Dev%20Containers&message=Open&color=blue)](https://vscode.dev/redirect?url=vscode://ms-vscode-remote.remote-containers/cloneInVolume?url=https://www.github.com/ejfine/elifine-com)
[![OpenIssues](https://isitmaintained.com/badge/open/ejfine/elifine-com.svg)](https://isitmaintained.com/project/ejfine/elifine-com)



# Development

Multi-step workflows are defined as [Task](https://taskfile.dev) tasks. Run `task --list` to see them; the definitions live in `.config/taskfiles/`, and `Taskfile.yaml` in the repo root is only a shim that includes them.

## Frontend
- To start a local development server (accessible at localhost:3000): `pnpm --dir=elifine_app dev`
- To generate the production build to prepare for deployment to the cloud: `pnpm --dir=elifine_app generate`

## End-to-end tests
- Against a fresh local build: `pnpm --dir=elifine_app test-e2e`
- Against any deployed URL: `VRT_BASE_URL=https://www.elifine.com pnpm --dir=elifine_app test-e2e`
- Against a deployed stack, with all of its stack outputs available to the tests:
  1. Log in to the stack's AWS account, and set `AWS_PROFILE` to a profile for it: `development` for a `test-<PR number>` stack. In the devcontainer it is `localstack` until you change it.
  2. `uv --directory=./infrastructure run python -m infrastructure.pulumi_deploy --stack=<stack> --outputs --json > /tmp/stack-outputs.json`
  3. `E2E_STACK_OUTPUTS_FILE=/tmp/stack-outputs.json pnpm --dir=elifine_app test-e2e`

Only the last one needs AWS. A test that calls AWS runs as the stack's E2E testing role, so grant that role what the test needs with `e2e_testing.grant` in `infrastructure/src/infrastructure/program.py`.

## Infrastructure Deployments
Run a Pulumi Preview: `uv --directory=./infrastructure run python -m infrastructure.pulumi_deploy --stack=dev`
Deploy the dev stack: `uv --directory=./infrastructure run python -m infrastructure.pulumi_deploy --stack=dev --up`


## Updating from the template
This repository uses a copier template. To pull in the latest updates from the template, run `task copier-update`

<!--
============== WARNING ==============================================================================
File is managed by copier template: gh:LabAutomationAndScreening/copier-base-template.git
See .config/.copier-managed-files.json for details.

You are welcome to make changes to this file in your repo if they are custom to your project,
but if the change should be shared with other projects, please backport it to the template repo.
=====================================================================================================
-->
