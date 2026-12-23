<script setup>
defineProps({ name: { type: String, required: true } });
</script>

<template>
  <!-- оставляем ссылку на внешний спрайт, чтобы браузер мог найти symbol по id -->
  <svg class="icon" aria-hidden="true">
    <use :href="`/assets/sprite.svg#${name}`" />
  </svg>
</template>
