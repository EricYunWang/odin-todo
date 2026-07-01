import {render} from "./render.js";
import { Todo } from "./todo.js";
import { projectManager } from "./projectManage.js";
import { Project } from "./project.js";
import { addDays } from "date-fns";

const addTodoBtn = document.querySelector(`#addTodo`);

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
    const dropdown = document.getElementById("priority");
    const select = dropdown.value;
    const title = formData.get("title");
    const description = formData.get("description");
    const dueDatedata = formData.get("dueDate");
    const dueDate = addDays(new Date(), dueDatedata); 
    
    let newTodo = new Todo (title, description, dueDate, select);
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