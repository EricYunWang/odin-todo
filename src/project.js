export class Project {
    constructor(name){
        this.name = name;
        this.todoList = [];
    }
    addTodo(todo){
        this.todoList.push(todo);
    }
    removeTodo(todo){
        this.todoList = this.todoList.filter(item => item !== todo);
    }
    getTodos(){
        return this.todoList;
    }
}