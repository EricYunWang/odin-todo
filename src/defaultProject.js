import { Project } from "./project.js";
import { defaultTodo } from "./defaultTodo.js";

export function defaultProject(){
    let project1 = new Project("Default");
    project1.addTodo(defaultTodo());
    return project1;
}


