const API_URL = 'http://localhost:3000/api/tasks/';

//CORS = Cross-Origin Resource Sharing 

let toDoList = [];
async function fetchtasks() {
    try{
        const response = await fetch(API_URL);
        const data = await response.json();
        toDoList = data;
        console.log('fetched tasks: ', toDoList)
        rendertasks();
    } catch(error){
        console.error('Error fetching tasks: ', error);
    }
};


const rendertasks = () => {
    const taskList = document.getElementById('tasklist');
    taskList.innerHTML = '';
    toDoList.forEach(task =>{
        const row = document.createElement('tr');
        row.innerHTML= `
            <td>${task.id}</td>
            <td>${task.title}</td>
            <td>${task.priority}</td>
            <td>${task.isCompleted}</td>
            <td>
                <button class="btn btn-sm btn-primary">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deletetask(${task.id})">Delete</button>
            </td>
        `;
        taskList.appendChild(row);

    })
};

const taskForm = document.getElementById('tasklist');
taskForm.addEventListener('submit', async (event) =>{
    event.preventDefault();
    const title = document.getElementById('task-title').value;
    const priority = document.getElementById('task-priority').value;

    const newTask = {
        title: title,
        priority: priority
    };

    try {
        const response = await fetch(API_URL,{
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newTask)
        });

        if (response.ok) {
            fetchTasks();
            alert('Task added successfully!');
            taskForm.reset();
        }
    } catch (error) {
        console.error('Error adding task:', error.message);
    }
});

window.deletetask = async (id) =>{
    try {
        const response = await fetch(`${API_URL}${id}`, {
            method: 'DELETE'
        });
        if (response.ok){
            fetchtasks();
            alert('Task deleted');
        }
    } catch(error){
        console.error('Error deleting task: ', error.message)
    }
}

fetchtasks();
