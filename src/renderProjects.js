import { projectManager } from "./projectManage.js";
import { render } from "./render.js";
import { projectBtns } from "./projectBtns.js";

export function renderProjects(){
    const projectBox = document.getElementById("projects");
    const singleProject = document.createElement("div");
    singleProject.classList.add("singleProjectBox");
    projectBox.innerHTML = '';
    singleProject.innerHTML = '';
    
    projectManager.getProjects().forEach(projects =>{
        const singleProject = document.createElement("div");
        singleProject.classList.add("singleProjectBox");
        const projEle = document.createElement("h1");
        projEle.textContent = projects.getName();
        projEle.style.whiteSpace = "nowrap";
        projEle.style.overflow = "hidden";
        projEle.style.textOverflow = "ellipsis";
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

        singleProject.appendChild(projectBtns(projects));
        projectBox.appendChild(singleProject);
    })
}