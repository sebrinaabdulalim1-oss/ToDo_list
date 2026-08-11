let tasks = [];

let input = document.getElementById("taskInput");
let addTask = document.getElementById("addTask");

let task_List = document.getElementById("taskList");


function addTasks() {

    let task = input.value;

    if (task == "") {
        alert("Enter a task");
        return;
    }

    tasks.push(task);

    console.log(tasks);

    input.value = "";

    displayTasks();
}


function displayTasks() {

    task_List.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let taskText = document.createElement("span");
        taskText.textContent = task;


        // EDIT BUTTON

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {

            let newTask = prompt(
                "Edit your task",
                tasks[index]
            );

            if (newTask !== null && newTask !== "") {

                tasks[index] = newTask;

                console.log(tasks);

                displayTasks();
            }
        });



        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            tasks.splice(index, 1);

            console.log(tasks);

            displayTasks();
        });



        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        task_List.appendChild(li);
    });
}



addTask.addEventListener("click", addTasks);