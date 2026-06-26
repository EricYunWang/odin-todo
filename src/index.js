import "./styles.css";

class Project {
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

class Todo {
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
}

let task1 = new Todo('task1', "one", '22/22', 'high');
let task2 = new Todo('task2', "one", '22/22', 'high');
let task3 = new Todo('task3', "one", '22/22', 'high');
let task4 = new Todo('task4', "one", '22/22', 'high');
let project1 = new Project("p1");
project1.addTodo(task1);
project1.addTodo(task2);
project1.addTodo(task3);
project1.addTodo(task4);
console.log(project1.getTodos());
project1.removeTodo(task2);
task3.modifyDescription("2");
console.log(project1.getTodos());