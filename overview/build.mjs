import { spawnSync } from 'node:child_process'
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const overview = dirname(fileURLToPath(import.meta.url))
const repo = dirname(overview)
const prototype = join(repo, 'prototype')
const destination = join(overview, 'dist')
const staging = await mkdtemp(join(overview, '.build-'))

const documents = [
  ['docs/SOURCE_OF_TRUTH.md', 'docs/SOURCE_OF_TRUTH.txt'],
  ['docs/handoff/00_READ_ME_FIRST.md', 'docs/handoff/00_READ_ME_FIRST.txt'],
  ['docs/verification/Final_UX_Handoff_Readiness_Report.md', 'docs/verification/Final_UX_Handoff_Readiness_Report.txt'],
  ['docs/verification/PHASE5_VALIDATION.txt', 'docs/verification/PHASE5_VALIDATION.txt'],
  ['prototype/README.md', 'docs/prototype/README.txt'],
]

try {
  const npmCli = process.env.npm_execpath
  const build = spawnSync(npmCli ? process.execPath : 'npm', [
    ...(npmCli ? [npmCli] : []),
    'run', 'build', '--', '--base=./', '--emptyOutDir', '--outDir', join(staging, 'prototype'),
  ], { cwd: prototype, stdio: 'inherit' })
  if (build.error) throw build.error
  if (build.status !== 0) throw new Error('Prototype build failed. Install its locked dependencies with npm ci in prototype/.')

  for (const path of ['index.html', 'style.css', 'guide.js', 'config.js', 'content.js', 'assets']) {
    await cp(join(overview, path), join(staging, path), { recursive: true })
  }
  await cp(join(prototype, 'src/fonts'), join(staging, 'assets/fonts'), { recursive: true })

  for (const folder of ['docs/erd', 'docs/data-dictionary']) {
    const target = join(staging, folder)
    await mkdir(target, { recursive: true })
    const files = await readdir(join(repo, folder), { withFileTypes: true })
    for (const file of files) {
      if (file.isFile() && /\.(html|svg|csv)$/.test(file.name)) {
        await cp(join(repo, folder, file.name), join(target, file.name))
      }
    }
  }

  for (const [source, path] of documents) {
    const target = join(staging, path)
    await mkdir(dirname(target), { recursive: true })
    const content = await readFile(join(repo, source), 'utf8')
    await writeFile(target, '\uFEFF' + content.replace(/^\uFEFF/, ''))
  }

  await rm(destination, { recursive: true, force: true })
  await rename(staging, destination)
  console.log('Project Overview built in overview/dist')
} finally {
  await rm(staging, { recursive: true, force: true })
}
