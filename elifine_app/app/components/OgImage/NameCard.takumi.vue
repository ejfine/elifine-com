<template>
  <div class="relative flex h-full w-full flex-col justify-between bg-slate-900 py-16 pr-16 pl-24">
    <div class="absolute top-0 left-0 h-full w-4 bg-cyan-400" />
    <div class="flex items-center gap-8">
      <img src="/images/eli-headshot.png" width="160" height="160" class="rounded-full" />
      <span class="text-5xl font-bold text-white">Eli Fine</span>
    </div>
    <div class="flex flex-col gap-6">
      <span class="text-6xl font-bold text-white">{{ title }}</span>
      <span class="text-[26px] text-slate-300">{{ description }}</span>
    </div>
    <span class="text-3xl text-cyan-400">elifine.com</span>
  </div>
</template>

<script setup lang="ts">
const { description = "Laboratory Automation, Software & Informatics Consulting" } = defineProps<{
  title: string;
  description?: string;
}>();
</script>
