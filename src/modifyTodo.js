import { render } from "./render.js";
import { addDays } from "date-fns";

export function modifyTodos(todo, todoTitleCopy, todoDueCopy, todoDesc, todoPrio){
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
}