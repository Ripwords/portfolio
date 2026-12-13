<script setup lang="ts">
import { socialLinks } from "~/lib/nav-links";
useSeoMeta({
  ogImage: "https://jjteoh.com/img/koi-preview.webp",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  title: "Backend Team Lead",
  description:
    "I’m JJ Teoh, backend team lead at Studio20 in Kuala Lumpur. Here are my projects, open source software and photos of the night sky.",
});
</script>
<template>
  <div>
    <SectionHero />
    <div class="wrap">
      <SectionProjects />
      <SectionExperience />
      <SectionWriting />
      <section id="contact" class="chapter grid gap-8 md:grid-cols-2">
        <div>
          <h2>Contact</h2>
          <a
            class="inline-flex items-center gap-2 mt-5 text-xl underline underline-offset-4"
            href="mailto:contact@jjteoh.com"
            >contact@jjteoh.com</a
          >
          <div class="flex flex-wrap gap-5 text-sm mt-8">
            <a v-for="link in socialLinks" :key="link.to" :href="link.to">{{ link.label }}</a>
          </div>
        </div>
        <ContactForm />
      </section>
      <footer class="py-8 flex items-center justify-between border-t text-sm">
        <span>© {{ new Date().getFullYear() }} JJ Teoh</span>
        <a href="#main" class="flex items-center gap-2"
          >Back to top <Icon name="lucide:arrow-up"
        /></a>
      </footer>
    </div>
  </div>
</template>
