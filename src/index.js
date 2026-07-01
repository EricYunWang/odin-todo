import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import {render} from "./render.js";
import "./addProject.js"
import "./addTodo.js"
import { projectManager } from "./projectManage.js";
import { addDays } from "date-fns";

const dueDate = addDays(new Date(), 14); 
let defaultpro = new Project("default");
let defaultTodo = new Todo("Review","Finish writing project review", dueDate, "High");
defaultpro.addTodo(defaultTodo);
projectManager.addProject(defaultpro);
render();


// const logoContent = document.getElementById("logo");
// const logo = document.createElement('div');
// logo.classList.add('logo');
// logoContent.appendChild(logo);

const profile = document.getElementById('top-bar');
const user = document.createElement('div');
user.classList.add('appTitle');
user.textContent = "@UserDoWork";
profile.appendChild(user);


const setde = document.querySelector(`#set`);

// setde.addEventListener('click', function() {
//     projectManager.removeProject(defaultpro);
//     render();
// });


