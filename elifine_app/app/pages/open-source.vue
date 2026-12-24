<template>
  <UPage>
    <UPageHero title="Open Source Tools" />
    <UPageSection :ui="{ container: 'pt-0!' }">
      <UPageGrid class="lg:grid-cols-2">
        <UPageCard
          v-for="tool in tools"
          :key="tool.stem"
          :data-testid="`tool-card-${tool.stem}`"
          :description="tool.description"
        >
          <template #title>
            <h2>{{ tool.title }}</h2>
          </template>
          <template #footer>
            <div class="flex flex-wrap gap-2">
              <UButton
                data-testid="github-link"
                :to="tool.githubUrl"
                target="_blank"
                icon="i-simple-icons-github"
                label="GitHub"
                color="neutral"
              />
              <UButton
                data-testid="info-link"
                :to="tool.infoUrl"
                target="_blank"
                label="More information"
                color="neutral"
                variant="outline"
              />
            </div>
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
useSeoMeta({ title: "Open Source Tools" });

const { data: tools } = await useAsyncData("open-source", () => queryCollection("openSource").all());

if (!tools.value) {
  throw createError({
    status: 500,
    statusText: "This page couldn't be loaded",
    message: "Check your connection, then reload the page.",
    fatal: true,
  });
}
</script>
