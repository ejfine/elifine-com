<template>
  <header data-testid="header-nav" class="fixed top-2 sm:top-4 left-1/2 -translate-x-1/2 z-10">
    <UNavigationMenu
      :items="links"
      variant="link"
      color="neutral"
      class="bg-muted/80 backdrop-blur-sm rounded-full px-2 sm:px-4 border border-muted/50 shadow-lg shadow-neutral-950/5"
      :ui="{ link: 'px-2 py-1' }"
    >
      <template #list-trailing>
        <UColorModeButton data-testid="color-mode-button" size="sm" class="rounded-full" />
      </template>
    </UNavigationMenu>
  </header>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

defineProps<{ links: NavigationMenuItem[] }>();
</script>
