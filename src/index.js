import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import "./defaultProject.js"
import {renderProject} from "./renderProj.js";
import "./addProject.js"
import "./addTodo.js"
import { defaultProject } from "./defaultProject.js";
import { projectManager } from "./projectManage.js";

let project = defaultProject();
console.log(project);

projectManager.addProject(project);
console.log(projectManager);

const topbar = document.getElementById("top-bar");
const logo = document.createElement('div');
logo.classList.add('logo');
topbar.appendChild(logo);

const addProjectBtn = document.querySelector(`#addProj`);

addProjectBtn.addEventListener('click', function() {
    let project2 = new Project("p2");
    renderProject(project2);
    projectManager.setActiveProject(project2);
});

