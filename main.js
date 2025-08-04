const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Add task
function addTask() {
  if (inputBox.value.trim() === "") {
    alert("You must write something!");
  } else {
    let li = document.createElement("li");
    li.textContent = inputBox.value;

    // Delete button
    let span = document.createElement("span");
    span.textContent = "❌";
    li.appendChild(span);

    listContainer.appendChild(li);
    saveData();
  }
  inputBox.value = "";
}

// Toggle and delete task
listContainer.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

// Save to localStorage
function saveData() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}

// Show saved tasks on load
function showTasks() {
  listContainer.innerHTML = localStorage.getItem("tasks") || "";
}
showTasks();

// Allow Enter key to add task
inputBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
