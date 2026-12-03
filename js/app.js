
const taskInput = document.querySelector("#taskInput");
const addButton = document.querySelector("#addButton");
const taskList = document.querySelector("#taskList");
const errorMessage = document.querySelector("#errorMessage");

const total = document.querySelector("#total");
const completed = document.querySelector("#completed");
const pending = document.querySelector("#pending");

const progress = document.querySelector("#progress");
const percentage = document.querySelector("#percentage");

function updateProgress() {

    const tasks = taskList.querySelectorAll(".task-item");

    const totalTasks = tasks.length;

    const completedTasks = taskList.querySelectorAll(".task-item.completed").length;

    const pendingTasks = totalTasks - completedTasks;

    let percent = 0;

    if (totalTasks > 0) {
        percent = Math.round((completedTasks / totalTasks) * 100);
    }

    total.textContent = totalTasks;
    completed.textContent = completedTasks;
    pending.textContent = pendingTasks;

    progress.style.width = percent + "%";

    percentage.textContent = percent + " % completado";
}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Debes escribir una tarea.";
        return;
    }

    errorMessage.textContent = "";

    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");

    const taskName = document.createElement("span");
    taskName.classList.add("task-text");
    taskName.textContent = taskText;

    const taskButtons = document.createElement("div");
    taskButtons.classList.add("task-buttons");

    const completeButton = document.createElement("button");
    completeButton.classList.add("complete-button");
    completeButton.textContent = "Completar";

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "Eliminar";

    taskButtons.append(completeButton, deleteButton);

    taskItem.append(taskName, taskButtons);

    taskList.append(taskItem);

    taskInput.value = "";

    updateProgress();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

taskList.addEventListener("click", function(event) {

    const button = event.target;

    const taskItem = button.closest(".task-item");

    if (!taskItem) {
        return;
    }

    if (button.classList.contains("complete-button")) {

        taskItem.classList.toggle("completed");

        if (taskItem.classList.contains("completed")) {
            button.textContent = "Completada";
            button.disabled = true;
        }

    }

    if (button.classList.contains("delete-button")) {

        taskItem.remove();

    }

    updateProgress();

});
