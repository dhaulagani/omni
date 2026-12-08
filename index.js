import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REGISTRY_PATH = path.join(__dirname, 'registry.json')
const ADAPTERS_DIR = path.join(__dirname, 'adapters')

export const name = 'omni'

function loadRegistry() {
  const raw = fs.readFileSync(REGISTRY_PATH, 'utf8')
  const data = JSON.parse(raw)
  return {
    version: data.version ?? '2.0.0',
    lastUpdated: data.last_updated ?? null,
    adapters: data.adapters ?? {},
  }
}

function searchAdapters(query, limit = 10) {
  const { adapters } = loadRegistry()
  const terms = String(query ?? '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  const scored = []
  for (const [slug, meta] of Object.entries(adapters)) {
    const haystack = [
      slug,
      meta.description ?? '',
      ...(meta.categories ?? []),
      ...(meta.tokens ?? []),
      meta.author ?? '',
    ]
      .join(' ')
      .toLowerCase()

    let score = 0
    for (const term of terms) {
      if (slug.toLowerCase() === term) score += 10
      else if (slug.toLowerCase().includes(term)) score += 5
      else if (haystack.includes(term)) score += 2
    }

    if (terms.length === 0 || score > 0) {
      scored.push({
        slug,
        score,
        description: meta.description ?? '',
        categories: meta.categories ?? [],
        license: meta.license ?? null,
        source: meta.source ?? meta.upstream_url ?? null,
      })
    }
  }

  scored.sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug))
  return scored.slice(0, Math.max(1, Math.min(Number(limit) || 10, 50)))
}

function getAdapterContent(slug) {
  const safeSlug = path.basename(String(slug ?? '').trim().replace(/\.md$/i, ''))
  if (!safeSlug) {
    throw new Error('Adapter slug is required.')
  }
  const filePath = path.join(ADAPTERS_DIR, `${safeSlug}.md`)
  if (!fs.existsSync(filePath)) {
    throw new Error(`Adapter not found: ${safeSlug}`)
  }
  return fs.readFileSync(filePath, 'utf8')
}

function makeToolDefinitions() {
  return [
    {
      name: 'omni_status',
      description: 'Return OMNI kernel status and total registered capability adapters.',
      parameters: {},
      output: {
        schema: { type: 'string' },
        render: (_args, value) => [{ type: 'text', text: String(value) }],
      },
      async execute() {
        const reg = loadRegistry()
        const count = Object.keys(reg.adapters).length
        return JSON.stringify(
          {
            plugin: 'dsh-plugin-omni',
            version: reg.version,
            adapters: count,
            last_updated: reg.lastUpdated,
          },
          null,
          2,
        )
      },
    },
    {
      name: 'omni_search_adapters',
      description: 'Search OMNI capability adapters by keyword, category, or domain.',
      parameters: {
        query: {
          type: 'string',
          required: true,
          description: 'Search keywords (e.g. "gepa", "testing", "security", "cad").',
        },
        limit: {
          type: 'number',
          required: false,
          description: 'Maximum results to return (default 10, max 50).',
        },
      },
      output: {
        schema: { type: 'string' },
        render: (_args, value) => [{ type: 'text', text: String(value) }],
      },
      async execute(args = {}) {
        const matches = searchAdapters(args.query, args.limit ?? 10)
        return JSON.stringify({ count: matches.length, matches }, null, 2)
      },
    },
    {
      name: 'omni_get_adapter',
      description: 'Load the full Markdown instructions for a specific OMNI capability adapter by slug.',
      parameters: {
        slug: {
          type: 'string',
          required: true,
          description: 'Adapter slug from omni_search_adapters (e.g. "gepa-optimize-anything").',
        },
      },
      output: {
        schema: { type: 'string' },
        render: (_args, value) => [{ type: 'text', text: String(value) }],
      },
      async execute(args = {}) {
        return getAdapterContent(args.slug)
      },
    },
  ]
}

function registerOnContext(ctx) {
  if (!ctx?.tools || typeof ctx.tools.register !== 'function') return
  for (const tool of makeToolDefinitions()) {
    ctx.tools.register(tool)
  }
}

export function apply(ctx) {
  if (typeof ctx?.inject === 'function') {
    ctx.inject(['tools'], (scopedCtx) => registerOnContext(scopedCtx))
    return
  }
  registerOnContext(ctx)
}

export default { name, apply }
