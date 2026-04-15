const input = document.getElementById("taskinput");
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("tasklist")

// CRUD -Create, Read, Update, Delete

// Create- create a new task
addBtn.addEventListener("click", function(){
const newTask = input.value.trim();

if (newTask === "") {
    alert("please enter a task");
    return;
}
})

// const li = document.createElement("li");
// li.textContent = new TaskController;
// list.appendChild(li);

// const editBtn = document.createElement("button");
// editBtn.textContent = "Edit"
// editBtn.addEventListener("click", function(){
//     const updatedTask = prompt("Enter the updated task")
// })

// input.value ="";
// })

// // Read - display tasks (already done by default)

// // edit  - update a task
// const editBtn = document
