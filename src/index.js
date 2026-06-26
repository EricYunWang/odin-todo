import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";
import "./defaultProject.js"
import "./renderProj.js";
import "./addProject.js"

const topbar = document.getElementById("top-bar");
const logo = document.createElement('div');
logo.classList.add('logo');
topbar.appendChild(logo);
