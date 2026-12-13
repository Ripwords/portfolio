<script setup lang="ts">
import { sectionLinks, pageLinks, socialLinks } from "~/lib/nav-links";

const { activeSection } = useActiveSection();
</script>

<template>
  <nav
    class="glass dock fixed top-4 left-1/2 z-50 flex w-max -translate-x-1/2 items-center gap-0.5 rounded-full px-1.5 py-1.5 sm:gap-1 sm:px-2"
    aria-label="Primary"
  >
    <NuxtLink
      to="/#hero"
      aria-label="Home"
      :aria-current-value="activeSection === 'hero' ? 'location' : 'false'"
      class="focus-ring rounded-full p-1 sm:mr-1"
    >
      <img
        src="/img/logo/logo.png"
        width="32"
        height="32"
        alt="JJ Teoh"
        class="size-8 rounded-full bg-black object-contain"
      />
    </NuxtLink>

    <span class="hidden h-5 w-px bg-border/70 sm:mx-1 sm:block" />

    <div class="flex items-center gap-0.5">
      <NuxtLink
        v-for="item in sectionLinks"
        :key="item.to"
        :to="`/${item.to}`"
        :aria-current-value="activeSection === item.to.slice(1) ? 'location' : 'false'"
        :title="item.label"
        class="dock-link focus-ring interactive"
      >
        <Icon :name="item.icon" />
        <span class="sr-only min-[860px]:not-sr-only">{{ item.label }}</span>
      </NuxtLink>
      <NuxtLink
        v-for="item in pageLinks"
        :key="item.to"
        :to="item.to"
        :target="item.target"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        :external="item.external"
        :title="item.label"
        class="dock-link focus-ring interactive"
      >
        <Icon :name="item.icon" />
        <span class="sr-only min-[860px]:not-sr-only">{{ item.label }}</span>
      </NuxtLink>
    </div>

    <span class="mx-1 hidden h-5 w-px bg-border/70 sm:block" />
    <div class="hidden items-center gap-0.5 sm:flex">
      <a
        v-for="item in socialLinks"
        :key="item.to"
        :href="item.to"
        :target="item.target"
        rel="noopener noreferrer"
        :aria-label="item.label"
        :title="item.label"
        class="focus-ring interactive flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <Icon :name="item.icon" />
      </a>
    </div>
    <span class="mx-0.5 h-5 w-px bg-border/70 sm:mx-1" />
    <NavModeToggle />
  </nav>
</template>

<style scoped>
.dock-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 999px;
  color: var(--muted-foreground);
  font-size: 14px;
  font-weight: 500;
  width: clamp(36px, 11vw, 44px);
  height: 40px;
}
.dock-link .iconify {
  font-size: 19px;
}
.dock-link:hover {
  color: var(--foreground);
  background: var(--accent);
}
.dock-link:is([aria-current="location"], [aria-current="page"]) {
  background: #bb5130;
  color: white;
}
.dark .dock-link:is([aria-current="location"], [aria-current="page"]) {
  background: var(--clay);
  color: var(--background);
}
@media (min-width: 860px) {
  .dock-link {
    width: auto;
    height: 36px;
    padding-inline: 12px;
  }
  .dock-link .iconify {
    font-size: 16px;
  }
}
</style>
