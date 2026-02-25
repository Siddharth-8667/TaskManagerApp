const API = "http://localhost:3000";

function getUserId() {
    return document.getElementById("userId").value;
}

async function loadTasks() {
    const userId = getUserId();
    if (!userId) return alert("Enter User ID");

    const res = await axios.get(`${API}/tasks/${userId}`);
    const tasks = res.data;

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(t => {
        if (t.completed) completedCount++;

        const li = document.createElement("li");
        li.innerHTML = `
            <div>
                <span class="${t.completed ? 'completed' : ''}">
                    ${t.title}
                </span>
                <span class="category">${t.category}</span>
            </div>
            <div>
                <button onclick="toggleTask('${t._id}', ${!t.completed})">
                    ✔
                </button>
                <button onclick="editTask('${t._id}', '${t.title}')">
                    ✏
                </button>
                <button onclick="deleteTask('${t._id}')">
                    ❌
                </button>
            </div>
        `;
        list.appendChild(li);
    });

    document.getElementById("totalTasks").innerText =
        "Total: " + tasks.length;

    document.getElementById("completedTasks").innerText =
        "Completed: " + completedCount;
}

async function addTask() {
    const title = document.getElementById("taskInput").value;
    const category = document.getElementById("category").value;
    const userId = getUserId();

    if (!title || !userId)
        return alert("Enter User ID & Task");

    await axios.post(`${API}/tasks`, {
        title,
        category,
        userId
    });

    document.getElementById("taskInput").value = "";
    loadTasks();
}

async function toggleTask(id, completed) {
    await axios.put(`${API}/tasks/${id}`, { completed });
    loadTasks();
}

async function editTask(id, oldTitle) {
    const newTitle = prompt("Edit Task", oldTitle);
    if (!newTitle) return;

    await axios.put(`${API}/tasks/${id}`, {
        title: newTitle
    });
    loadTasks();
}

async function deleteTask(id) {
    await axios.delete(`${API}/tasks/${id}`);
    loadTasks();
}