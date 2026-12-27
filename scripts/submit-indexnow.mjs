#!/usr/bin/env node
/**
 * Notify IndexNow about the current sitemap URLs.
 *
 * Run after a production deploy, once https://www.wateraday.com/{key}.txt is live:
 *   npm run indexnow
 *
 * Optional:
 *   npm run indexnow -- --origin https://www.wateraday.com
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const config = JSON.parse(readFileSync(join(root, 'config/indexnow.json'), 'utf8'))

const originFlag = process.argv.indexOf('--origin')
const origin = (
  originFlag >= 0 ? process.argv[originFlag + 1] : `https://${config.host}`
).replace(/\/$/, '')

if (!origin) {
  console.error('Pass a valid --origin URL.')
  process.exit(1)
}

const host = new URL(origin).host
if (host !== config.host) {
  console.error(
    `IndexNow submissions must use ${config.host}. Refusing origin ${origin}.`
  )
  process.exit(1)
}

const keyLocation = `${origin}/${config.key}.txt`
const keyResponse = await fetch(keyLocation)
const keyBody = (await keyResponse.text()).trim()

if (!keyResponse.ok || keyBody !== config.key) {
  console.error(
    `IndexNow key file is not live at ${keyLocation} (HTTP ${keyResponse.status}). Deploy first, then re-run.`
  )
  process.exit(1)
}

const sitemapResponse = await fetch(`${origin}/sitemap.xml`)
if (!sitemapResponse.ok) {
  console.error(`Could not read ${origin}/sitemap.xml (HTTP ${sitemapResponse.status}).`)
  process.exit(1)
}

const sitemapXml = await sitemapResponse.text()
const urlList = [
  ...new Set(
    [...sitemapXml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) =>
      match[1].trim()
    )
  ),
].filter((url) => {
  try {
    return new URL(url).host === host
  } catch {
    return false
  }
})

if (urlList.length === 0) {
  console.error('Sitemap contained no URLs for this host.')
  process.exit(1)
}

const response = await fetch(config.endpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({
    host,
    key: config.key,
    keyLocation,
    urlList,
  }),
})

const body = await response.text()
console.log(
  `IndexNow ${response.status} for ${urlList.length} URLs via ${config.endpoint}`
)
if (body) console.log(body)

if (response.status !== 200 && response.status !== 202) {
  process.exit(1)
}
