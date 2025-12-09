import { TaskManager } from "./taskManager.js";
import { saveToStorage, loadFromStorage } from "./storage.js";
import { renderTasks, renderStats } from "./ui.js";

const manager = new TaskManager(loadFromStorage());

const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const searchInput = document.getElementById("searchInput");
const filterInput = document.getElementById("filterInput");
const importArea = document.getElementById("importArea");

const listElem = document.getElementById("taskList");
const statsElem = document.getElementById("stats");

function updateUI() {
  const filtered = manager.filter(searchInput.value, filterInput.value);
  renderTasks(listElem, filtered, (id) => {
    manager.delete(id);
    saveToStorage(manager);
    updateUI();
  });

  renderStats(statsElem, manager);
}

document.getElementById("addBtn").onclick = () => {
  manager.add(taskInput.value, categoryInput.value);
  taskInput.value = "";
  saveToStorage(manager);
  updateUI();
};

document.getElementById("clearBtn").onclick = () => {
  if (confirm("Удалить всё?")) {
    manager.clear();
    saveToStorage(manager);
    updateUI();
  }
};

searchInput.oninput = updateUI;
filterInput.onchange = updateUI;

document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([manager.exportJson()], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "tasks.json";
  a.click();
};

document.getElementById("importBtn").onclick = () => {
  manager.importJson(importArea.value);
  importArea.value = "";
  saveToStorage(manager);
  updateUI();
};

updateUI();
