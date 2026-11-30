<script setup lang="ts">
const title = 'Nuxt Site Template'
const description = 'A Nuxt starting point with linting, type checking, tests and OG images wired up.'

useSeoMeta({ title, description })
defineOgImage('SiteTakumi', { title, description })

const { data: greeting } = await useFetch('/api/hello')
</script>

<template>
  <main>
    <h1>Nuxt site template</h1>
    <p>{{ greeting?.message }}</p>
  </main>
</template>

<style scoped>
main {
  padding: 2.5rem;
  font-family: system-ui, sans-serif;
}

h1 {
  margin: 0 0 1rem;
  font-size: 2rem;
}
</style>
