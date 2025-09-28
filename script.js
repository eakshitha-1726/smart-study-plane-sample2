const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const timelineVisual = document.getElementById('timeline-visual');

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
  taskList.innerHTML = '';
  timelineVisual.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${task.name} - ${task.date}
      <button onclick="deleteTask(${index})">❌</button>
    `;
    taskList.appendChild(li);

    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.textContent = `${task.date}: ${task.name}`;
    timelineVisual.appendChild(timelineItem);
  });
}

function addTask(e) {
  e.preventDefault();
  const name = document.getElementById('task-name').value;
  const date = document.getElementById('task-date').value;
  const tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
  tasks.push({ name, date });
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
  taskForm.reset();
  loadTasks();
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
  tasks.splice(index, 1);
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
  loadTasks();
}

taskForm.addEventListener('submit', addTask);
window.addEventListener('load', loadTasks);