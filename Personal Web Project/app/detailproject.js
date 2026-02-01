let projects = JSON.parse(localStorage.getItem("projects")) || [];

let params = new URLSearchParams(window.location.search);
let projectId = params.get("id");

if (projectId === null || !projects[projectId]) {
    alert("Project tidak ditemukan");
} else {
    let project = projects[projectId];

    document.getElementById("projectTitle").innerText = project.name;

    document.getElementById("projectImage").src = project.image;

    document.getElementById("projectDuration").innerText =
    `${project.startDate} - ${project.finishDate}`;

    let techContainer = document.getElementById("projectTech");
    techContainer.innerHTML = "";

    for (let i = 0; i < project.technologies.length; i++) {
        techContainer.innerHTML += `
            <span class="badge bg-dark me-1">
                ${project.technologies[i]}
            </span>
        `;
    }

    document.getElementById("projectDescription").innerText =
        project.description;
}
