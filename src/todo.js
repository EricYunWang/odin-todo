import { addDays } from "date-fns"; 

export class Todo {
    constructor(title, description, dueDate, priority){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }
    modifyTitle(title){
        this.title = title;
    }
    modifyDescription(description){
        this.description = description;
    }
    modifyDueDate(dueDate){
        this.dueDate = dueDate;
    }
    modifyPriority(priority){
        this.priority = priority;
    }
    getTitle(){
        return this.title;
    }
    getPriority(){
        return this.priority;
    }
}