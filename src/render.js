import { renderProjects } from "./renderProjects.js";
import { renderTodos } from "./renderTodos.js";

export function render(){
    const todoContent = document.getElementById("todo-list");
    todoContent.innerHTML = '';
    renderProjects();
    renderTodos();

}
