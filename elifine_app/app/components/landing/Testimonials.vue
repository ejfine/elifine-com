<template>
  <UPageSection data-testid="home-testimonials" :ui="{ container: 'px-0 pt-0!' }">
    <UCarousel
      ref="carousel"
      v-slot="{ item: testimonial }"
      :items="testimonials"
      :autoplay="motionPreference === 'reduce' ? false : { delay: 15000 }"
      loop
      dots
      :ui="{ viewport: '-mx-4 sm:-mx-12 lg:-mx-16 bg-elevated/50 max-w-(--ui-container)', container: 'items-center' }"
      @click="stopMoving"
    >
      <UPageCTA
        data-testid="testimonial"
        variant="naked"
        class="rounded-none"
        :description="testimonial.quote"
        :ui="{
          container: 'sm:py-12 lg:py-12 sm:gap-8',
          description: 'text-base! text-balance before:content-[open-quote] after:content-[close-quote]',
        }"
      >
        <UUser v-bind="testimonial.author" size="xl" class="justify-center" :ui="{ avatar: 'ring ring-default' }" />
      </UPageCTA>
    </UCarousel>
  </UPageSection>
</template>

<script setup lang="ts">
import type { IndexCollectionItem } from "@nuxt/content";

defineProps<{ testimonials: IndexCollectionItem["testimonials"] }>();

const motionPreference = usePreferredReducedMotion();
const carousel = useTemplateRef("carousel");

// Nuxt UI 4 stops autoplay for its arrows but not for its dots. Its v5 carousel does both, so this can probably go
// after that upgrade, along with its test: https://github.com/nuxt/ui/pull/7406
function stopMoving() {
  carousel.value?.emblaApi?.plugins().autoplay?.stop();
}
</script>
