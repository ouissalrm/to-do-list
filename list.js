function add() {
    const input = getTaskInput();

    if (!isValidInput(input)) {
        showValidationError();
        return;
    }

    addTaskToDOM(input);
    attachTaskEvents();
    clearInput();
}
function getTaskInput() {
    return document.querySelector('#newtask input').value.trim();
}
function isValidInput(input) {
    return input.length > 0;
}
function showValidationError() {
    alert('Enter new task');
}
function addTaskToDOM(taskText) {
    const tasksContainer = document.querySelector('#tasks');

    tasksContainer.innerHTML += `
        <div class="task">
            <span>${taskText}</span>
            <button class="delete">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `;
}
function attachTaskEvents() {
    attachDeleteEvents();
    attachCheckEvents();
}
function attachDeleteEvents() {
    const deleteButtons = document.querySelectorAll('.delete');

    deleteButtons.forEach(button => {
        button.onclick = function () {
            this.parentNode.remove();
        };
    });
}
function attachCheckEvents() {
    const tasks = document.querySelectorAll('.task');

    tasks.forEach(task => {
        task.onclick = function () {
            this.classList.toggle('line');
        };
    });
}
function clearInput() {
    document.querySelector('#newtask input').value = '';
}
