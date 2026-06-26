import {Todo} from "./todo.js";

export function defaultTodo(){
    let defaultTodo = new Todo("Review","Finish writing project review","June 30","High");
    return defaultTodo;
}