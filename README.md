# repro-vite-plus-1587

Reproduction for [vite-plus#1587](https://github.com/voidzero-dev/vite-plus/issues/1587).

## Issue

When migrating from `bun run` to `vp run`, scripts that reference npm lifecycle environment variables (`npm_package_name`, `npm_package_version`, `npm_lifecycle_event`, etc.) stop working because `vp run` does not set them.

## Steps to Reproduce

```bash
# bun (works)
bun run check-env
# npm_package_name: my-app
# npm_package_version: 1.0.0
# npm_lifecycle_event: check-env

# vp (variables are not set)
vp run check-env
# npm_package_name: undefined
# npm_package_version: undefined
# npm_lifecycle_event: undefined
```

## Why

This is by design. `vp run` (backed by vite-task) does not implicitly inject npm/bun lifecycle variables. Instead, vite-task requires environment variables to be declared explicitly in `vite.config.ts` via `env` or `untrackedEnv`.

## Migration

### Before (bun)

```json
{
  "scripts": {
    "dist": "mkdir -p dist/$npm_package_name"
  }
}
```

### After (vp)

Read package metadata directly in the script:

```json
{
  "scripts": {
    "dist": "node -e \"const {name}=require('./package.json'); require('fs').mkdirSync('dist/'+name,{recursive:true})\""
  }
}
```

Or define the task in `vite.config.ts` and pass the value explicitly:

```ts
// vite.config.ts
import pkg from './package.json'

export default {
  run: {
    tasks: {
      dist: {
        command: `mkdir -p dist/${pkg.name}`,
      },
    },
  },
}
```
