// To add a project, add one object to this array.
const projects = [
  {
    "title": "Login & Registration System",
    "icon": "🔐",
    "description": "A user authentication application that allows users to register, log in and access their accounts through a database-connected system.",
    "tags": [
      "Python",
      "Flask",
      "MySQL"
    ],
    "link": "https://github.com/jananiv603-sudo/Simple_Login_Registration"
  },
  {
    "title": "Library Management System",
    "icon": "📚",
    "description": "An application designed to organise library records, manage book information and simplify library management operations.",
    "tags": [
      "Python",
      "Apache",
      "MySQL",
      "XAMPP",
      "PHP"
    ],
    "link": "https://github.com/jananiv603-sudo/library"
  },
  {
    "title": "AI Matrimonial Matching System",
    "icon": "💍",
    "description": "An AI-powered matrimonial application that evaluates profile compatibility and helps identify suitable matches based on profile attributes.",
    "tags": [
      "Python",
      "SQLite",
      "Ollama",
      "Llama",
      "AI"
    ],
    "link": "https://github.com/jananiv603-sudo/VIVAHA_AI"
  }
];

const container = document.querySelector(".projects-container");
const filterButtons = document.querySelectorAll(".filters button");
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");

function renderProjects(tag = "All") {
    const matches = tag === "All" ? projects : projects.filter(p => p.tags.includes(tag));
    container.innerHTML = matches.map((p, i) => `
        <article class="project-card">
            <div class="project-number">${String(i + 1).padStart(2, "0")}</div>
            <div class="project-icon">${p.icon}</div>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <h4>Technologies Used</h4>
            <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
            <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="project-btn">View Project</a>
        </article>`).join("");
}

function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.toggle("active", b === button));
    renderProjects(button.dataset.tag);
}));

renderProjects();

// =====================================
// WEEK 3 - FETCH GITHUB REPOSITORIES
// =====================================

async function loadRepos() {

    const reposContainer = document.getElementById(
        "github-repos-container"
    );

    const reposStatus = document.getElementById(
        "repos-status"
    );

    const githubURL =
    "https://api.github.com/users/jananiv603-sudo/repos";
    try {

        // Show loading message
        reposStatus.textContent = "Loading repositories...";

        // Fetch data from GitHub API
        const response = await fetch(githubURL);

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Unable to fetch GitHub repositories.");
        }

        // Convert response into JSON
        const repos = await response.json();

        // Sort repositories by latest update
        repos.sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );

        // Clear previous content
        reposContainer.innerHTML = "";

        // Handle empty repositories
        if (repos.length === 0) {
            reposStatus.textContent = "No public repositories found.";
            return;
        }

        // Display repository cards
        repos.forEach(repo => {

            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description yet.";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent =
                "⭐ Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.href = repo.html_url;
            link.textContent = "View Repository →";
            link.className = "project-btn";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(language);
            card.appendChild(stars);
            card.appendChild(link);

            reposContainer.appendChild(card);

        });

        // Remove loading message
        reposStatus.textContent = "";

    } catch (error) {

        console.error("GitHub API Error:", error);

        reposStatus.textContent =
            "Sorry! Unable to load repositories. Please try again later.";

    }
}

// Call the function
loadRepos();
// =====================================
// WEEK 3 - DARK MODE FUNCTIONALITY
// =====================================

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme when the page opens
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
} else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "🌙";
}

// Switch between light and dark mode
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";

    }

});