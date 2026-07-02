import { Project } from "./project.js";
import { projectManager } from "./projectManage.js";
import { Todo } from "./todo.js";
import { addDays } from "date-fns";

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
        if(projectManager.getActiveProject() == projects){
            projEle.style.color = "brown";
        }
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
        modifyBtn.addEventListener("click", (event) =>{
            const inputName = prompt("New project name");
            if(inputName == null){
                return;
            }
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
        let todoTitle = document.createElement("div");
        const todoDesc = document.createElement("div");
        const todoDue = document.createElement("div");
        const todoPrio = document.createElement("div");
        const todoDeleteBtn = document.createElement("btn");
        todoDeleteBtn.classList.add("todoDeleteBtn");
        todoTitle.textContent = todo.title;
        todoDesc.textContent = "Description: " + todo.description;
        todoDue.textContent = todo.dueDate;
        todoPrio.textContent = "Priority: " + todo.priority;
        todoDeleteBtn.textContent = "X";

        

        const hidden = document.createElement("div");
        hidden.classList.add("hidden");
        hidden.style.width = '1000px';
        hidden.style.height = "1000px"
        hidden.style.position = 'fixed';
        hidden.style.top = '20%';  // Distance from top
        hidden.style.left = '20%'; // Distance from right
        // hidden.style.transform = 'translate(-50%, -50%)';

        // Optional: Prevent users from accidentally resizing it
        hidden.style.resize = 'none';
        const hiddenDiv = document.createElement("div");
        hiddenDiv.id = 'hiddenDiv';
        const detailEsc = document.createElement("btn");
        detailEsc.classList.add("hiddenEScBtn");
        detailEsc.textContent = "Back";
        
        cardDiv.appendChild(todoTitle);
        cardDiv.appendChild(todoDue);

        cardDiv.addEventListener('mouseover', function(){
            this.style.opacity = '0.8';
        });
        cardDiv.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });
        cardDiv.addEventListener("click", (event) =>{
            event.preventDefault();
            event.stopPropagation();
            hidden.classList.remove("hidden");
        });

        detailEsc.addEventListener("click", () =>{
            hidden.classList.add("hidden");
        });
        document.addEventListener('keydown', function(event){
            if (event.key === 'Escape'){
                hidden.classList.add("hidden");
            }
        });
        todoDeleteBtn.addEventListener("click", (event) =>{
            event.preventDefault();
            event.stopPropagation();
            if(!confirm("Confirm Deleting This TODO")){
                return;
            }
            currentProject.removeTodo(todo);
            render();
        });
        const todoTitleCopy = document.createElement("div");
        todoTitleCopy.textContent = "Todo Title: " + todoTitle.textContent;
        const todoDueCopy = document.createElement("div");
        todoDueCopy.textContent = "Todo Due Date: " + todoDue.textContent;

        todoTitleCopy.addEventListener('mouseover', function(){
            this.style.opacity = '0.5';
        });
        todoTitleCopy.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });

        todoTitleCopy.addEventListener("click", () =>{
            const inputName = prompt("New Todo name");
            todo.modifyTitle(inputName);
            todoTitleCopy.textContent = "Todo Title: " + inputName;
            render();
        });
        todoDueCopy.addEventListener('mouseover', function(){
            this.style.opacity = '0.5';
        });
        todoDueCopy.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });

        todoDueCopy.addEventListener("click", () =>{
            let inputDay;
            while (inputDay === undefined || !/^\d+$/.test(inputDay)) {
                inputDay = prompt("Please enter a number:");
                if (inputDay === null) {
                    break; 
                }
            }
            if (inputDay !== null) {
                let finalNumber = Number(inputDay);
                const dueDate = addDays(new Date(), finalNumber); 
                todo.modifyDueDate(dueDate);
                todoDueCopy.textContent = "Due Date: " + dueDate;
            }
            render();
        });

        todoDesc.addEventListener('mouseover', function(){
            this.style.opacity = '0.5';
        });
        todoDesc.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });

        todoDesc.addEventListener("click", () =>{
            const inputName = prompt("New Description");
            todo.modifyDescription(inputName);
            todoDesc.textContent = "Description: " + inputName;
            render();
        });

        const dialog = document.getElementById('priorityDropDown');
        const dropdown = document.getElementById('userChoice');
        todoPrio.addEventListener('mouseover', function(){
            this.style.opacity = '0.5';
        });
        todoPrio.addEventListener('mouseout', function(){
            this.style.opacity = '1.0';
        });

        todoPrio.addEventListener("click", () =>{
            if(todo.getPriority() == "High"){
                todo.modifyPriority("Low");
                todoPrio.textContent = "Priority: Low"
                render();
            }
            else if(todo.getPriority() == "Low"){
                todo.modifyPriority("Medium");
                todoPrio.textContent = "Priority: Medium"
                render();
            }
            else if(todo.getPriority() == "Medium"){
                todo.modifyPriority("High");
                todoPrio.textContent = "Priority: High"
                render();
            }
        });

        const prioData = todo.getPriority();
        console.log(prioData);
        if(prioData == "High"){
            cardDiv.style.borderColor = "red";
        }
        if(prioData == "Medium"){
            cardDiv.style.borderColor = "yellow";
        }
        if(prioData == "Low"){
            cardDiv.style.borderColor = "green";
        }

        hiddenDiv.appendChild(todoTitleCopy);
        hiddenDiv.appendChild(todoDesc);
        hiddenDiv.appendChild(todoDueCopy);
        hiddenDiv.appendChild(todoPrio);
        hiddenDiv.appendChild(detailEsc);

        hidden.appendChild(hiddenDiv);
        cardDiv.appendChild(todoDeleteBtn);
        todoContent.appendChild(cardDiv);
        document.body.appendChild(hidden);
        
    })
}
