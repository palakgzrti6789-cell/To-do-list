function addTask() {
    const taskInput = document.getElementById("inputTask");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = document.createElement("li");

    const taskList = document.getElementById("taskList");
    taskList.appendChild(newTask);

    newTask.textContent = taskText;

    taskInput.value = "";

    deleteTask(newTask);
}

function deleteTask(newTask) {
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    newTask.appendChild(deleteBtn);

    deleteBtn.onclick = function () {
        newTask.remove();
    };
}