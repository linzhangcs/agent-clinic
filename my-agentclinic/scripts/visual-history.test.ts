import { mkdir, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { afterEach, describe, expect, it } from 'vitest'

import {
  assertCaptureCanStart,
  parseCaptureArguments,
} from './visual-history.mts'

const temporaryDirectories: string[] = []

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  )
})

describe('visual-history capture arguments', () => {
  it('accepts a two-digit phase with an optional update flag', () => {
    expect(parseCaptureArguments(['01'])).toEqual({
      phase: '01',
      update: false,
    })
    expect(parseCaptureArguments(['02', '--update'])).toEqual({
      phase: '02',
      update: true,
    })
  })

  it.each([
    { args: [] },
    { args: ['1'] },
    { args: ['00'] },
    { args: ['phase-01'] },
    { args: ['01', '--unknown'] },
  ])('rejects invalid arguments: $args', ({ args }) => {
    expect(() => parseCaptureArguments(args)).toThrow(/Usage:/)
  })
})

describe('visual-history overwrite protection', () => {
  it('requires --update when the phase archive already exists', async () => {
    const root = await mkdtemp(join(tmpdir(), 'agentclinic-visual-history-'))
    temporaryDirectories.push(root)
    const existingArchive = join(root, 'phase-01')
    await mkdir(existingArchive)

    await expect(assertCaptureCanStart(existingArchive, false)).rejects.toThrow(
      /--update/,
    )
    await expect(
      assertCaptureCanStart(existingArchive, true),
    ).resolves.toBeUndefined()
  })
})
