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
        todoele.textContent += todo.description;
        todoele.textContent += todo.dueDate;
        todoele.textContent += todo.priority;
        
        todoContent.appendChild(todoele);
    })

}
