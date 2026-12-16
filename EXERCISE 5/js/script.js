// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  const task = {};

  // 2- Set the description from the text field
  const descriptionInput = document.getElementById("description");
  task.description = descriptionInput.value;

  // 3- Set the priority from select field
  const prioritySelect = document.getElementById("priority");
  task.priority = prioritySelect.value;

  // 4- Add the new object to the array
  tasks.push(task);

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
