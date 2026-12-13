<script setup lang="ts">
import { experience } from "~/lib/data/experience";
</script>

<template>
  <section class="chapter" id="experience">
    <h2 class="mb-8">Experience</h2>
    <article
      v-for="entry in experience"
      :key="entry.role + entry.period"
      class="grid gap-y-4 border-t py-8 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-x-8 md:py-12 lg:gap-x-12"
    >
      <p class="eyebrow md:pt-2">{{ entry.period }}</p>
      <div>
        <div class="flex items-start gap-4">
          <img
            :src="entry.logo"
            alt=""
            width="44"
            height="44"
            class="mt-1 size-11 shrink-0 rounded-lg bg-white object-contain"
          />
          <div>
            <h3 class="heading text-xl md:text-2xl">{{ entry.role }}</h3>
            <p class="mt-1.5 text-sm">
              {{ entry.company }} · <span class="whitespace-nowrap">{{ entry.type }}</span>
            </p>
            <p class="mt-1 text-xs text-muted-foreground">{{ entry.location }}</p>
          </div>
        </div>
        <ul class="mt-6 list-disc space-y-2.5 pl-5 text-muted-foreground marker:text-(--clay)">
          <li v-for="item in entry.highlights" :key="item" class="pl-1 leading-relaxed">
            {{ item }}
          </li>
        </ul>
      </div>
    </article>
  </section>
</template>
