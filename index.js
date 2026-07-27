"use strict";
const addToDoHandle = (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("name");
    const dateInput = document.getElementById("date");
    const checkInput = document.getElementById("check");
    const todo = {
        name: nameInput.value,
        dueDate: dateInput.value,
        completed: checkInput.checked,
    };
    const todos = JSON.parse(localStorage.getItem("todos") || "[]");
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    nameInput.value = "";
    dateInput.value = "";
    checkInput.checked = false;
    getTodo();
    console.log(todos);
    event.target.reset();
};
const form = document.querySelector("form");
form.addEventListener("submit", addToDoHandle);
const getTodo = () => {
    const data = localStorage.getItem("todos");
    if (!data)
        return;
    const todos = JSON.parse(data);
    const todoList = document.getElementById("todo-list");
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            todos.splice(index, 1);
            localStorage.setItem("todos", JSON.stringify(todos));
            getTodo();
        });
        li.textContent = `${todo.name} - ${todo.completed ? "Completed" : "Pending"}`;
        li.appendChild(deleteButton);
        todoList.appendChild(li);
    });
};
window.onload = getTodo;
//# sourceMappingURL=index.js.map