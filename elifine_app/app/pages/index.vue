<template>
  <UPageHero v-if="page" data-testid="home-hero" :description="page.description">
    <template #title>
      <MDC :value="page.title" tag="span" unwrap="p" />
    </template>
    <template #links>
      <ObfuscatedLink kind="scheduler" label="Book a call" />
      <ObfuscatedLink kind="email" label="Email me" />
    </template>
  </UPageHero>
</template>

<script setup lang="ts">
useSeoMeta({ title: "Laboratory Automation, Software & Informatics Consulting" });

const { data: page } = await useAsyncData("index", () => queryCollection("index").first());
</script>
