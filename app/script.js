let projects = [];

function addProject(event, form) {
    event.preventDefault();

    let projectName = document.getElementById("formGroupExampleInput").value;
    let startDate = document.getElementById("start-date").value;
    let finishDate = document.getElementById("finish-date").value;
    let description = document.getElementById("exampleFormControlTextarea1").value;

    let project = {
        name: projectName,
        start: startDate,
        finish: finishDate,
        desc: description
    };

    projects.push(project);
    renderProjects();

    form.reset();
}

function renderProjects() {
    let container = document.getElementById("project-list");
    container.innerHTML = "";

    for (let i = 0; i < projects.length; i++) {
        container.innerHTML += `
            <div class="project-card">
                <h3>${projects[i].name}</h3>
                <p>${projects[i].desc}</p>
                <small>${projects[i].start} - ${projects[i].finish}</small>
            </div>
        `;
    }
}
