const todos = [];

//get element
const todoForm = document.getElementById("todo_form");
const todoInput = document.getElementById("task");
const whenInput = document.getElementById("when");
const todoPending = document.getElementById("todo_pending");
const todoDone = document.getElementById("todo_done");
const searchBtn = document.getElementById("search_btn");
const searchTask = document.getElementById("search_task");


function createTodoPending({ id, task, when, done }) {
    return `<li class="todo-list">
                    <div>
                        <span>${task}</span>
                        <p>${when}</p>
                    </div>
                    <i class="bi bi-check-circle" title="selesai" onclick="todoFinished(${id})"></i>
                </li>`;
}

function createTodoDone({ id, task, when, done }) {
    return ` <li class="todo-list">
                    <div>
                        <span>${task}</span>
                        <p>${when}</p>
                    </div>
                    <i class="bi bi-trash3" title="hapus" onclick="todoDelete(${id})"></i>
                </li>`;
}

function todoFinished(todoId) {
    for (const todoItem of todos) {
        if (todoItem.id === todoId) {
            todoItem.done = true;
        }
    }

    //update data todo local storage
    const todoParsed = JSON.stringify(todos);
    localStorage.setItem("todos", todoParsed);

    renderTodo();
}

function todoDelete(todoId) {
   for (const index in todos) {
        if (todos[index].id === todoId) {
            todos.splice(index, 1);
        }
    }

    //update data todo local storage
    const todoParsed = JSON.stringify(todos);
    localStorage.setItem("todos", todoParsed);

    renderTodo();
}

function renderTodo() {
    const todosPending = todos.filter(function (todos) {
        return todos.done == false;
    });

     const todosDone = todos.filter(function (todos) {
        return todos.done == true;
    });

    // tampilkan todo
    const listTodoPending = todosPending.map(function 
    (todoList) {
        return createTodoPending(todoList);
    })
    todoPending.innerHTML = listTodoPending.join("");

    const listTodoDone = todosDone.map(function 
    (todoList) {
        return createTodoDone(todoList);
    })
    todoDone.innerHTML = listTodoDone.join("");
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    todos.push({
        id: +new Date(),
        task: todoInput.value,
        when: whenInput.value,
        done: false,
    });

    //update data todo local storage
    const todoParsed = JSON.stringify(todos);
    localStorage.setItem("todos", todoParsed);

    todoInput.value = "";
    whenInput.value = "";

    todoInput.focus();

   renderTodo();
});

document.addEventListener("DOMContentLoaded", function () {
    const dataTodo = localStorage.getItem("todos");
    const data = JSON.parse(dataTodo);

    if (data !== null) {
        for (const todo of data) {
            todos.push(todo);
        }
    }

    renderTodo();
});

searchBtn.addEventListener("click", function () {
    todoPending.innerHTML = "";
    todoDone.innerHTML = "";

    for (const todoItem of todos) {
        if (todoItem.task.match(searchTask.value))
        {
            if (todoItem.done == false) {
                todoPending.innerHTML = createTodoPending(todoItem);
                createTodoPending(todoItem);
            } else {
                todoDone.innerHTML = createTodoDone(todoItem);
            }
        }
    }
});