const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

taskList.addEventListener('click', function(event) {
    if (event.target.tagName === 'BUTTON') {
        const li = event.target.parentElement;
        li.remove();
    }
});

addTaskBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    if (taskText) {
        const li = document.createElement('li');
        li.innerHTML = `${taskText} <button>Delete</button>`;
        taskList.appendChild(li);
        taskInput.value = '';
    } else {
        alert("Please enter a task.");
    }
});
