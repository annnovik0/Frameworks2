/**
 * @typedef {Object} ModuleContract
 * @property {string} name - Уникальное имя модуля
 * @property {string[]} requires - Список имен требуемых модулей
 * @property {Function} register - Регистрация служб в контейнере, вызывается до init
 * @property {Function} init - Асинхронная инициализация, вызывается после регистрации всех модулей
 */

// Экспортируем символ для проверки в рантайме (опционально)
export const MODULE_CONTRACT_VERSION = "1.0.0";
