/* ---------- TODO ---------- */
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    li.onclick = () => removeTask(index);
    taskList.appendChild(li);
  });
}

function addTask() {
  if (!taskInput.value) return;
  tasks.push(taskInput.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
}

function removeTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();

/* ---------- NOTEPAD ---------- */
const notePad = document.getElementById("notePad");
notePad.value = localStorage.getItem("notes") || "";

function saveNote() {
  localStorage.setItem("notes", notePad.value);
  alert("Notes saved");
}

/* ---------- CALCULATOR ---------- */
let expression = "";

function press(val) {
  expression += val;
  document.getElementById("calcDisplay").value = expression;
}

function calculate() {
  try {
    expression = eval(expression).toString();
    document.getElementById("calcDisplay").value = expression;
  } catch {
    document.getElementById("calcDisplay").value = "Error";
    expression = "";
  }
}