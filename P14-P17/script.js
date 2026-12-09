// P16: Reusable JavaScript string functions
function formatName(name) {
  return name.trim().toLowerCase().split(" ")
    .filter(word => word !== "")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createSlug(text) {
  return text.trim().toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function truncateText(text, limit) {
  if (text.length <= limit) return text;
  return text.slice(0, limit).trim() + "...";
}

function maskEmail(email) {
  const parts = email.split("@");
  if (parts.length !== 2 || parts[0].length === 0) return "Invalid email";
  const username = parts[0];
  const visible = username.length <= 2 ? username.charAt(0) : username.slice(0, 2);
  return visible + "*".repeat(Math.max(1, username.length - visible.length)) + "@" + parts[1];
}

// P16 examples: view the results in the browser console.
console.log("Formatted name:", formatName("  sidharth damodar "));
console.log("Slug:", createSlug("My First Portfolio Project!"));
console.log("Short text:", truncateText("Learning JavaScript string methods", 20));
console.log("Masked email:", maskEmail("student@example.com"));

// P17: Portfolio project data array
const projects = [
  {
    id: 1,
    title: "Personal Portfolio",
    description: "A responsive website about me and my work.",
    category: "Web Design",
    technologies: ["HTML", "CSS"],
    completed: true,
    hours: 5
  },
  {
    id: 2,
    title: "Number Guessing Game",
    description: "A small game built using JavaScript.",
    category: "JavaScript",
    technologies: ["HTML", "CSS", "JavaScript"],
    completed: true,
    hours: 4
  },
  {
    id: 3,
    title: "Student Profile Page",
    description: "A simple page that introduces a student.",
    category: "Web Design",
    technologies: ["HTML", "CSS"],
    completed: false,
    hours: 3
  }
];

// map(): make a new array containing project titles.
const projectTitles = projects.map(project => project.title);
console.log("Project titles:", projectTitles);

// filter(): select only completed projects.
const completedProjects = projects.filter(project => project.completed);
console.log("Completed projects:", completedProjects);

// reduce(): calculate total hours spent on all projects.
const totalHours = projects.reduce((total, project) => total + project.hours, 0);
console.log("Total hours:", totalHours);

// Spread operator: add a project without changing the original array.
const newProject = {
  id: 4,
  title: "Weather App",
  description: "A page that displays weather information.",
  category: "JavaScript",
  technologies: ["HTML", "CSS", "JavaScript"],
  completed: false,
  hours: 6
};
const updatedProjects = [...projects, newProject];
console.log("Updated projects:", updatedProjects);

// Loop: print every project title.
for (let i = 0; i < projects.length; i++) {
  console.log("Project " + (i + 1) + ":", projects[i].title);
}

// Create project cards on the webpage.
const projectList = document.getElementById("project-list");
projects.forEach(project => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.tabIndex = 0;

  const image = document.createElement("div");
  image.className = "project-image";
  image.setAttribute("role", "img");
  image.setAttribute("aria-label", project.title + " colour illustration");

  const info = document.createElement("div");
  info.className = "project-info";

  const heading = document.createElement("h3");
  heading.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const category = document.createElement("span");
  category.className = "tag";
  category.textContent = project.category;

  const status = document.createElement("span");
  status.className = "tag";
  status.textContent = project.completed ? "Completed" : "In progress";

  info.append(heading, description, category, status);
  card.append(image, info);
  projectList.appendChild(card);
});
