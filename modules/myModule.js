export default {
  name: "myModule",
  requires: ["Core"], // зависимости
  register(container) {
    /* регистрация служб */
  },
  async init(container) {
    /* инициализация */
  },
};
