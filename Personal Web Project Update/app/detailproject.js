let projects = JSON.parse(localStorage.getItem("projects")) || [];

let params = new URLSearchParams(window.location.search);
let projectId = params.get("id");

if (!projects[projectId]) {
    alert("Project tidak ditemukan");
} else {
    let project = projects[projectId];

    document.getElementById("projectTitle").innerText = project.name;
    document.getElementById("projectImage").src = project.image;
    document.getElementById("projectDuration").innerText =
        `${project.startDate} - ${project.finishDate}`;

    document.getElementById("projectDescription").innerText =
        project.description;

    document.getElementById("projectTech").innerHTML = project.technologies
        .map(
            (tech) =>
                `<span class="badge bg-dark me-1">${tech}</span>`
        )
        .join("");
}