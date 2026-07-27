type Todo = {
    name: string;
    dueDate: string;
    completed: boolean;
};

const addToDoHandle = (event: Event): void => {
    event.preventDefault();

    const nameInput = document.getElementById("name") as HTMLInputElement;
    const dateInput = document.getElementById("date") as HTMLInputElement;
    const checkInput = document.getElementById("check") as HTMLInputElement;

    const todo: Todo = {
        name: nameInput.value,
        dueDate: dateInput.value,
        completed: checkInput.checked,
    };

    
    const todos: Todo[] = JSON.parse(
        localStorage.getItem("todos") || "[]"
    );


    todos.push(todo);

    localStorage.setItem("todos", JSON.stringify(todos));

    nameInput.value = "";
    dateInput.value = "";
    checkInput.checked = false;
   getTodo()
    console.log(todos);
    (event.target as HTMLFormElement).reset()
};

const form = document.querySelector("form") as HTMLFormElement;
form.addEventListener("submit", addToDoHandle);

const getTodo = (): void => {
  const data = localStorage.getItem("todos");

  if (!data) return;

  const todos: Todo[] = JSON.parse(data);

  const todoList = document.getElementById("todo-list") as HTMLUListElement;

  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    const deleteButton = document.createElement("button")
    deleteButton.textContent= "Delete"
     deleteButton.addEventListener("click", () => {
    todos.splice(index, 1); 
    localStorage.setItem("todos", JSON.stringify(todos));
    getTodo(); 
  });
    li.textContent = `${todo.name} - ${todo.completed ? "Completed" : "Pending"}`  ;
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });
};


window.onload = getTodo
