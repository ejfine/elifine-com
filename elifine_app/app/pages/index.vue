<template>
  <UPage v-if="page">
    <UPageHero
      data-testid="home-hero"
      :description="page.description"
      :ui="{ headline: 'flex justify-center', body: 'mt-4', links: 'flex-col items-center' }"
    >
      <template #headline>
        <UColorModeAvatar
          class="size-18 ring ring-default ring-offset-3 ring-offset-(--ui-bg)"
          :light="global.picture.light"
          :dark="global.picture.dark"
          :alt="global.picture.alt"
        />
      </template>
      <template #title>
        <MDC :value="page.title" tag="span" unwrap="p" />
      </template>
      <template #body>
        <p data-testid="hero-credentials" class="text-sm text-muted text-balance">{{ page.credentials }}</p>
      </template>
      <template #links>
        <div data-testid="hero-contact-links" class="flex flex-wrap justify-center gap-2">
          <ObfuscatedLink kind="scheduler" label="Book a call" />
          <ObfuscatedLink kind="email" label="Email me" />
        </div>
        <div class="flex flex-wrap justify-center gap-4">
          <UButton v-for="link of footer.links" :key="link.to" color="neutral" variant="ghost" v-bind="link" />
        </div>
      </template>
    </UPageHero>
    <LandingWorkExperience :experience="page.experience" />
    <LandingTestimonials :testimonials="page.testimonials" />
  </UPage>
</template>

<script setup lang="ts">
const { footer, global } = useAppConfig();
const { data: page } = await useAsyncData("index", () => queryCollection("index").first());

if (!page.value) {
  throw createError({
    status: 500,
    statusText: "This page couldn't be loaded",
    message: "Check your connection, then reload the page.",
    fatal: true,
  });
}

useSeoMeta({ title: page.value.seo.title, description: page.value.seo.description });
</script>
