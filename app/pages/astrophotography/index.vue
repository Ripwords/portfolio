<script lang="ts" setup>
const astroImages = [
  {
    title: "Lagoon Nebula",
    object: "M8",
    category: "Deep sky",
    src: "/img/astro/lagoon-nebula.webp",
    class: "md:col-span-2",
  },
  {
    title: "Eagle Nebula",
    object: "M16",
    category: "Deep sky",
    src: "/img/astro/eagle-nebula.webp",
  },
  {
    title: "Veil Nebula",
    object: "Cygnus Loop",
    category: "Deep sky",
    src: "/img/astro/veil-nebula.webp",
    class: "md:col-span-2",
  },
  {
    title: "Trifid Nebula",
    object: "M20",
    category: "Deep sky",
    src: "/img/astro/trifid-nebula.webp",
  },
  {
    title: "Orion Nebula",
    object: "M42",
    category: "Deep sky",
    src: "/img/astro/orion-nebula.webp",
  },
  {
    title: "Orion Widefield",
    object: "Orion region",
    category: "Deep sky",
    src: "/img/astro/orion-widefield.webp",
  },
  {
    title: "Pleiades",
    object: "M45",
    category: "Star cluster",
    src: "/img/astro/pleiades.webp",
  },
  {
    title: "Milky Way Core",
    object: "Galactic center",
    category: "Widefield",
    src: "/img/astro/milky-way-core.webp",
    class: "md:col-span-2",
  },
  {
    title: "Milky Way Panorama",
    object: "Widefield stack",
    category: "Widefield",
    src: "/img/astro/milky-way-panorama.webp",
    class: "md:col-span-2",
  },
  {
    title: "Night Sky",
    object: "Widefield",
    category: "Widefield",
    src: "/img/astro/night-sky-widefield.webp",
  },
  {
    title: "Waxing Moon",
    object: "Lunar surface",
    category: "Lunar",
    src: "/img/astro/waxing-moon.webp",
  },
  {
    title: "Moon Highlands",
    object: "Lunar surface",
    category: "Lunar",
    src: "/img/astro/moon-highlands.webp",
  },
  {
    title: "Moon Terminator",
    object: "Lunar surface",
    category: "Lunar",
    src: "/img/astro/moon-terminator.webp",
  },
  {
    title: "Morning Moon",
    object: "Lunar surface",
    category: "Lunar",
    src: "/img/astro/morning-moon.webp",
  },
  {
    title: "Lunar Frame",
    object: "Planetary capture",
    category: "Lunar",
    src: "/img/astro/planetary-lunar-frame.webp",
  },
  {
    title: "Jupiter",
    object: "Gas giant",
    category: "Planetary",
    src: "/img/astro/jupiter.webp",
  },
  {
    title: "Saturn",
    object: "Ringed planet",
    category: "Planetary",
    src: "/img/astro/saturn.webp",
  },
  {
    title: "Widefield Stars",
    object: "Star field",
    category: "Widefield",
    src: "/img/astro/widefield-stars.webp",
  },
  {
    title: "Constellation Field",
    object: "Widefield",
    category: "Widefield",
    src: "/img/astro/widefield-constellation.webp",
    class: "md:col-span-2",
  },
];

const categories = ["All", ...new Set(astroImages.map((image) => image.category))];
const activeCategory = ref("All");
const filteredImages = computed(() =>
  activeCategory.value === "All"
    ? astroImages
    : astroImages.filter((image) => image.category === activeCategory.value),
);

useSeoMeta({
  title: "Astrophotography",
  description:
    "A portfolio gallery of my lunar, planetary, widefield, and deep-sky astrophotography",
});
</script>

<template>
  <div class="wrap min-h-screen">
    <section class="flex flex-col gap-12 py-12">
      <div class="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(420px,1.15fr)] lg:items-end">
        <div class="space-y-5">
          <h1
            class="text-4xl sm:text-5xl lg:text-6xl tracking-tight"
            style="font-family: var(--serif)"
          >
            Astrophotography
          </h1>
          <p class="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            I’ve been photographing the night sky since 2020. Here are some of the photos I’ve taken
            with my camera and telescope.
          </p>
        </div>

        <figure class="surface overflow-hidden rounded-lg p-1.5">
          <img
            src="/img/astro/lagoon-nebula-wide.webp"
            alt="Lagoon Nebula widefield astrophotography"
            class="h-[260px] w-full rounded-[0.35rem] object-cover sm:h-[340px] lg:h-[430px]"
            fetchpriority="high"
          />
        </figure>
      </div>

      <ParallaxDayMoon />
    </section>

    <section class="pb-20">
      <div
        class="mb-8 flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between"
      >
        <h2>Photos</h2>
        <div class="flex flex-wrap gap-2" aria-label="Astrophotography category filters">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="focus-ring rounded border px-3 py-2 text-sm"
            :aria-pressed="activeCategory === category"
            :class="
              activeCategory === category
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground'
            "
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-3">
        <figure
          v-for="image in filteredImages"
          :key="image.src"
          class="min-w-0"
          :class="image.class"
        >
          <img
            :src="image.src"
            :alt="`${image.title} astrophotography`"
            class="h-[260px] w-full rounded object-cover lg:h-[300px]"
            loading="lazy"
          />
          <figcaption class="bg-background pt-3 text-foreground">
            <h3 class="text-lg font-medium leading-snug">{{ image.title }}</h3>
            <p class="mt-1 text-[15px] text-muted-foreground">{{ image.object }}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>
