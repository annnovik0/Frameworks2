import test from "node:test";
import assert from "node:assert/strict";
import { Container } from "../src/container.js";

test("Контейнер внедряет зависимости, а не создаёт вручную", () => {
  const container = new Container();

  // Регистрируем службу
  container.addSingleton("storage", () => {
    return { values: [] };
  });

  // Регистрируем модуль, который ПОЛУЧАЕТ зависимость из контейнера
  container.addTransient("action.test", (c) => {
    // Ключевое: не создаёт storage вручную, а получает из контейнера
    const storage = c.get("storage");
    return {
      execute: () => storage.values.push("test"),
    };
  });

  const action = container.get("action.test");
  const storage = container.get("storage");

  action.execute();

  // Проверяем, что storage был внедрён, а не создан заново
  assert.equal(storage.values.length, 1);
  assert.equal(storage.values[0], "test");
});

test("Singleton возвращает тот же экземпляр", () => {
  const container = new Container();

  let instanceCount = 0;
  container.addSingleton("counter", () => {
    instanceCount++;
    return { id: instanceCount };
  });

  const a = container.get("counter");
  const b = container.get("counter");

  assert.equal(a.id, b.id);
  assert.equal(instanceCount, 1);
});

test("Transient возвращает новый экземпляр каждый раз", () => {
  const container = new Container();

  let instanceCount = 0;
  container.addTransient("counter", () => {
    instanceCount++;
    return { id: instanceCount };
  });

  const a = container.get("counter");
  const b = container.get("counter");

  assert.notEqual(a.id, b.id);
  assert.equal(instanceCount, 2);
});
