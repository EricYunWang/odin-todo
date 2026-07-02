import { projectManager } from "./projectManage.js";
import { addDays } from "date-fns";
import { Project } from "./project.js";
import { Todo } from "./todo.js";

export function defaultProject() {
    if(projectManager.getProjects().length === 0){
    const dueDate = addDays(new Date(), 14); 
    let defaultpro = new Project("default");
    let defaultTodo = new Todo("Review","Finish writing project review", dueDate, "High");
    defaultpro.addTodo(defaultTodo);
    projectManager.addProject(defaultpro);
    }
}