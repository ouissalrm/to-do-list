function add() {
    const inputElement = document.querySelector('#newtask input');
    const inputValue = inputElement.value.trim();

    if (inputValue.length === 0) {
        alert('enter new task');
        return;
    }

    addTaskToDOM(inputValue);
    clearInput();
}

function addTaskToDOM(taskText) {
    const tasksContainer = document.querySelector('#tasks');

    const taskElement = document.createElement('div');
    taskElement.className = 'task';

    const span = document.createElement('span');
    span.innerText = taskText;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete';
    deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';

    taskElement.appendChild(span);
    taskElement.appendChild(deleteButton);
    tasksContainer.appendChild(taskElement);

    attachTaskEvents(taskElement, span, deleteButton);
}

function attachTaskEvents(taskElement, span, deleteButton) {
    // Check / uncheck task
    span.onclick = function () {
        taskElement.classList.toggle('line');
    };

    // Delete task
    deleteButton.onclick = function () {
        taskElement.remove();
    };

    // ✨ Modify task (double click)
    span.ondblclick = function () {
        editTask(span);
    };
}

function editTask(span) {
    const currentText = span.innerText;
    const input = document.createElement('input');

    input.type = 'text';
    input.value = currentText;
    input.style.width = '100%';

    span.replaceWith(input);
    input.focus();

    input.onblur = function () {
        saveEditedTask(input);
    };

    input.onkeydown = function (e) {
        if (e.key === 'Enter') {
            saveEditedTask(input);
        }
    };
}

function saveEditedTask(input) {
    const span = document.createElement('span');
    span.innerText = input.value.trim() || 'Untitled task';

    input.replaceWith(span);

    span.onclick = function () {
        span.parentNode.classList.toggle('line');
    };

    span.ondblclick = function () {
        editTask(span);
    };
}

function clearInput() {
    document.querySelector('#newtask input').value = '';
}
