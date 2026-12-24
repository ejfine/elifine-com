<template>
  <span v-if="link" class="inline-flex items-center gap-1">
    <UButton :label="link.text" v-bind="$attrs" :to="link.href" :target="link.opensInNewTab ? '_blank' : undefined" />
    <UButton
      v-if="copyable"
      icon="i-lucide-copy"
      color="neutral"
      variant="ghost"
      size="sm"
      :data-testid="`copy-${kind}`"
      :aria-label="`Copy ${link.text}`"
      @click="copyLinkText(link.text)"
    />
  </span>
  <UButton v-else label="Loading…" v-bind="$attrs" disabled :data-testid="`contact-placeholder-${kind}`" />
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

// In the template, an attribute before v-bind="$attrs" is a default the caller can replace; one after it is fixed.
defineOptions({ inheritAttrs: false });

const { kind } = defineProps<{ kind: ContactKind; copyable?: boolean }>();

// Assembled only after mount, so neither the prerendered HTML nor the hydration payload contains it.
const link = ref<ContactLink>();
onMounted(() => {
  link.value = contactLink({ kind, details: CONTACT_DETAILS });
});

// Calling the auto-imported copyToClipboard inline in the template compiles to a branch that coverage can never take.
function copyLinkText(text: string): void {
  copyToClipboard(text, `Copied ${text}`);
}
</script>
