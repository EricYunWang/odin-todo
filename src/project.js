export class Project{
    constructor(name){
        this.name = name;
        this.todoList = [];
        this.state = 1;
        this.id = crypto.randomUUID();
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
    }
    removeAllTodo(){
        this.todoList.length = 0;
    }
}