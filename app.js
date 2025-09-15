const API_URLS = {
  workout: "https://specialttyservices.onrender.com/api/workouts",
  food: "https://specialttyservices.onrender.com/api/foods",
};

document.addEventListener("DOMContentLoaded", () => {
  setupNav("home-nav", "home-section");
  setupNav(
    "workout-nav",
    "workout-section",
    "workout-container",
    API_URLS.workout,
    "workout"
  );
  setupNav("food-nav", "food-section", "food-container", API_URLS.food, "food");
  setupNav(
    "meditation-nav",
    "meditation-section",
    "meditation-container",
    API_URLS.meditation,
    "meditation"
  );

  // Dark mode toggle
  document.getElementById("dark-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  // PWA install handler
  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById("install-btn").style.display = "block";
  });

  document.getElementById("install-btn").addEventListener("click", async () => {
    document.getElementById("install-btn").style.display = "none";
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log("User response to install:", outcome);
    deferredPrompt = null;
  });
});

// Function to show/hide sections based on navigation
function setupNav(navId, sectionId, containerId, apiUrl, type) {
  document.getElementById(navId).addEventListener("click", () => {
    document.querySelectorAll("section").forEach((sec) => {
      sec.style.display = "none";
    });
    document.getElementById(sectionId).style.display = "block";
    if (containerId && apiUrl) {
      fetchData(apiUrl, containerId, type);
    }
  });
}

function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll("section").forEach((sec) => {
    sec.style.display = "none";
  });

  // Show the requested section
  document.getElementById(sectionId).style.display = "block";
}

async function fetchData(url, containerId, type = "default") {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const container = document.getElementById(containerId);
    container.innerHTML = data.map((item) => renderCard(item, type)).join("");
  } catch (err) {
    console.error("Failed to fetch data:", err);
    document.getElementById(containerId).textContent = "Failed to load data.";
  }
}

function renderCard(item, type) {
  switch (type) {
    case "food":
      return `
          <div class="card">
            <h2>${item.name}</h2>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Health Benefits:</strong> ${
              item.health_benefits || "N/A"
            }</p>
            <p><strong>Best For:</strong> ${item.best_for || "N/A"}</p>
            <p><strong>Spiritual Message:</strong> ${
              item.spiritual_message || "N/A"
            }</p>
            <p><strong>Nutrition Facts:</strong> ${
              item.nutrition_facts || "N/A"
            }</p>
            <p><strong>Season:</strong> ${item.season || "N/A"}</p>
            ${
              item.image_url
                ? `<img src="${item.image_url}" alt="${item.name}" style="max-width: 200px; border-radius: 8px;" />`
                : ""
            }
          </div>`;
    case "workout":
      return `
          <div class="card">
            <h3>${item.title || item.name}</h3>
            <p><strong>Category:</strong> ${item.type || item.category}</p>
            <p><strong>Duration:</strong> ${
              item.duration_minutes || item.cooking_time || "N/A"
            }</p>
            <p><strong>Difficulty:</strong> ${item.difficulty || "N/A"}</p>
            <p>${item.description || "No description available."}</p>
            ${
              item.image_url
                ? `<img src="${item.image_url}" alt="${
                    item.title || item.name
                  }" style="max-width: 200px;" />`
                : ""
            }
          </div>`;

    default:
      return `<div class="card"><p>Unknown item type.</p></div>`;
  }
}
