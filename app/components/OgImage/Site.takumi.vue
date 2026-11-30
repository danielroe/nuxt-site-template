<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
  siteName?: string
}>(), {
  title: 'Nuxt Site Template',
  siteName: 'Nuxt',
})
</script>

<template>
  <div class="relative flex h-full w-full flex-col items-center justify-center gap-8 bg-white p-10 text-neutral-900 lg:p-[60px]">
    <div
      class="absolute inset-0"
      style="background-image: radial-gradient(ellipse 100% 100% at 100% 100%, rgba(34, 197, 94, 0.15) 0%, transparent 60%)"
    />
    <div
      class="absolute inset-0"
      style="background-image: radial-gradient(ellipse 100% 100% at 0.1% 0.1%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)"
    />

    <div class="relative flex flex-col items-center gap-5 text-center lg:gap-8">
      <div class="flex items-center gap-2">
        <svg
          viewBox="0 0 64 64"
          class="h-10 w-10 lg:h-16 lg:w-16"
        >
          <defs>
            <linearGradient
              id="nuxtLine"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stop-color="#22c55e"
              />
              <stop
                offset="100%"
                stop-color="#86efac"
              />
            </linearGradient>
            <linearGradient
              id="nuxtFill"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stop-color="#22c55e"
                stop-opacity="0.6"
              />
              <stop
                offset="100%"
                stop-color="#22c55e"
                stop-opacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M8 52 Q20 48 24 36 T40 20 T56 12 L56 56 L8 56 Z"
            fill="url(#nuxtFill)"
          />
          <path
            d="M8 52 Q20 48 24 36 T40 20 T56 12"
            fill="none"
            stroke="url(#nuxtLine)"
            stroke-width="4"
            stroke-linecap="round"
          />
          <circle
            cx="56"
            cy="12"
            r="6"
            fill="url(#nuxtLine)"
          />
        </svg>
        <span class="text-[32px] font-bold tracking-tight lg:text-[42px]">
          {{ siteName }}
        </span>
      </div>

      <h1 class="line-clamp-3 max-w-[700px] text-[48px] font-bold leading-tight lg:max-w-[1000px] lg:text-[80px]">
        {{ title }}
      </h1>

      <p
        v-if="description"
        class="line-clamp-2 max-w-[650px] text-[24px] leading-relaxed opacity-70 lg:max-w-[900px] lg:text-[32px]"
      >
        {{ description }}
      </p>
    </div>
  </div>
</template>
