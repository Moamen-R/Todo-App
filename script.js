const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearCompletedBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const remainingTasksEl = document.getElementById('remainingTasks');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';
    
    let filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    const starredTasks = filteredTasks.filter(t => t.starred);
    const unstarredTasks = filteredTasks.filter(t => !t.starred);
    const sortedTasks = [...starredTasks, ...unstarredTasks];

    sortedTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="task-left">
                <button class="action-btn" onclick="toggleStar(${task.id})">${task.starred ? '⭐' : '☆'}</button>
                <span class="task-text">${task.text}</span>
            </div>
            <div class="task-right">
                <button class="action-btn" onclick="deleteTask(${task.id})">🗑️</button>
                <button class="action-btn" onclick="toggleStatus(${task.id})">${task.completed ? '❤️' : '😡'}</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text,
        completed: false,
        starred: false
    });
    
    taskInput.value = '';
    saveTasks();
}

function toggleStatus(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTasks();
}

function toggleStar(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, starred: !t.starred } : t);
    saveTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
}

function updateStats() {
    const completed = tasks.filter(t => t.completed).length;
    totalTasksEl.textContent = `Total: ${tasks.length}`;
    completedTasksEl.textContent = `Completed: ${completed}`;
    remainingTasksEl.textContent = `Remaining: ${tasks.length - completed}`;
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

clearBtn.addEventListener('click', () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

renderTasks();
