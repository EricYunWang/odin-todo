import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import {render} from "./render.js";
import "./addProject.js"
import "./addTodo.js"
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

const setde = document.querySelector(`#set`);



setde.addEventListener('click', function() {
    projectManager.setActiveProject(defaultpro);
    render();
});


