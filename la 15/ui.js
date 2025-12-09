export function renderTasks(listElem, tasksObj, deleteFn) {
  listElem.innerHTML = "";

  for (const id in tasksObj) {
    const t = tasksObj[id];
    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <span class="category">${t.category}</span>
        ${t.text}
        <div class="meta">${t.createdAt}</div>
      </div>
      <button data-id="${t.id}">Удалить</button>
    `;

    li.querySelector("button").onclick = () => deleteFn(t.id);

    listElem.appendChild(li);
  }
}

export function renderStats(statsElem, manager) {
  statsElem.innerHTML = `Всего задач: ${Object.keys(manager.tasks).length} <br>`;

  for (const cat in manager.categoryCount) {
    statsElem.innerHTML += `${cat}: ${manager.categoryCount[cat]} &nbsp;&nbsp;`;
  }
}
