import { defaultProject } from "./defaultProject.js";
import { renderTodo } from "./renderTodo.js";

export function renderProject(project1){
    const projectbar = document.getElementById("project-bar");
    const newProj = document.createElement('div');
    newProj.textContent = (project1.name);

    const todoContent = document.getElementById("todo-list");
    todoContent.innerHTML = '';

    //this append might only work for the last todo
    project1.getTodos().forEach(todo =>{
        const todoele = document.createElement("div");
        todoele.textContent = todo.title;
        todoContent.appendChild(todoele);
    })

    projectbar.appendChild(newProj);
}

// let project1 = defaultProject();
// const projectbar = document.getElementById("project-bar");
// const newProj = document.createElement('div');
// newProj.textContent = (project1.name);

// const todoContent = document.getElementById("todo-list");
// todoContent.innerHTML = '';

// //this append might only work for the last todo
// project1.getTodos().forEach(todo =>{
//     const todoele = document.createElement("div");
//     todoele.textContent = todo.title;
//     todoContent.appendChild(todoele);
// })


// projectbar.appendChild(newProj);
