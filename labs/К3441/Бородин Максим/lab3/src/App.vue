<script setup>
import SiteHeader from './components/SiteHeader.vue';
</script>

<template>
  <a class="skip-link" href="#main">Перейти к содержимому</a>
  <SiteHeader />
  <!-- при смене рецепта создаём новую страницу со своим состоянием формы -->
  <main id="main"><RouterView :key="$route.path" /></main>
  <footer class="site-footer">
    <div class="container"><span>Вкусно вместе</span><span>Бородин Максим, К3441 · 2026</span></div>
  </footer>
</template>
