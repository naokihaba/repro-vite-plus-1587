# repro-vite-plus-1587

Minimal reproduction for `vp run` package script lifecycle environment variables.

```bash
bun install
bun run --cwd packages/app check
vp run @repro/app#check
```

Expected comparison target:

- `bun run --cwd packages/app check` injects `npm_package_name` and `npm_lifecycle_event`.
- `vp run @repro/app#check` should ideally match package-manager script behavior.
