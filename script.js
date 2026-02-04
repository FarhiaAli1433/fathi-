
//==============================
// Plant data (Objects & Arrays)
// ==============================

const plants = [
  { name: "Tomato", climate: "tropical", soil: "loam", water: "Daily" },
  { name: "Patatos", climate: "dry", soil: "sandy", water: "Weekly" },
  { name: "Lettuce", climate: "temperate", soil: "clay", water: "Every 2 days" }
];

// ==============================
// Form handling & filtering
// ==============================
document.getElementById("gardenForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const climate = document.getElementById("climate").value;
  const soil = document.getElementById("soil").value;

  const result = plants.filter(
    p => p.climate === climate && p.soil === soil
  );

  displayRecommendations(result);
});

// ==============================
// DOM update (Recommendations)
// ==============================
function displayRecommendations(list) {
  const div = document.getElementById("recommendations");
  div.innerHTML = "";

  if (list.length === 0) {
    div.textContent = "No plants available for selected conditions.";
    return;
  }

  list.forEach(p => {
    const item = document.createElement("p");
    item.textContent = `${p.name} – Watering: ${p.water}`;
    div.appendChild(item);
  });
}

// ==============================
// Drag & Drop (Garden Planner)
// ==============================
const plantItems = document.querySelectorAll(".plant");
const garden = document.getElementById("gardenArea");

plantItems.forEach(item => {
  item.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text", e.target.textContent);
  });
});

garden.addEventListener("dragover", e => e.preventDefault());

garden.addEventListener("drop", e => {
  e.preventDefault();

  const data = e.dataTransfer.getData("text");

  const newPlant = document.createElement("div");
  newPlant.textContent = data;
  newPlant.className = "planted";

  garden.appendChild(newPlant);
});

// ==============================
// Reminders (CRUD Operations)
// ==============================
let reminders = [];

document.getElementById("addReminder").addEventListener("click", () => {
  const text = document.getElementById("reminderText").value;

  if (text === "") {
    alert("Please enter a reminder");
    return;
  }

  reminders.push(text);
  document.getElementById("reminderText").value = "";
  updateReminders();
});

function updateReminders() {
  const list = document.getElementById("reminderList");
  list.innerHTML = "";

  reminders.forEach((r, i) => {
    const li = document.createElement("li");
    li.textContent = r;

    const del = document.createElement("button");
    del.textContent = "Cancel";
    del.onclick = () => {
      reminders.splice(i, 1);
      updateReminders();
    };

    li.appendChild(del);
    list.appendChild(li);
  });
}

// ==============================
// Dark / Light Mode (localStorage)
// ==============================
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
