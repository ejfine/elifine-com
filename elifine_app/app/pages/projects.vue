<template>
  <UPage>
    <UPageSection>
      <UPageCard v-for="project in projects" :key="project.stem" :data-testid="`project-card-${project.stem}`">
        <template #footer>
          <UButton data-testid="project-link" :to="project.url" label="Watch the video" color="neutral" />
        </template>
      </UPageCard>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
const { data: projects } = await useAsyncData("projects", () => queryCollection("projects").all());
</script>
