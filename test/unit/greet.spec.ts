import { describe, expect, it } from 'vitest'
import { greet } from '../../shared/utils/greet'

describe('greet', () => {
  it('greets the world', () => {
    expect(greet()).toBe('Hello, world!')
  })

  it('greets by name', () => {
    expect(greet('Nuxt')).toBe('Hello, Nuxt!')
  })
})
