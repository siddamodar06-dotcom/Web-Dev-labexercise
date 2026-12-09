
// Original array of portfolio projects

const projects = [
    {
        name: "Portfolio Website",
        technology: "HTML and CSS",
        status: "Completed",
        hours: 10
    },
    {
        name: "Calculator",
        technology: "JavaScript",
        status: "Completed",
        hours: 5
    },
    {
        name: "Quiz Application",
        technology: "HTML, CSS and JavaScript",
        status: "In Progress",
        hours: 12
    },
    {
        name: "Weather App",
        technology: "JavaScript",
        status: "Completed",
        hours: 8
    }
];




const projectNames = projects.map(project => project.name);




const completedProjects = projects.filter(
    project => project.status === "Completed"
);




const totalHours = projects.reduce(
    (total, project) => total + project.hours,
    0
);




let allProjectsHTML = "";

for (let i = 0; i < projects.length; i++) {
    allProjectsHTML += `
        <div class="project">
            <h3>${projects[i].name}</h3>
            <p>Technology: ${projects[i].technology}</p>
            <p>Status: ${projects[i].status}</p>
            <p>Hours: ${projects[i].hours}</p>
        </div>
    `;
}




let completedHTML = "";

completedProjects.forEach(project => {
    completedHTML += `
        <div class="project">
            ${project.name} - ${project.status}
        </div>
    `;
});




const updatedProjects = projects.map(project => {
    if (project.name === "Quiz Application") {
        return {
            ...project,
            status: "Completed"
        };
    }

    return { ...project };
});




document.getElementById("projectNames").textContent =
    projectNames.join(", ");




document.getElementById("allProjects").innerHTML =
    allProjectsHTML;




document.getElementById("completedProjects").innerHTML =
    completedHTML;




document.getElementById("totalHours").textContent =
    totalHours + " hours";




document.getElementById("updatedProject").textContent =
    updatedProjects.find(
        project => project.name === "Quiz Application"
    ).status;




document.getElementById("originalArray").textContent =
    projects.find(
        project => project.name === "Quiz Application"
    ).status;




console.log("Project Names:", projectNames);
console.log("Completed Projects:", completedProjects);
console.log("Total Hours:", totalHours);
console.log("Updated Projects:", updatedProjects);
console.log("Original Projects:", projects);
