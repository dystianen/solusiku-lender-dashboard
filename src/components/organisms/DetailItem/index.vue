<template>
  <div class="tw-grid tw-grid-cols-12">
    <h5 class="tw-text-neutral-2 tw-col-span-4">{{ label }}</h5>
    <span class="tw-col-span-1">:</span>
    <h5 class="tw-text-neutral-2 tw-col-span-7">
      <slot />
    </h5>
  </div>
</template>

<script setup>
defineProps({
  label: String
})
</script>
