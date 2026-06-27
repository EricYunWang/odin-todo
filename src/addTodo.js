import {render} from "./renderProj.js";
import { Todo } from "./todo.js";
import { projectManager } from "./projectManage.js";
import { Project } from "./project.js";

const addTodoBtn = document.querySelector(`#addTodo`);

addTodoBtn.addEventListener('click', function() {
    let newTodo = new Todo ("1", "2", "3", "4");
    let project = projectManager.getActiveProject();
    console.log(project);
    project.addTodo(newTodo);
    render();
});