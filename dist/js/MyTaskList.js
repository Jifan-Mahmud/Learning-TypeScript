"use strict";
console.log("My Task List");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
let tasks = [];
let nextId = 1;
function CrateSampleTask() {
    const sampleTask = [
        { title: "Buy groceries", completed: true },
        { title: "Finish TypeScript homework", completed: false },
        { title: "Call the dentist", completed: false },
        { title: "Water the plants", completed: false }
    ];
    sampleTask.forEach((task) => {
        const newTask = { id: nextId++, ...task };
        tasks.push(newTask);
    });
}
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task) => {
        const div = document.createElement("div");
        div.className = "task";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        div.appendChild(checkbox);
        const span = document.createElement("span");
        span.textContent = task.title;
        div.appendChild(span);
        taskList.appendChild(div);
    });
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (title) {
        const newTask = { id: nextId++, title, completed: false };
        tasks.push(newTask);
        input.value = "";
        renderTasks();
    }
});
CrateSampleTask();
renderTasks();
console.log(tasks);
//# sourceMappingURL=MyTaskList.js.map