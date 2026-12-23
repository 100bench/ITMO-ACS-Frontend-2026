import { test } from 'node:test';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import axios from 'axios';
import jsonServer from 'json-server';
import db from '../db.json' with { type: 'json' };
import { recipeQuery } from '../src/recipeQuery.js';

test('пустые поля не ограничивают каталог, спецсимволы ингредиента ищутся буквально', () => {
  assert.deepEqual(recipeQuery({ query: '   ', ingredient: '', type: '', difficulty: '' }), {});
  assert.deepEqual(recipeQuery({ query: '  соль & перец  ', ingredient: 'мука (г)' }),
    { q: 'соль & перец', ingredients_like: 'мука \\(г\\)' });
});

test('сервер совмещает поиск, ингредиент, тип и сложность', async (t) => {
  const app = jsonServer.create();
  app.use(jsonServer.router(db));
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port + '/recipes';
  async function ids(filters) {
    const { data } = await axios.get(url, { params: recipeQuery(filters) });
    return data.map((item) => item.id);
  }
  assert.deepEqual(await ids({ query: 'ЙОГУРТ' }), [6]);
  assert.deepEqual(await ids({ ingredient: 'чеснок' }), [1]);
  assert.deepEqual(await ids({ type: 'завтрак', difficulty: 'легко' }), [4, 6]);
  assert.deepEqual(await ids({ type: 'салат', difficulty: 'средне' }), []);
  assert.deepEqual(await ids({ query: 'Тык', ingredient: ' сливки ', type: 'основное', difficulty: 'средне' }), [3]);
  assert.deepEqual(await ids({ ingredient: '[' }), []);
});
