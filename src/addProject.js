import { Project } from "./project.js";
import { projectManager } from "./projectManage.js";
import { render } from "./render.js";

const addProjectBtn = document.querySelector(`#addProj`);
const dialog = document.getElementById('myDialog');
const closeBtn = document.getElementById('closeDialogBtn');
const submitBtn = document.getElementById('submitDialogBtn');
const form = document.getElementById('myForm');
const myInput = document.getElementById('inputBox');

addProjectBtn.addEventListener('click', () => dialog.showModal());

// 2. Close dialog window without submitting
closeBtn.addEventListener('click', () => dialog.close());

// addProjectBtn.addEventListener('click', function() {
//     let project2 = new Project("p2");
//     projectManager.addProject(project2);
//     projectManager.setActiveProject(project2);
//     render();
// });

submitBtn.addEventListener('click', function(event){
    event.preventDefault();
    const formData = new FormData(form);
    const projectname = formData.get("projectName");
    let newProject = new Project(projectname);
    projectManager.addProject(newProject);
    projectManager.setActiveProject(newProject);
    render();
    myInput.value = '';
    dialog.close();
});