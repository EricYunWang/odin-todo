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
            if(!confirm("Confirm Deleting This Project")){
                return;
            }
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
        const cardDiv = document.createElement("div");
        cardDiv.classList.add('cardDiv');
        const todoTitle = document.createElement("div");
        const todoDesc = document.createElement("div");
        const todoDue = document.createElement("div");
        const todoPrio = document.createElement("div");
        const todoDeleteBtn = document.createElement("btn");
        todoDeleteBtn.classList.add("todoDeleteBtn");
        // todoele.classList.add("todoList");
        todoTitle.textContent = todo.title;
        todoDesc.textContent = todo.description;
        todoDue.textContent = todo.dueDate;
        todoPrio.textContent = todo.priority;
        todoDeleteBtn.textContent = "X";

        const hiddenDiv = document.createElement("div");
        hiddenDiv.classList.add("hidden");
        hiddenDiv.id = 'hiddenDiv';
        const detailEsc = document.createElement("btn");
        detailEsc.classList.add("hiddenEScBtn");
        detailEsc.textContent = "X";
        
        cardDiv.appendChild(todoTitle);
        cardDiv.appendChild(todoDue);

        cardDiv.addEventListener('mouseover', function(){
            this.style.opacity = '0.8';
        });
        cardDiv.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });
        cardDiv.addEventListener("click", (event) =>{
            hiddenDiv.classList.remove("hidden");
        });
        todoDeleteBtn.addEventListener("click", () =>{
            if(!confirm("Confirm Deleting This TODO")){
                return;
            }
            currentProject.removeTodo(todo);
        });
        detailEsc.addEventListener("click", () =>{
            hiddenDiv.classList.add("hidden");
        });
        hiddenDiv.appendChild(detailEsc);
        cardDiv.appendChild(todoDeleteBtn);
        todoContent.appendChild(cardDiv);
        todoContent.appendChild(hiddenDiv);
    })
}
