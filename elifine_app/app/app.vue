<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const colorMode = useColorMode();

useHead({ htmlAttrs: { lang: "en" } });

useSeoMeta({
  titleTemplate: "%s - Eli Fine",
  // colors a phone browser's own bar; keep these equal to the page background in each mode (white and slate-900)
  themeColor: () => (colorMode.value === "dark" ? "#0f172b" : "#ffffff"),
});
</script>
