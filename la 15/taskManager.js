export class TaskManager {
  constructor(data) {
    this.tasks = data.tasks || {};       // объект: id → task
    this.nextId = data.nextId || 1;
    this.categoryCount = {};             // объект: category → number
    this.recalculateStats();
  }

  recalculateStats() {
    this.categoryCount = {};
    for (const id in this.tasks) {
      const cat = this.tasks[id].category;
      if (!this.categoryCount[cat]) this.categoryCount[cat] = 0;
      this.categoryCount[cat]++;
    }
  }

  add(text, category) {
    if (!text.trim()) return;

    const id = this.nextId++;
    this.tasks[id] = {
      id,
      text,
      category,
      createdAt: new Date().toLocaleString()
    };

    this.recalculateStats();
  }

  delete(id) {
    delete this.tasks[id];
    this.recalculateStats();
  }

  clear() {
    this.tasks = {};
    this.nextId = 1;
    this.categoryCount = {};
  }

  filter(search, category) {
    const result = {};

    for (const id in this.tasks) {
      const t = this.tasks[id];

      if (category !== "Все" && t.category !== category) continue;

      if (search && !t.text.toLowerCase().includes(search.toLowerCase())) continue;

      result[id] = t;
    }
    return result;
  }

  exportJson() {
    return JSON.stringify(this.tasks, null, 2);
  }

  importJson(str) {
    try {
      const obj = JSON.parse(str);
      for (const id in obj) {
        const t = obj[id];
        this.add(t.text || "Без названия", t.category || "Другое");
      }
    } catch {
      alert("Неверный JSON");
    }
  }
}
