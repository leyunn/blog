// contentlayer 0.3 emits `assert { type: 'json' }`, which Node 22+ rejects; `with` is the standard form.
import { readFileSync, writeFileSync } from 'fs'

const file = '.contentlayer/generated/index.mjs'
const src = readFileSync(file, 'utf8')
writeFileSync(file, src.replace(/\bassert \{ type: 'json' \}/g, "with { type: 'json' }"))
