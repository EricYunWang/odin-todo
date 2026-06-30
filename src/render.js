import { Project } from "./project.js";
import { projectManager } from "./projectManage.js";

export function render(){
    const projectBox = document.getElementById("projects");
    const todoContent = document.getElementById("todo-list");
    const singleProject = document.createElement("div");
    const buttonBox = document.createElement("div");
    singleProject.classList.add("singleProjectBox");
    buttonBox.classList.add("buttonBox");
    projectBox.innerHTML = '';
    singleProject.innerHTML = '';
    todoContent.innerHTML = '';
    projectManager.getProjects().forEach(projects =>{
        const singleProject = document.createElement("div");
        const buttonBox = document.createElement("div");
        singleProject.classList.add("singleProjectBox");
        buttonBox.classList.add("buttonBox");
        const projEle = document.createElement("h1");
        projEle.textContent = projects.getName();
        singleProject.appendChild(projEle);
            
        projEle.addEventListener('mouseover', function(){
            this.style.opacity = '0.5';
        });
        projEle.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });

        projEle.addEventListener("click", () =>{
            projectManager.setActiveProject(projects);
            render();
        });

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("removeBtn");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", () =>{
            projectManager.removeProjectId(projects.getId());
            projects.removeAllTodo();
            projectManager.setFirstAsActive();
            render();
        });
        buttonBox.appendChild(removeBtn);

        // const setButton = document.createElement("button");
        // setButton.textContent = "Set As Active";
        // setButton.addEventListener("click", () =>{
        //     projectManager.setActiveProject(projects);
        //     render();
        // });
        // singleProject.appendChild(setButton);

        const modifyBtn = document.createElement("button");
        modifyBtn.textContent = "Modify";
        modifyBtn.addEventListener("click", () =>{
            const inputName = prompt("New project name");
            projects.setName(inputName);
            render();
        });
        buttonBox.appendChild(modifyBtn);
        singleProject.appendChild(buttonBox);
        projectBox.appendChild(singleProject);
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
