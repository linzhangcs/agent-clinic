import { spawn, spawnSync } from 'node:child_process'
import { access, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export type CaptureOptions = {
  phase: string
  update: boolean
}

const usage = 'Usage: npm run visual:capture -- <phase-number> [--update]'

export function parseCaptureArguments(args: string[]): CaptureOptions {
  const update = args.includes('--update')
  const positionalArguments = args.filter((argument) => argument !== '--update')

  if (
    positionalArguments.length !== 1 ||
    args.some(
      (argument) => argument.startsWith('--') && argument !== '--update',
    ) ||
    !/^(0[1-9]|[1-9][0-9])$/.test(positionalArguments[0] ?? '')
  ) {
    throw new Error(usage)
  }

  return { phase: positionalArguments[0], update }
}

export async function pathExists(path: string): Promise<boolean> {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

export async function assertCaptureCanStart(
  targetDirectory: string,
  update: boolean,
): Promise<void> {
  if ((await pathExists(targetDirectory)) && !update) {
    throw new Error(
      `${targetDirectory} already exists. Pass --update to replace it intentionally.`,
    )
  }
}

function runPlaywright(outputDirectory: string): Promise<void> {
  const playwrightCli = resolve('node_modules/@playwright/test/cli.js')

  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(
      process.execPath,
      [playwrightCli, 'test', '--config', 'playwright.visual.config.ts'],
      {
        env: { ...process.env, VISUAL_OUTPUT_DIR: outputDirectory },
        stdio: 'inherit',
      },
    )

    child.on('error', rejectPromise)
    child.on('exit', (code) => {
      if (code === 0) resolvePromise()
      else
        rejectPromise(
          new Error(`Visual capture failed with exit code ${code}.`),
        )
    })
  })
}

function readGitState(): { sourceCommit: string; worktreeDirty: boolean } {
  const sourceCommit = spawnSync('git', ['rev-parse', '--short=12', 'HEAD'], {
    encoding: 'utf8',
  }).stdout.trim()
  const worktreeDirty = Boolean(
    spawnSync('git', ['status', '--porcelain'], {
      encoding: 'utf8',
    }).stdout.trim(),
  )

  return { sourceCommit, worktreeDirty }
}

export async function captureVisualHistory(args: string[]): Promise<void> {
  const { phase, update } = parseCaptureArguments(args)
  const targetDirectory = resolve(`docs/visual-history/phase-${phase}`)
  await assertCaptureCanStart(targetDirectory, update)

  const temporaryParent = resolve('test-results')
  await mkdir(temporaryParent, { recursive: true })
  const temporaryDirectory = await mkdtemp(
    `${temporaryParent}/visual-history-phase-${phase}-`,
  )

  try {
    await runPlaywright(temporaryDirectory)

    const gitState = readGitState()
    const manifest = {
      phase: `phase-${phase}`,
      capturedAt: new Date().toISOString(),
      ...gitState,
      captures: [
        { route: '/', viewport: '1280x720', file: 'home-desktop.png' },
        { route: '/', viewport: '320x720', file: 'home-narrow.png' },
      ],
    }
    await writeFile(
      `${temporaryDirectory}/manifest.json`,
      `${JSON.stringify(manifest, null, 2)}\n`,
      'utf8',
    )

    if (update) await rm(targetDirectory, { recursive: true, force: true })
    await mkdir(resolve('docs/visual-history'), { recursive: true })
    await rename(temporaryDirectory, targetDirectory)
    process.stdout.write(`Visual history captured in ${targetDirectory}\n`)
  } catch (error) {
    await rm(temporaryDirectory, { recursive: true, force: true })
    throw error
  }
}

if (import.meta.main) {
  captureVisualHistory(process.argv.slice(2)).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error)
    process.stderr.write(`${message}\n`)
    process.exitCode = 1
  })
}
