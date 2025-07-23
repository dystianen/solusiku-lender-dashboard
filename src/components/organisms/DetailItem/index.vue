<template>
  <div
    class="tw-grid tw-grid-cols-12 tw-gap-x-2 tw-items-start tw-py-1 sm:tw-grid-cols-12 tw-text-sm"
  >
    <h5 class="tw-text-neutral-2 tw-col-span-12 sm:tw-col-span-4 xl:tw-col-span-3 tw-font-medium">
      {{ label }}
    </h5>
    <span class="tw-hidden sm:tw-inline-block sm:tw-col-span-1">:</span>
    <h5 class="tw-col-span-12 sm:tw-col-span-7 tw-break-words">
      <slot />
    </h5>
  </div>
</template>

<script setup>
defineProps({
  label: String
})
</script>
