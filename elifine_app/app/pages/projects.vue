<template>
  <UPage>
    <UPageHero :title="title" />
    <UPageSection :ui="{ container: 'pt-0!' }">
      <UPageCard
        v-for="project in projects"
        :key="project.stem"
        :data-testid="`project-card-${project.stem}`"
        orientation="horizontal"
        :ui="{ wrapper: 'max-lg:order-last' }"
      >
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
        <NuxtImg
          :src="project.image.src"
          :alt="project.image.alt"
          width="1280"
          height="800"
          sizes="400px sm:640px lg:400px"
          densities="1x 2x"
          class="w-full rounded-lg"
        />
      </UPageCard>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
const title = "Projects";
useSeoMeta({ title });
defineOgImage("NameCard", { title });

const { data: projects } = await useAsyncData("projects", () => queryCollection("projects").all());

if (!projects.value) {
  throw contentLoadError();
}
</script>
