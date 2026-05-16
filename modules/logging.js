export default {
  name: "Logging",
  requires: ["Core"],
  register(container) {
    // Демонстрация transient: каждый вызов get даёт новый объект
    container.addTransient("logger.instance", () => ({
      id: Math.random().toString(36).substring(2, 8),
      log(msg) {
        console.log(`[${this.id}] ${msg}`);
      },
    }));

    container.addSingleton("action.logging", (c) => {
      // Доказательство: получаем два экземпляра transient
      const loggerA = c.get("logger.instance");
      const loggerB = c.get("logger.instance");
      const isSame = loggerA === loggerB;

      console.log(
        `[Logging модуль] Transient-экземпляры одинаковы? ${isSame} (ожидается false)`,
      );

      return {
        title: "Проверка журнала событий",
        async execute() {
          const logger = c.get("logger.instance");
          logger.log("Сообщение из модуля журналирования");
        },
      };
    });
  },
  async init(container) {},
};
