<template>
  <UApp>
    <AppHeader :links="navLinks" />
    <UMain>
      <UContainer>
        <UPage>
          <UError as="div" class="wrap-anywhere" :error="error" />
        </UPage>
      </UContainer>
    </UMain>
    <AppFooter />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{ error: NuxtError }>();

useHead({ htmlAttrs: { lang: "en" } });

useSeoMeta({ title: "Page not found - Eli Fine" });
</script>
