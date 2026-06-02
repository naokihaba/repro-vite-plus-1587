# repro-vite-plus-1587

Reproduction for [vite-plus#1587](https://github.com/voidzero-dev/vite-plus/issues/1587).

## Issue

When migrating from `bun run --cwd` to `vp run` in a monorepo, scripts that reference npm lifecycle environment variables (`npm_package_name`, `npm_lifecycle_event`, etc.) stop working because `vp run` does not inject them.

Note: the issue title mentions `--cwd`, but as the reporter clarified in comments, the cwd **is** correctly set by `vp run`. The actual problem is the missing lifecycle env vars.

## Repo structure

```
packages/
  app/
    package.json        # name: @repro/app, scripts.check
    scripts/check.js    # prints cwd + env vars
```

## Steps to Reproduce

```bash
# bun (works)
bun run --cwd packages/app check
# cwd: .../packages/app
# npm_package_name: @repro/app
# npm_lifecycle_event: check

# vp (env vars are not set)
vp run @repro/app#check
# cwd: .../packages/app   ← cwd is correct
# npm_package_name: undefined
# npm_lifecycle_event: undefined
```

## Why

`vp run` (backed by vite-task) does not inject npm/bun lifecycle variables. There is no workaround via `env` or `untrackedEnv` in `vite.config.ts` — those options only forward variables that already exist in the parent process. Since `npm_package_name` is set by bun/npm at invocation time, it never exists in the parent process when using `vp run`.
