import fs from 'node:fs'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import {prepare} from './validate-slides.mjs'

const format = process.argv[2] || 'pdf'
const selected = process.argv[3]
const files = selected ? [selected] : [1, 2, 3, 4, 5]
  .map(day => `slides/day_${day}/slides.md`)
  .filter(file => fs.existsSync(file))

for (const file of files) {
  const dayDir = path.dirname(file)
  const match = path.basename(dayDir).match(/^day_(\d+)$/)
  if (!match) throw new Error(`Expected slides/day_N/slides.md: ${file}`)
  const basename = `day-${match[1]}-slides`
  const extension = format.startsWith('pptx') ? 'pptx' : format
  const suffix = format === 'pptx-editable' ? '-editable' : ''
  const filename = `${basename}${suffix}.${extension}`
  const exportDir = path.join(dayDir, 'export')
  fs.mkdirSync(exportDir, {recursive: true})
  prepare(file)
  const output = path.join(exportDir, filename)
  const result = spawnSync('node_modules/.bin/slidev', [
    'export', file, '--format', format, '--output', output, '--with-clicks', 'false'
  ], {stdio: 'inherit'})
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
  if (format === 'pdf') {
    const published = path.join(dayDir, filename)
    fs.copyFileSync(output, published)
    console.log(`Published PDF: ${published}`)
  }
}
