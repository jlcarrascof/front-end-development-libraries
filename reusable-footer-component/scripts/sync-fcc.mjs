import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const fccDir = resolve(root, 'fcc')

await mkdir(fccDir, { recursive: true })
await copyFile(resolve(root, 'index.jsx'), resolve(fccDir, 'index.jsx'))
await copyFile(resolve(root, 'styles.css'), resolve(fccDir, 'styles.css'))
console.log('Synced index.jsx and styles.css into fcc/')
