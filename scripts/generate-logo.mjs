import sharp from 'sharp'
import { readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const svg = readFileSync(join(__dirname, '../public/logo_s.svg'))

await sharp(svg, { density: 300 })
  .resize(256, 256)
  .png()
  .toFile(join(__dirname, '../public/logo_s.png'))

console.log('Created public/logo_s.png')
