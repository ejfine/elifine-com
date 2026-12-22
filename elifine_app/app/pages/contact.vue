<template>
  <div class="flex flex-col items-center justify-center gap-4">
    <p>If you're interested in my work or have any questions, feel free to reach out via email:</p>
    <ObfuscatedLink kind="email" variant="link" copyable />
    <p>or book a time to talk:</p>
    <ObfuscatedLink kind="scheduler" icon="i-lucide-calendar" />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({ title: "Contact" });
</script>
