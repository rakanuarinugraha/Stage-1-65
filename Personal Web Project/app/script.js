// Ambil data dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Render pertama kali saat halaman dibuka
renderProjects();

// Function Add Project
function addProject(event) {
    event.preventDefault();

    // Ambil value input
    let projectName = document.getElementById("projectName").value;
    let startDate = document.getElementById("start-date").value;
    let finishDate = document.getElementById("finish-date").value;
    let description = document.getElementById("descriptionTextArea").value;
    let imageInput = document.getElementById("customFile");

    // Default image
    let imageURL = "https://dummyimage.com/300x200/cccccc/000000&text=No+Image";

    if (imageInput.files.length > 0) {
        imageURL = URL.createObjectURL(imageInput.files[0]);
    }

    let technologies = getTechnologies();

    // Buat object project
    let project = {
        name: projectName,
        startDate: startDate,
        finishDate: finishDate,
        description: description,
        technologies: technologies,
        image: imageURL
    };

    // Simpan ke array & localStorage
    projects.push(project);
    localStorage.setItem("projects", JSON.stringify(projects));

    // Render ulang & reset form
    renderProjects();
    event.target.reset();
}

// Ambil data checkbox
function getTechnologies() {
    let techs = [];

    if (document.getElementById("checkboxHTML").checked) {
        techs.push("HTML");
    }
    if (document.getElementById("checkboxCSS").checked) {
        techs.push("CSS");
    }
    if (document.getElementById("checkboxJS").checked) {
        techs.push("JavaScript");
    }
    if (document.getElementById("checkboxNodeJS").checked) {
        techs.push("NodeJS");
    }

    return techs;
}

// Render Project List
function renderProjects() {
    let container = document.getElementById("projectList");
    container.innerHTML = "";

    for (let i = 0; i < projects.length; i++) {

        let techHTML = "";
        for (let j = 0; j < projects[i].technologies.length; j++) {
            techHTML += `<span class="badge bg-dark me-1">${projects[i].technologies[j]}</span>`;
        }

        container.innerHTML += `
            <div class="card m-3" style="width: 18rem;">
                <img src="${projects[i].image}" class="card-img-top" alt="project image">

                <div class="card-body">
                    <h5 class="card-title">${projects[i].name}</h5>

                    <p class="card-text">
                        ${projects[i].description.substring(0, 80)}...
                    </p>

                    <div class="mb-2">
                        ${techHTML}
                    </div>

                    <a href="detailproject.html?id=${i}" class="btn btn-primary btn-sm">
                        Detail Project
                    </a>
                </div>
            </div>
        `;
    }
}
