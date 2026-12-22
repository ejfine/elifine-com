<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="navLinks" />
      <UMain class="py-10">
        <slot />
      </UMain>
      <AppFooter />
    </UContainer>
  </div>
</template>
