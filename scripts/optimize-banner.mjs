import sharp from 'sharp'
import { stat } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const input = path.join(__dirname, '../public/main_banner.png')
const output = path.join(__dirname, '../public/main_banner.webp')

const before = (await stat(input)).size

await sharp(input)
  .resize(1400, null, { withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(output)

const after = (await stat(output)).size
console.log(
  `main_banner: ${(before / 1024).toFixed(1)} KB → ${(after / 1024).toFixed(1)} KB (webp)`
)
