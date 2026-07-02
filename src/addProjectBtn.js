import { Project } from "./project.js";
import { projectManager } from "./projectManage.js";
import { render } from "./render.js";

const addProjectBtn = document.querySelector(`#addProj`);
const dialog = document.getElementById('projectDialog');
const closeBtn = document.getElementById('closeDialogBtn');
const form = document.getElementById('myForm');
const myInput = document.getElementById('inputBox');

addProjectBtn.addEventListener('click', () => dialog.showModal());
closeBtn.addEventListener('click', () => dialog.close());

form.addEventListener('submit', function(event){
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
