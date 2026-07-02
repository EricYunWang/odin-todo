import { projectManager } from "./projectManage.js";


export class Project{
    constructor(name){
        this.name = name;
        this.todoList = [];
        this.state = 1;
        this.id = crypto.randomUUID();
    }
    addTodo(todo){
        this.todoList.push(todo);
        projectManager.saveToStorage();

    }
    removeTodo(todo){
        this.todoList = this.todoList.filter(item => item !== todo);
        projectManager.saveToStorage();

    }
    getTodos(){
        return this.todoList;
    }
    changeState(state){
        this.state = state;
    }
    getName(){
        return this.name;
    }
    getId(){
        return this.id;
    }
    setName(newName){
        this.name = newName;
        projectManager.saveToStorage();
    }
    removeAllTodo(){
        this.todoList.length = 0;
        projectManager.saveToStorage();
    }
}