import { Project } from "./project.js";
import { projectManager } from "./projectManage.js";

export function render(){
    const projectBox = document.getElementById("projects");
    const todoContent = document.getElementById("todo-list");
    projectBox.innerHTML = '';
    todoContent.innerHTML = '';
    projectManager.getProjects().forEach(projects =>{
        const projEle = document.createElement("div");
        projEle.textContent = projects.getName();
        projectBox.appendChild(projEle);
    })
    let currentProject = projectManager.getActiveProject();
    currentProject.getTodos().forEach(todo =>{
        const todoele = document.createElement("div");
        todoele.textContent = todo.title;
        todoContent.appendChild(todoele);
    })

}

// export function renderProject(project1){
//     const projectBox = document.getElementById("projects");
//     const todoContent = document.getElementById("todo-list");
//     projectBox.innerHTML = '';
//     todoContent.innerHTML = '';
//     const newProj = document.createElement('div');
//     newProj.textContent = (project1.name);

//     //this append might only work for the last todo
//     project1.getTodos().forEach(todo =>{
//         const todoele = document.createElement("div");
//         todoele.textContent = todo.title;
//         todoContent.appendChild(todoele);
//     })

//     projectBox.appendChild(newProj);
// }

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
