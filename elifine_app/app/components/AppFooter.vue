<template>
  <UFooter :ui="{ left: 'text-muted text-xs' }">
    <template #left>{{ footer.credits }}</template>
    <template #right>
      <ObfuscatedLink
        kind="email"
        :label="undefined"
        icon="i-lucide-mail"
        aria-label="Email Eli Fine"
        size="xs"
        color="neutral"
        variant="ghost"
      />
      <UButton v-for="link of footer.links" :key="link.to" size="xs" color="neutral" variant="ghost" v-bind="link" />
    </template>
  </UFooter>
</template>

<script setup lang="ts">
const { footer } = useAppConfig();
</script>
