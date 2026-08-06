# Contributing / Branch Strategy

This repo uses a lightweight `main` / `dev` / `feature` flow.

## Branches

| Branch | Purpose | Protected? |
|---|---|---|
| `main` | Production-ready. Every commit here should be deployable. | Yes (see below) |
| `dev` | Integration branch. Feature branches merge here first and get verified together before going to `main`. | Recommended |
| `feature/<short-name>` | One branch per unit of work, cut from `dev`. Short-lived, deleted after merge. | No |
| `fix/<short-name>` | Same as `feature/*`, used for bug fixes. | No |
| `hotfix/<short-name>` | Cut from `main` for an urgent production fix, merged back into both `main` and `dev`. | No |

## Day-to-day workflow

```bash
git checkout dev
git pull
git checkout -b feature/coupon-page-content

# ...make changes...

git push -u origin feature/coupon-page-content
# open a PR into dev
```

- PRs target `dev`, not `main`.
- CI (`.github/workflows/ci.yml`) runs lint, typecheck, and build for both `frontend` and `backend` on every push/PR to `main` and `dev` — it must be green before merging.
- Periodically (or per release), open a PR from `dev` into `main` to ship what's been verified. This is also a natural point to tag a release.
- For an urgent production-only fix, branch `hotfix/*` off `main`, PR it into `main`, then merge `main` back into `dev` so the fix isn't lost on the next release.

## Branch protection (set once, in GitHub's UI)

Go to **Settings → Branches → Add branch ruleset** on the repo and, for both `main` and `dev`:

- Require a pull request before merging (no direct pushes)
- Require status checks to pass before merging — select the `Frontend (lint, typecheck, build)` and `Backend (typecheck, build)` checks from `ci.yml`
- Require branches to be up to date before merging
- For `main` specifically, consider also requiring at least 1 approval once there's more than one person committing

This can't be configured from the CLI/API with the token scopes used to push this repo, so it's a one-time manual step on your end.

## Commit messages

No strict convention enforced, but keep the first line under ~72 characters and explain *why* in the body when the change isn't self-evident from the diff.

## Before opening a PR

```bash
npm run lint        # frontend
npm run typecheck    # both workspaces
npm run build         # both workspaces
```

All three should pass locally before pushing — CI runs the same checks, so this just saves a round trip.
