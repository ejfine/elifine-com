<template>
  <UPage>
    <UPageHero title="Projects" />
    <UPageSection :ui="{ container: 'pt-0!' }">
      <UPageCard v-for="project in projects" :key="project.stem" :data-testid="`project-card-${project.stem}`">
        <template #leading>
          <span class="text-sm text-muted">{{ project.year }}</span>
        </template>
        <template #title>
          <h2>{{ project.title }}</h2>
        </template>
        <template #description>
          <p>{{ project.description }}</p>
          <ul class="mt-4 list-disc space-y-2 pl-5">
            <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </template>
        <template #footer>
          <UButton data-testid="project-link" :to="project.url" label="Watch the video" color="neutral" />
        </template>
      </UPageCard>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
useSeoMeta({ title: "Projects" });

const { data: projects } = await useAsyncData("projects", () => queryCollection("projects").all());

if (!projects.value) {
  throw createError({
    status: 500,
    statusText: "This page couldn't be loaded",
    message: "Check your connection, then reload the page.",
    fatal: true,
  });
}
</script>
