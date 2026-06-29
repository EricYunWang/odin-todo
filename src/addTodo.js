import {render} from "./render.js";
import { Todo } from "./todo.js";
import { projectManager } from "./projectManage.js";
import { Project } from "./project.js";

const addTodoBtn = document.querySelector(`#addTodo`);

// addTodoBtn.addEventListener('click', function() {
//     let newTodo = new Todo ("1", "2", "3", "4");
//     let project = projectManager.getActiveProject();
//     console.log(project);
//     project.addTodo(newTodo);
//     render();
// });

const dialog = document.getElementById('todoDialog');
const closeBtn = document.getElementById('closeDialogBtnTodo');
const submitBtn = document.getElementById('submitDialogBtnTodo');
const form = document.getElementById('myTodoForm');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const dueInput = document.getElementById('dueDate');
const prioInput = document.getElementById('priority');

addTodoBtn.addEventListener('click', () => dialog.showModal());
closeBtn.addEventListener('click', () => dialog.close());

form.addEventListener('submit', function(event){
    event.preventDefault();
    const formData = new FormData(form);
    const title = formData.get("title");
    const description = formData.get("description");
    const dueDate = formData.get("dueDate");
    const priority = formData.get("priority");
    let newTodo = new Todo (title, description, dueDate, priority);
    console.log(newTodo);
    if(projectManager.getActiveProject() == undefined){
        alert("Add a Project first!");
        return;
    }
    (projectManager.getActiveProject()).addTodo(newTodo);
    render();
    titleInput.value = '';
    descInput.value = '';
    dueInput.value = '';
    prioInput.value = '';
    dialog.close();
});