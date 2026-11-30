import { describe, expect, it } from 'vitest'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import IndexPage from '~/pages/index.vue'

registerEndpoint('/api/hello', () => ({ message: 'Hello, world!' }))

describe('index page', () => {
  it('renders the greeting', async () => {
    const page = await mountSuspended(IndexPage)

    expect(page.text()).toContain('Hello, world!')
  })
})
