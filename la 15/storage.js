export function saveToStorage(manager) {
  localStorage.setItem("taskData", JSON.stringify({
    tasks: manager.tasks,
    nextId: manager.nextId
  }));
}

export function loadFromStorage() {
  return JSON.parse(localStorage.getItem("taskData")) || { tasks: {}, nextId: 1 };
}
