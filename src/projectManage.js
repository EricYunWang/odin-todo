import { Project } from "./project.js";
import { Todo } from "./todo.js";

export class projectManage{
    constructor(){
        this.projects = [];
        this.active = null;
        this.loadFromStorage();
    }
    setActiveProject(project){
        this.active = project;
    }
    setFirstAsActive(){
        this.active = this.projects[0];
    }
    getActiveProject(){
        return this.active;
    }
    addProject(project){
        this.projects.push(project);
        this.active = project;
        this.saveToStorage();
    }
    removeProject(project){
        this.projects = this.projects.filter(item => item !== project);
        this.saveToStorage();
    }
    removeProjectId(idToRemove){
        this.projects = this.projects.filter(project => project.id !== idToRemove);
        this.saveToStorage();

    }
    getProjects(){
        return this.projects;
    }
    saveToStorage(){
        localStorage.setItem("todoAppState", JSON.stringify(this.projects));
    }
    loadFromStorage(){
        const rawData = localStorage.getItem("todoAppState");

        if(!rawData){
            this.addProject(new Project("Default Project"));
            return;
        }
        try {
            const parsedProjects = JSON.parse(rawData);
            
            // Loop and reconstruct class instances explicitly
            this.projects = parsedProjects.map(projData => {
                const project = new Project(projData.name);
                
                project.todoList = projData.todoList.map(todoData => {
                    return new Todo(
                        todoData.title, 
                        todoData.description, 
                        new Date(todoData.dueDate), 
                        todoData.priority
                    );
                });
                
                return project;
            });
        } catch (error) {
            console.error("Failed to parse storage data:", error);
            // this.projects = [new Project("Default Project")];
        }
    }
}
export const projectManager = new projectManage();
