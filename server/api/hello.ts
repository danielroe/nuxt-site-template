import { defineHandler, getQuery } from 'nuxt/server'
import { greet } from '#shared/utils/greet'

export default defineHandler((event) => {
  const { name } = getQuery<{ name?: string }>(event)

  return { message: greet(name) }
})
