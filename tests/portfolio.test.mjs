import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

const html = readFileSync('dist/index.html', 'utf8')

test('page is pre-rendered with unique navigation targets and local assets', () => {
  assert.match(html, /<h1>Barkat Ali/)
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1])
  assert.equal(ids.length, new Set(ids).size)
  for (const [, target] of html.matchAll(/href="#([^"]*)"/g)) {
    assert.ok(ids.includes(target), target)
  }
  const assets = new Set()
  for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(#|https:|mailto:)/.test(path)) continue
    assert.ok(path.startsWith('./'), 'Absolute asset path: ' + path)
    assert.ok(existsSync(join('dist', path)), path)
    assets.add(path.slice(2))
  }
  for (const file of readdirSync('public', { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || file.name === 'space-grotesk-license.txt') continue
    const path = join(file.parentPath, file.name).replaceAll('\\', '/').slice('public/'.length)
    assert.ok(assets.has(path), 'Unused public asset: ' + path)
  }
})

test('only selected repositories are featured', () => {
  const repos = [...html.matchAll(/href="https:\/\/github.com\/ali-cs6\/([^"]+)"/g)]
  assert.deepEqual(repos.map(match => match[1]), ['CarChain-Web3-App', 'streambuzz', 'BlogHub'])
  assert.doesNotMatch(html, /CarChain Network/i)
})

test('contact fields match the EmailJS template', () => {
  for (const field of ['from_name', 'from_email', 'message']) {
    assert.ok(html.includes('name="' + field + '"'), field)
  }
  assert.match(html, /role="status"/)
})

test('initial JavaScript stays below 5 kB compressed', () => {
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
  assert.ok(scripts.length)
  const size = scripts.reduce((total, [, path]) => total + gzipSync(readFileSync(join('dist', path))).length, 0)
  assert.ok(size < 5000, size + ' bytes')
})

test('eight certificates use lazy WebP previews with an unsigned label on the featured entry', () => {
  const files = [...html.matchAll(/href="\.\/certificates\/([^"]+)"/g)].map(match => match[1])
  assert.equal(new Set(files).size, 8)
  for (const file of files) {
    assert.match(file, /\.webp$/)
    assert.ok(html.includes('/certificates/' + file.replace('.webp', '-small.webp')))
  }
  assert.equal([...html.matchAll(/<img [^>]*loading="lazy"[^>]*-small.webp/g)].length, 8)
  assert.match(html, /zero-to-founder.webp[^>]+Unsigned preview/)
  assert.ok(!existsSync('dist/documents'))
  assert.doesNotMatch(html, /\.pdf|#notes|study notes/i)
})

test('featured programs, remaining certificates and frontend timeline are present', () => {
  const [featured, gallery] = html.split('<details class="credentials">')
  assert.match(featured, /<h3>Zero to Founder<\/h3><p class="award-type">Startup Competition/)
  assert.match(featured, /<h3>Aspire Leaders Program<\/h3>/)
  assert.match(featured, /<h3>Frontend development<\/h3>/)
  assert.equal([...gallery.matchAll(/class="credential"/g)].length, 6)
  assert.doesNotMatch(html, /class="honors"|>98%|>93%|Zero to Founder finalist/i)
})
