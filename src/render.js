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

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", () =>{
            projectManager.removeProjectId(projects.getId());
            projects.removeAllTodo();
            projectManager.setFirstAsActive();
            render();
        });
        projectBox.appendChild(removeBtn);

        const setButton = document.createElement("button");
        setButton.textContent = "Set As Active";
        setButton.addEventListener("click", () =>{
            projectManager.setActiveProject(projects);
            render();
        });
        projectBox.appendChild(setButton);

        const modifyBtn = document.createElement("button");
        modifyBtn.textContent = "Modify";
        modifyBtn.addEventListener("click", () =>{
            const inputName = prompt("New project name");
            projects.setName(inputName);
            render();
        });
        projectBox.appendChild(modifyBtn);
    })
    let currentProject = projectManager.getActiveProject();
    // ? For optional chaining
    currentProject?.getTodos().forEach(todo =>{
        const todoTitle = document.createElement("div");
        const todoDesc = document.createElement("div");
        const todoDue = document.createElement("div");
        const todoPrio = document.createElement("div");
        // todoele.classList.add("todoList");
        todoTitle.textContent = todo.title;

        todoDesc.textContent = todo.description;
        todoDue.textContent = todo.dueDate;
        todoPrio.textContent = todo.priority;
        
        todoContent.appendChild(todoTitle);
        todoContent.appendChild(todoDesc);
        todoContent.appendChild(todoDue);
        todoContent.appendChild(todoPrio);
    })
}
