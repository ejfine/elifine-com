<template>
  <UFooter :ui="{ left: 'text-muted text-xs' }">
    <template #left>{{ footer.credits }}</template>
    <template #right>
      <UButton v-for="link of footer.links" :key="link.to" size="xs" color="neutral" variant="ghost" v-bind="link" />
    </template>
  </UFooter>
</template>

<script setup lang="ts">
const { footer } = useAppConfig();
</script>
