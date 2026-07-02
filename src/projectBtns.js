import { projectManager } from "./projectManage.js";
import { render } from "./render.js";

export function projectBtns(projects){
    const buttonBox = document.createElement("div");
    buttonBox.classList.add("buttonBox");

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
    buttonBox.appendChild(removeBtn);
    return buttonBox;
}