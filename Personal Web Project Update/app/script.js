// Ambil data dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Render pertama kali
renderProjects(projects);

// ADD PROJECT
function addProject(event) {
    event.preventDefault();

    let project = {
        name: document.getElementById("projectName").value,
        startDate: document.getElementById("start-date").value,
        finishDate: document.getElementById("finish-date").value,
        description: document.getElementById("descriptionTextArea").value,
        technologies: getTechnologies(),
        image: getImageURL()
    };

    projects.push(project);
    localStorage.setItem("projects", JSON.stringify(projects));

    renderProjects(projects);
    event.target.reset();
}

// CALLBACK: IMAGE HANDLER
function getImageURL() {
    let imageInput = document.getElementById("customFile");
    let defaultImage =
        "https://dummyimage.com/300x200/cccccc/000000&text=No+Image";

    return imageInput.files.length > 0
        ? URL.createObjectURL(imageInput.files[0])
        : defaultImage;
}

function getTechnologies() {
    let techs = [];

    if (checkboxHTML.checked) techs.push("HTML");
    if (checkboxCSS.checked) techs.push("CSS");
    if (checkboxJS.checked) techs.push("JavaScript");
    if (checkboxNodeJS.checked) techs.push("NodeJS");

    return techs;
}

// RENDER PROJECTS (.map)
function renderProjects(data) {
    let container = document.getElementById("projectList");

    container.innerHTML = data
        .map((project, index) => {
            let techHTML = project.technologies
                .map(
                    (tech) =>
                        `<span class="badge bg-dark me-1">${tech}</span>`
                )
                .join("");

            return `
                <div class="card m-3" style="width: 18rem;">
                    <img src="${project.image}" class="card-img-top">

                    <div class="card-body">
                        <h5 class="card-title">${project.name}</h5>

                        <p class="card-text">
                            ${project.description.substring(0, 80)}...
                        </p>

                        <div class="mb-2">
                            ${techHTML}
                        </div>

                        <a href="detailproject.html?id=${index}"
                           class="btn btn-primary btn-sm">
                            Detail Project
                        </a>
                    </div>
                </div>
            `;
        })
        .join("");
}

// FILTER FUNCTIONALITY
function filterProjects(callback) {
    let filtered = projects.filter(callback);
    renderProjects(filtered);
}