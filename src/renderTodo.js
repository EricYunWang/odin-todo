export function renderTodo(project, todo){
    const todoContent = document.getElementById("todo-list");
    todoContent.innerHTML = '';
    if(!todo){
        console.log("no todo");
    }
      // Create and append the HTML elements
    const titleElement = document.createElement('h2');
    titleElement.textContent = todo.title;

    const descElement = document.createElement('p');
    descElement.textContent = todo.description;

    todoContent.appendChild(titleElement);
    todoContent.appendChild(descElement);

}