import { siteConfig } from '@/config/site'

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer
}

/** Load a file from `public/` in Node, then fall back to Workers ASSETS or HTTP. */
export async function loadPublicAsset(path: string): Promise<ArrayBuffer> {
  const relative = path.replace(/^\//, '')

  try {
    const { readFile } = await import('node:fs/promises')
    const { join } = await import('node:path')
    const file = await readFile(join(process.cwd(), 'public', relative))
    return toArrayBuffer(file)
  } catch {
    // Workers and some edge runtimes have no local filesystem.
  }

  const url = new URL(`/${relative}`, siteConfig.url)

  try {
    const { env } = (await import('cloudflare:workers')) as {
      env: { ASSETS?: { fetch: (input: RequestInfo) => Promise<Response> } }
    }
    if (env?.ASSETS) {
      const res = await env.ASSETS.fetch(new Request(url))
      if (res.ok) return res.arrayBuffer()
    }
  } catch {
    // Not running on Cloudflare Workers.
  }

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Failed to load asset ${path}`)
  }
  return res.arrayBuffer()
}
