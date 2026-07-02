import { projectManager } from "./projectManage.js";

export class Todo {
    constructor(title, description, dueDate, priority){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }
    modifyTitle(title){
        this.title = title;
        projectManager.saveToStorage();
    }
    modifyDescription(description){
        this.description = description;
        projectManager.saveToStorage();
    }
    modifyDueDate(dueDate){
        this.dueDate = dueDate;
        projectManager.saveToStorage();
    }
    modifyPriority(priority){
        this.priority = priority;
        projectManager.saveToStorage();
    }
    getTitle(){
        return this.title;
    }
    getPriority(){
        return this.priority;
    }
}