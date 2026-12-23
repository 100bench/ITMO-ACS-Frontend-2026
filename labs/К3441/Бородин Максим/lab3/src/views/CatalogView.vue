<script setup>
import SpriteIcon from '../components/SpriteIcon.vue';
import { reactive, ref, watch } from 'vue';
import { api, apiError } from '../api.js';
import { recipeQuery } from '../recipeQuery.js';
import RecipeCard from '../components/RecipeCard.vue';

const recipes = ref([]);
const loading = ref(true);
const error = ref('');
const filters = reactive({ query: '', type: '', difficulty: '', ingredient: '' });

// при изменении формы отменяем предыдущий запрос и передаём фильтры в axios
watch(filters, (values, previous, onCleanup) => {
  const controller = new AbortController();
  const { signal } = controller;
  const timer = setTimeout(async () => {
    loading.value = true;
    error.value = '';
    try {
      const params = recipeQuery(values);
      const { data } = await api.get('/recipes', { params, signal });
      if (!signal.aborted) recipes.value = data;
    } catch (cause) {
      if (!signal.aborted) error.value = apiError(cause);
    } finally {
      if (!signal.aborted) loading.value = false;
    }
  }, previous ? 250 : 0);

  onCleanup(() => {
    clearTimeout(timer);
    controller.abort();
  });
}, { immediate: true });

function resetFilters() {
  Object.assign(filters, { query: '', type: '', difficulty: '', ingredient: '' });
}
</script>

<template>
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">Готовим вместе</span>
        <h1>Рецепты, к которым хочется возвращаться</h1>
        <p>Ищите идеи для завтрака, обеда и ужина, сохраняйте любимое и делитесь впечатлениями.</p>
        <a class="btn btn-primary btn-lg" href="#recipes"><SpriteIcon name="search" />Найти рецепт</a>
      </div>
      <div class="hero-art"><img src="/assets/pasta.png" alt="Паста с томатами и базиликом"></div>
    </div>
  </section>
  <section id="recipes" class="section container" aria-labelledby="recipes-title">
    <div class="section-heading"><div><span class="eyebrow">Каталог</span><h2 id="recipes-title">Все рецепты</h2><p>Простые блюда на каждый день.</p></div></div>
    <div class="search-layout">
      <form class="panel" role="search" @submit.prevent>
        <h3>Фильтры</h3>
        <label class="form-label" for="query">Поиск по рецепту</label>
        <input id="query" v-model="filters.query" class="form-control mb-3" type="search" placeholder="Например, йогурт">
        <label class="form-label" for="type">Тип блюда</label>
        <select id="type" v-model="filters.type" class="form-select mb-3">
          <option value="">Любой</option><option value="завтрак">Завтрак</option><option value="основное">Основное</option><option value="салат">Салат</option><option value="десерт">Десерт</option>
        </select>
        <label class="form-label" for="difficulty">Сложность</label>
        <select id="difficulty" v-model="filters.difficulty" class="form-select mb-3">
          <option value="">Любая</option><option value="легко">Легко</option><option value="средне">Средне</option>
        </select>
        <label class="form-label" for="ingredient">Ингредиент</label>
        <input id="ingredient" v-model="filters.ingredient" class="form-control mb-3" type="search" placeholder="Например, томаты">
        <button class="btn btn-outline-primary w-100" type="button" @click="resetFilters">Сбросить</button>
      </form>
      <div>
        <p v-if="loading" class="result-info" role="status">Загружаем рецепты...</p>
        <p v-else-if="error" class="error-state" role="alert">{{ error }}</p>
        <template v-else>
          <p class="result-info" role="status" aria-live="polite">Найдено рецептов: {{ recipes.length }}</p>
          <div v-if="recipes.length" class="recipe-grid"><RecipeCard v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" /></div>
          <p v-else class="empty-state">По этим условиям рецепты не найдены. Попробуйте изменить фильтры.</p>
        </template>
      </div>
    </div>
  </section>
</template>
