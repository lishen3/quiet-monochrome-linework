#!/usr/bin/env node
// Source leads only: cannot infer final cascade, painted area, or visual quality.
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(process.argv[2] || process.cwd())
const ignored = new Set(['node_modules', '.git', 'dist', 'docs', '.skill-build', 'public', 'assets'])
function walk(p) {
  if (fs.statSync(p).isFile()) return [p]
  return fs.readdirSync(p, { withFileTypes: true }).flatMap(item => {
    if (ignored.has(item.name)) return []
    return walk(path.join(p, item.name))
  })
}
const files = walk(root).filter(p => /\.(vue|wxss|css)$/.test(p))
const tokens = new Map(), issues = []
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8')
  for (const m of text.matchAll(/(--[\w-]+)\s*:\s*(#[\da-f]{3,6})\b/gi)) tokens.set(m[1], m[2])
}
function dark(value) {
  if (!value) return false
  if (/^#[\da-f]{3}$/i.test(value)) value = '#' + [...value.slice(1)].map(x => x + x).join('')
  if (!/^#[\da-f]{6}$/i.test(value)) return false
  const rgb = [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16))
  return Math.max(...rgb) <= 100
}
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8')
  const cssStart = file.endsWith('.vue') ? source.indexOf('<style') : 0
  if (cssStart < 0) continue
  const text = source.slice(cssStart).replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
  for (const m of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim()
    if (!/primary|cta|button|btn|save|confirm|selected|active|avatar|chip|send/i.test(selector)) continue
    if (/illustration|cat-|icon-art/.test(selector)) continue
    const fills = [...m[2].matchAll(/background(?:-color)?\s*:\s*(#[\da-f]{3,6}\b|var\((--[\w-]+)\))/gi)]
    if (!fills.length) continue
    const fill = fills.at(-1), value = fill[2] ? tokens.get(fill[2]) : fill[1]
    if (dark(value)) issues.push({ file: path.relative(root, file) || path.basename(file), line: source.slice(0, cssStart + m.index).split('\n').length,
      selector: selector.slice(-140), rule: 'dark-control-fill', value, message: 'Check painted control: use pale gray with dark text. This source match does not prove effective area or cascade.' })
  }
}
console.log(JSON.stringify({ filesScanned: files.length, leads: issues.length, issues, limitation: 'Source candidates only; inspect rendered default/pressed/selected/disabled states.' }, null, 2))
