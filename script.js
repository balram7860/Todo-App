// DOM Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const datetime = document.getElementById("datetime");
const themeToggle = document.getElementById("themeToggle");
const quoteElement = document.getElementById("quote");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");
  
  tasks.push({ text: taskText, completed: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
});

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    
    const span = document.createElement("span");
    span.textContent = task.text;
    
    // Buttons
    const btnContainer = document.createElement("div");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Done";
    completeBtn.className = "completeBtn";
    completeBtn.onclick = () => toggleTask(index);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";
    deleteBtn.onclick = () => deleteTask(index);

    btnContainer.appendChild(completeBtn);
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnContainer);
    taskList.appendChild(li);
  });
}

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Toggle complete
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Edit task
function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// --- Show date & time ---
function updateDateTime() {
  const now = new Date();
  datetime.textContent = now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}
setInterval(updateDateTime, 1000);
updateDateTime();

// --- Dark Mode Toggle ---
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  let theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// --- Motivational Quote (API + fallback) ---
const fallbackQuotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Success is the sum of small efforts repeated daily.",
  "Believe in yourself and all that you are.",
  "Your limitation—it’s only your imagination.",
  "Don’t stop until you’re proud.",
  "Dream it. Wish it. Do it.",
  "Great things never come from comfort zones."
];

async function setDailyQuote() {
  try {
    // Free public API for quotes
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    quoteElement.textContent = `"${data.content}" — ${data.author}`;
  } catch (e) {
    // Fallback (offline quotes)
    let today = new Date();
    let index = today.getDate() % fallbackQuotes.length;
    quoteElement.textContent = `"${fallbackQuotes[index]}"`;
  }
}

setDailyQuote();
