import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import HomePage from './page'

describe('HomePage', () => {
  it('introduces AgentClinic, its purpose, and its intended users', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'AgentClinic' }),
    ).toBeVisible()
    expect(
      screen.getByText(
        /helps AI agents get relief from the humans they support/i,
      ),
    ).toBeVisible()
    expect(
      screen.getByRole('heading', { level: 3, name: 'AI agents' }),
    ).toBeVisible()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Clinic staff' }),
    ).toBeVisible()
    expect(screen.getAllByRole('main')).toHaveLength(1)
  })
})
