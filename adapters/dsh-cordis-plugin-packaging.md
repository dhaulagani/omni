# OMNI Capability Adapter: dsh-cordis-plugin-packaging
> Ingested from: https://github.com/dhaulagani/omni (distilled operational pattern)
> License: MIT | Author: dhaulagani
> Timestamp: 2026-12-14 01:10:56
> Classification: BRAND_NEW_CAPABILITY
> Categories: Agent Autonomy & Orchestration, AST & Code Intelligence, Code Minimization & Pragmatism

# DeepSeek Harness (`dsh`) Cordis Bundle Plugin Packaging

Use this guide when packaging a Git repository or npm package so **DeepSeek Harness (`dsh`)** can install and manage it as a plugin (preventing `"This package declares no bundle, so it cannot be managed as a plugin."`).

## 1. Root Cause of `"declares no bundle"`
DeepSeek Harness runs on the **Cordis** microkernel. During `dsh plugin add` or Desktop Git install, `dsh` reads `package.json` and requires `dsh.manifestVersion` + `dsh.bundle.patch`. Without those keys, the repo is treated as a plain dependency rather than a manageable plugin bundle.

## 2. Required Root Files

### A. `package.json`
```json
{
  "name": "dsh-plugin-<name>",
  "version": "1.0.0",
  "type": "module",
  "main": "./index.js",
  "exports": { ".": "./index.js" },
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": {
    "manifestVersion": 1,
    "bundle": {
      "patch": "./cordis.patch.yml"
    }
  }
}
```

### B. `cordis.patch.yml`
The `name` field must match `package.json` `"name"` for packaged plugins (or an absolute path during local dev):
```yaml
- insert:
    - id: <short-id>
      name: 'dsh-plugin-<name>'
```

### C. Zero-Dependency ESM Entrypoint (`index.js`)
Avoid importing `@deepseek-ai/*` packages when distributing directly from GitHub so `dsh` never fails resolving external dependencies. Use Node built-ins (`node:fs`, `node:path`, `node:url`) and register tools defensively via `ctx.inject(['tools'], ...)`:
```js
export const name = '<short-id>'

function registerOnContext(ctx) {
  if (!ctx?.tools || typeof ctx.tools.register !== 'function') return
  ctx.tools.register({
    name: '<tool_name>',
    description: '<concise tool description>',
    parameters: {
      query: { type: 'string', required: true, description: 'Input parameter' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: String(value) }],
    },
    async execute(args = {}) {
      return JSON.stringify({ ok: true, query: args.query })
    },
  })
}

export function apply(ctx) {
  if (typeof ctx?.inject === 'function') {
    ctx.inject(['tools'], (scoped) => registerOnContext(scoped))
    return
  }
  registerOnContext(ctx)
}

export default { name, apply }
```

## 3. Mandatory Verification Before Push
1. Syntax check: `node --check index.js`
2. Mock Cordis context smoke test:
   ```bash
   node -e "import('./index.js').then(async m => { const reg=[]; m.apply({ tools:{ register:t=>reg.push(t) } }); console.log('TOOLS:', reg.length, await reg[0].execute({ query:'test' })); })"
   ```
3. Verify `package.json` valid JSON, `cordis.patch.yml` `name` matches `package.json` `name`, and zero local paths/secrets exist before committing.
