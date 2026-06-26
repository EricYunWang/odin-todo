import "./styles.css";
import {Project} from "./project.js";
import {Todo} from "./todo.js";

const topbar = document.getElementById("top-bar");
const logo = document.createElement('div');
logo.classList.add('logo');
topbar.appendChild(logo);

let task1 = new Todo('task1', "one", '22/22', 'high');
let task2 = new Todo('task2', "one", '22/22', 'high');
let task3 = new Todo('task3', "one", '22/22', 'high');
let task4 = new Todo('task4', "one", '22/22', 'high');
let project1 = new Project("p1");
project1.addTodo(task1);
project1.addTodo(task2);
project1.addTodo(task3);
project1.addTodo(task4);
console.log(project1.getTodos());
project1.removeTodo(task2);
task3.modifyDescription("2");
console.log(project1.getTodos());