<script setup lang="ts">
const pond = useTemplateRef("pond");
</script>
<template>
  <section
    id="hero"
    class="hero"
    @pointermove="pond?.follow($event)"
    @pointerdown="pond?.follow($event)"
    @pointerleave="pond?.returnHome($event)"
  >
    <KoiPond ref="pond" />
    <div class="wrap">
      <div class="intro">
        <h1>JJ Teoh</h1>
        <p>
          Hi, I’m JJ. I lead the backend team at <a href="#experience">Studio20</a> in Kuala Lumpur,
          Malaysia.
        </p>
        <p>
          I studied mechatronics and got into software at ViTrox, where I built a dashboard for
          monitoring sensors. These days I work with clients to figure out what they need and build
          it with my team.
        </p>
        <p>
          Outside work, you’ll find me on <a href="https://github.com/Ripwords">GitHub</a>
          as Ripwords or out with my telescope
          <NuxtLink to="/astrophotography">photographing the night sky</NuxtLink>.
        </p>
      </div>
    </div>
  </section>
</template>
