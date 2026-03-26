const todoInput = document.getElementById('todoInput');
const todoCounst = document.getElementById('listCount');
const todoList = document.getElementById('todoList');
const addBtn = document.querySelector('.addBtn');
const deleteBtn = document.querySelector('.deleteBtn');

let todo = JSON.parse(localStorage.getItem('todo')) || [];


document.addEventListener('DOMContentLoaded', () => {
    displayTask();
    addBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTask();
        }
    })
    deleteBtn.addEventListener('click', deleteTask);
})

function addTask() {
    let newTask = todoInput.value.trim();
    if (newTask !== "") {
        todo.push({
            text: newTask,
            disabled: false
        })
        saveLocalstorage();
        todoInput.value = "";
        displayTask();
    }
}


function displayTask() {
    todoList.innerHTML = ""
    todo.forEach((item, index) => {
        let li = document.createElement('li');
        li.innerHTML = `
        <input type='checkbox' class='todo-checkbox' ${item.disabled ? 'checked' : ''} onchange="toggleTask(${index})">
        <span class=${item.disabled ? 'disabled' : ''}>${item.text}</span>
        <button class="edit-todoList" onclick="editTaskList(${index })">Edit</button>
        <button class="delete-todoList" onclick="deleteTaskList(${index})">Delete</button>
        `
        todoList.appendChild(li);
    })
    todoCounst.innerText = todo.length
}


function editTaskList(index) {
    let currentList = todo[index].text
    let newList = prompt('Enter the new todo?', currentList)
    if (newList != null && newList.trim() != "") {
        todo[index].text = newList.trim()
    }
    displayTask();
    saveLocalstorage();
}


function deleteTaskList(index){
    todo.splice(index, 1);
    saveLocalstorage();
    displayTask();
}



function toggleTask(index) {
    todo[index].disabled = !todo[index].disabled
    saveLocalstorage();
    displayTask();
}

function deleteTask() {
    todo = []
    saveLocalstorage();
    displayTask();
}




function saveLocalstorage() {
    localStorage.setItem('todo', JSON.stringify(todo));
}