import { projectManager } from "./projectManage.js";
import { render } from "./render.js";
import { hiddenScreen } from "./hiddenScreenStyle.js";
import { modifyTodos } from "./modifyTodo.js";

export function renderTodos(){
    const todoContent = document.getElementById("todo-list");
    todoContent.innerHTML = '';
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
        todoTitle.textContent = todo.title;
        todoDesc.textContent = "Description: " + todo.description;
        todoDue.textContent = todo.dueDate;
        todoPrio.textContent = "Priority: " + todo.priority;
        todoDeleteBtn.textContent = "X";

        const hidden = document.createElement("div");
        hidden.classList.add("hidden");
        hiddenScreen(hidden);
        const hiddenDiv = document.createElement("div");
        hiddenDiv.id = 'hiddenDiv';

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

        const detailEsc = document.createElement("btn");
        detailEsc.classList.add("hiddenEScBtn");
        detailEsc.textContent = "Back";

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

        modifyTodos(todo, todoTitleCopy, todoDueCopy, todoDesc, todoPrio);
        
        const prioData = todo.getPriority();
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