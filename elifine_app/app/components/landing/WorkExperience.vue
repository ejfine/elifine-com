<template>
  <UPageSection
    data-testid="home-experience"
    :title="experience.title"
    :ui="{ container: 'pt-0! gap-6 sm:gap-6', title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium' }"
  >
    <ul class="flex flex-col gap-4 sm:gap-3">
      <li
        v-for="role in experience.items"
        :key="role.position"
        class="flex flex-col sm:flex-row sm:items-center sm:gap-3 text-sm text-muted"
      >
        <span class="shrink-0">{{ role.date }}</span>
        <USeparator class="hidden sm:block sm:flex-1" />
        <span>
          {{ role.position }} at
          <ULink v-if="role.company.url" :to="role.company.url" target="_blank" class="font-medium text-primary">
            {{ role.company.name }}
          </ULink>
          <span v-else class="font-medium">{{ role.company.name }}</span>
          <span data-testid="employer-logo" class="ms-1.5 inline-flex align-text-bottom">
            <UColorModeImage
              :light="role.company.logo.light"
              :dark="role.company.logo.dark"
              alt=""
              height="16"
              class="h-4 w-auto"
            />
          </span>
        </span>
      </li>
    </ul>
  </UPageSection>
</template>

<script setup lang="ts">
import type { IndexCollectionItem } from "@nuxt/content";

defineProps<{ experience: IndexCollectionItem["experience"] }>();
</script>
