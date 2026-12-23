<template>
  <div data-testid="home-hero" class="flex flex-col items-center justify-center p-4">
    <h1 class="text-4xl font-bold mb-6">Welcome</h1>

    <p class="text-center text-lg max-w-2xl">
      Eli Fine provides boutique customized solutions for clients engaged in robotic automation, genomics, gene therapy,
      and genome engineering. He also creates custom software solutions to improve operational efficiency by automating
      routine tasks.
    </p>

    <div class="mt-6 flex flex-wrap justify-center gap-4">
      <ObfuscatedLink kind="scheduler" label="Book a call" />
      <ObfuscatedLink kind="email" label="Email me" />
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({ title: "Laboratory Automation, Software & Informatics Consulting" });
</script>
