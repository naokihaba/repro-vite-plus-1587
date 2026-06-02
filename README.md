# repro-vite-plus-1587

Reproduction for [vite-plus#1587](https://github.com/voidzero-dev/vite-plus/issues/1587).

## Issue

When running `package.json` scripts with `vp run`, npm lifecycle environment variables (`npm_package_*`, `npm_lifecycle_event`, etc.) are not set. These variables are set by `bun run` and `npm run`, so scripts that reference them behave differently under `vp run`.

## Steps to Reproduce

```bash
# bun (works)
bun run check-env
# npm_package_name: my-app
# npm_package_version: 1.0.0
# npm_lifecycle_event: check-env

# vp (broken)
vp run check-env
# npm_package_name: undefined
# npm_package_version: undefined
# npm_lifecycle_event: undefined
```

## Missing Variables

| Variable | bun value | vp value |
|---|---|---|
| `npm_package_name` | `my-app` | `undefined` |
| `npm_package_version` | `1.0.0` | `undefined` |
| `npm_package_json` | `/path/to/package.json` | `undefined` |
| `npm_lifecycle_event` | `check-env` | `undefined` |
| `npm_lifecycle_script` | the command string | `undefined` |
| `npm_config_local_prefix` | package dir | `undefined` |

## Environment

- vp: run `vp --version` to check
- bun: run `bun --version` to check
