const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskMessage = document.querySelector("#taskMessage");

function createTaskItem(taskText) {
    const item = document.createElement("li");
    item.classList.add("task-item");

    const text = document.createElement("span");
    text.classList.add("task-text");
    text.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-button");
    deleteButton.textContent = "X";

    item.appendChild(text);
    item.appendChild(deleteButton);

    return item;
}

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.focus();
        return;
    }

    const taskItem = createTaskItem(taskText);
    taskList.appendChild(taskItem);

    taskInput.value = "";
    taskInput.focus();
});

taskList.addEventListener("click", function (event) {
    if (!event.target.classList.contains("delete-button")) {
        return;
    }

    const taskItem = event.target.closest(".task-item");
    taskItem.classList.add("fade-out");

    setTimeout(function () {
        taskItem.remove();
    }, 350);
});

taskList.addEventListener("mouseover", function (event) {
    const taskItem = event.target.closest(".task-item");

    if (taskItem && !taskItem.contains(event.relatedTarget)) {
        taskItem.classList.add("highlight");
    }
});

taskList.addEventListener("mouseout", function (event) {
    const taskItem = event.target.closest(".task-item");

    if (taskItem && !taskItem.contains(event.relatedTarget)) {
        taskItem.classList.remove("highlight");
    }
});
