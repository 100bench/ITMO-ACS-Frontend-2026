// q ищет по всему рецепту, ingredients_like — только по ингредиентам
export function recipeQuery({ query = '', type, difficulty, ingredient = '' }) {
  const params = {};
  if (query.trim()) params.q = query.trim();
  if (type) params.type = type;
  if (difficulty) params.difficulty = difficulty;
  // json-server понимает _like как регулярное выражение, экранируем спецсимволы
  if (ingredient.trim()) params.ingredients_like = ingredient.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return params;
}
