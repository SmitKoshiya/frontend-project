const priorityInput =
document.getElementById("priorityInput");
let tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function () {

    let taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    let newTask = {
    id: Date.now(),
    title: taskName,
    priority: priority,
    completed: false
};


    tasks.push(newTask);

    displayTasks();

    taskInput.value = "";
});

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        let div = document.createElement("div");

        div.className = "task-item";

        div.innerHTML = `
    <span>
        ${task.title} - ${task.priority}
    </span>
`;

    
        taskList.appendChild(div);

    });

}
