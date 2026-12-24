<template>
  <UPage v-if="page">
    <UPageHero data-testid="services-hero" :title="title">
      <template #links>
        <ObfuscatedLink kind="scheduler" label="Book a call" />
        <ObfuscatedLink kind="email" label="Email me" />
        <UButton to="/projects" label="View projects" color="neutral" variant="outline" />
      </template>
    </UPageHero>
    <UPageSection :ui="{ container: 'pt-0!' }">
      <div
        v-for="category in page.categories"
        :key="category.id"
        :data-testid="`service-category-${category.id}`"
        class="grid gap-4 lg:grid-cols-3 lg:gap-8"
      >
        <div>
          <h2 class="text-xl font-semibold tracking-tight text-highlighted lg:sticky lg:top-24">
            {{ category.title }}
          </h2>
        </div>
        <ul class="space-y-8 lg:col-span-2">
          <li v-for="service in category.services" :key="service.title" class="border-l border-default pl-6">
            <h3 class="text-lg font-semibold text-highlighted">{{ service.title }}</h3>
            <p class="mt-1 text-muted">{{ service.description }}</p>
          </li>
        </ul>
      </div>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
const title = "Services";
useSeoMeta({ title });
defineOgImage("NameCard", { title });

const { data: page } = await useAsyncData("services", () => queryCollection("services").first());

if (!page.value) {
  throw contentLoadError();
}
</script>
