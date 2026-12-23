<template>
  <UApp>
    <AppHeader :links="navLinks" />
    <UMain>
      <UContainer>
        <UPage>
          <UError as="div" data-testid="site-error" class="wrap-anywhere" :error="error" />
        </UPage>
      </UContainer>
    </UMain>
    <AppFooter />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const { error } = defineProps<{ error: NuxtError }>();

useHead({ htmlAttrs: { lang: "en" } });

useSeoMeta({ title: () => `${error.status === 404 ? "Page not found" : "Something went wrong"} - Eli Fine` });
</script>
