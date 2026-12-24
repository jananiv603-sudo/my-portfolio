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
