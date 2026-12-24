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
          <NuxtImg
            data-testid="employer-logo"
            :src="role.company.logo"
            alt=""
            width="20"
            height="20"
            class="ms-1.5 inline-block size-5 rounded-sm bg-white p-0.5 align-text-bottom"
          />
        </span>
      </li>
    </ul>
  </UPageSection>
</template>

<script setup lang="ts">
import type { IndexCollectionItem } from "@nuxt/content";

defineProps<{ experience: IndexCollectionItem["experience"] }>();
</script>
