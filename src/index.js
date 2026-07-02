import "./styles.css";
import { projectManager } from "./projectManage.js";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import {render} from "./render.js";
import "./addProject.js"
import "./addTodo.js"
import { addDays } from "date-fns";

if(projectManager.getProjects() == []){
    const dueDate = addDays(new Date(), 14); 
    let defaultpro = new Project("default");
    let defaultTodo = new Todo("Review","Finish writing project review", dueDate, "High");
    defaultpro.addTodo(defaultTodo);
    projectManager.addProject(defaultpro);
}
projectManager.setFirstAsActive();
render();


const profile = document.getElementById('top-bar');
const user = document.createElement('div');
user.classList.add('appTitle');
user.textContent = "@UserDoWork";
profile.appendChild(user);



