import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import "./defaultProject.js"
import {render} from "./renderProj.js";
import "./addProject.js"
import "./addTodo.js"
import { defaultProject } from "./defaultProject.js";
import { projectManager } from "./projectManage.js";

let defaultpro = new Project("default");
let defaultTodo = new Todo("Review","Finish writing project review","June 30","High");
defaultpro.addTodo(defaultTodo);
projectManager.addProject(defaultpro);
render();


const topbar = document.getElementById("top-bar");
const logo = document.createElement('div');
logo.classList.add('logo');
topbar.appendChild(logo);

const addProjectBtn = document.querySelector(`#addProj`);
const setde = document.querySelector(`#set`);

addProjectBtn.addEventListener('click', function() {
    let project2 = new Project("p2");
    projectManager.addProject(project2);
    render();
    projectManager.setActiveProject(project2);
});

setde.addEventListener('click', function() {
    projectManager.setActiveProject(defaultpro);
    render();
});


