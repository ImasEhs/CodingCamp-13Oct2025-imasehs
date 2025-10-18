let taskDb = [];

function addTask() {
  const taskInput = document.getElementById("todo-input-task");
  const dueDateInput = document.getElementById("todo-due-date");

  if (validateInput(taskInput.value, dueDateInput.value)) {
    const newTask = {
      task: taskInput.value,
      date: dueDateInput.value,
      status: "Pending",
    };
    //Menambahkan task baru ke database
    taskDb.push(newTask);
    //mengosongkan input setelah ditambahkan
    taskInput.value = "";
    dueDateInput.value = "";
    //menampilkan ulang task
    renderTask();
  }
}

function renderTask() {
  const taskList = document.getElementById("task-table-body");
  taskList.innerHTML = ""; // clear

  if (!Array.isArray(taskDb) || taskDb.length === 0) {
    // jika tidak ada task, reset counter ke 0
    const totalEl = document.getElementById("total-tasks");
    const completedEl = document.getElementById("completed-tasks");
    const pendingEl = document.getElementById("pending-tasks");
    const progressEl = document.getElementById("progress-tasks");
    if (totalEl) totalEl.textContent = "0";
    if (completedEl) completedEl.textContent = "0";
    if (pendingEl) pendingEl.textContent = "0";
    if (progressEl) progressEl.textContent = "0";

    taskList.innerHTML =
      "<tr><td colspan='5' class='px-3 py-4 text-center text-gray-500'>No tasks available</td></tr>";
    return;
  }

  taskDb.forEach((task, index) => {
    const row = document.createElement("tr");
    row.dataset.index = index; // dibutuhkan untuk EditTask
    row.innerHTML = `
      <td class="px-3 py-2 text-gray-700">${index + 1}</td>
      <td class="px-3 py-2 text-gray-800">${task.task}</td>
      <td class="px-3 py-2 text-gray-600">${task.date || ""}</td>
      <td class="px-3 py-2"><span class="inline-block px-2 py-1 rounded ${statusClasses(
        task.status
      )}">${task.status || ""}</span></td>
      <td class="px-3 py-2">
        <button title="Tandai Selesai" class="bg-green-500 hover:bg-green-600 rounded text-white p-1 ml-2" onclick="markTaskDone(${index})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clip-rule="evenodd" />
        </svg>
        </button>
        <button title="Rubah" class="bg-yellow-500 hover:bg-yellow-600 rounded text-white p-1 ml-2" onclick="EditTask(${index})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
          <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
        </svg>
        </button>
        <button title="Hapus" class="bg-red-500 hover:bg-red-600 rounded text-white p-1" onclick="deleteTask(${index})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clip-rule="evenodd" />
        </svg>
        </button>
      </td>
    `;
    taskList.appendChild(row);
  });

  // memperbarui task counter
  const total = taskDb.length;
  const completed = taskDb.filter(
    (t) => (t.status || "").toLowerCase() === "done"
  ).length;
  const pending = taskDb.filter(
    (t) => (t.status || "").toLowerCase() === "pending"
  ).length;

  // hitung in-progress secara eksplisit (atau anggap non-done & non-pending = in-progress)
  const inProgressCount = taskDb.filter((t) => {
    const s = (t.status || "").toLowerCase();
    return s !== "done" && s !== "pending";
  }).length;

  // persentase selesai (0..100)
  const percentDone = total === 0 ? 0 : Math.round((completed / total) * 100);

  const totalEl = document.getElementById("total-tasks");
  const completedEl = document.getElementById("completed-tasks");
  const pendingEl = document.getElementById("pending-tasks");
  const progressEl = document.getElementById("progress-tasks");

  // menampilkan total
  if (totalEl) totalEl.textContent = total;
  // menampilkan completed
  if (completedEl) completedEl.textContent = completed;
  //menampilkan pending
  if (pendingEl) pendingEl.textContent = pending;
  // menampilkan progress
  if (progressEl) progressEl.textContent = `${percentDone}`;
}

function EditTask(index) {
  const tr = document.querySelector(`tr[data-index="${index}"]`);
  if (!tr) return;
  const task = taskDb[index];

  // isi baris dengan input untuk edit
  tr.dataset.index = index; // pastikan atribut tetap ada
  tr.innerHTML = `
    <td class="p-2">${index + 1}</td>
    <td class="p-2">
      <input type="text" class="w-full border rounded px-2 py-1" id="edit-task-${index}" value="${
    task.task
  }">
    </td>
    <td class="p-2">
      <input type="date" class="w-full border rounded px-2 py-1" id="edit-date-${index}" value="${
    task.date
  }">
    </td>
    <td class="p-2"><span class="inline-block px-2 py-1 rounded ${statusClasses(
      task.status
    )}">${task.status}</span></td>
    <td class="p-2">
      <button title="Simpan" class="bg-blue-500 hover:bg-blue-600 rounded text-white p-1 ml-2" onclick="saveEdit(${index})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
  <path fill-rule="evenodd" d="M4.25 2A2.25 2.25 0 0 0 2 4.25v11.5A2.25 2.25 0 0 0 4.25 18h11.5A2.25 2.25 0 0 0 18 15.75V4.25A2.25 2.25 0 0 0 15.75 2H4.25ZM6 13.25V3.5h8v9.75a.75.75 0 0 1-1.064.681L10 12.576l-2.936 1.355A.75.75 0 0 1 6 13.25Z" clip-rule="evenodd" />
</svg>
</button>
      <button title="Batal" class="bg-gray-300 hover:bg-gray-400 rounded text-black p-1 ml-2" onclick="cancelEdit(${index})"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
  <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z" clip-rule="evenodd" />
</svg>
</button>
    </td>
  `;
}

function saveEdit(index) {
  const inputTask = document.getElementById(`edit-task-${index}`);
  const inputDate = document.getElementById(`edit-date-${index}`);
  if (!inputTask || !inputDate) return;

  if (validateInput(inputTask.value, inputDate.value)) {
    taskDb[index].task = inputTask.value;
    taskDb[index].date = inputDate.value;
    renderTask();
  }
}

function cancelEdit(index) {
  // cukup re-render untuk mengembalikan tampilan semula
  renderTask();
}

function deleteAllTasks() {
  taskDb = [];
  renderTask();
}

function deleteTask(index) {
  taskDb.splice(index, 1);
  renderTask();
}

function markTaskDone(index) {
  taskDb[index].status = "Done";
  renderTask();
}

function filterTask() {
  const filterInput = document.getElementById("search-input");
  const filterValue = filterInput.value.toLowerCase();
  const taskList = document.getElementById("task-table-body");
  taskList.innerHTML = ""; // clear

  const filtered = taskDb
    .map((t, i) => ({ task: t, originalIndex: i }))
    .filter((item) => item.task.task.toLowerCase().includes(filterValue));

  if (filtered.length === 0) {
    taskList.innerHTML =
      "<tr><td colspan='5' class='p-2 text-center'>No tasks available</td></tr>";
    return;
  }

  filtered.forEach((item, displayIndex) => {
    const row = document.createElement("tr");
    // gunakan originalIndex untuk operasi selanjutnya
    row.dataset.index = item.originalIndex;
    row.innerHTML = `
      <td class="p-2">${displayIndex + 1}</td>
      <td class="p-2">${item.task.task}</td>
      <td class="p-2">${item.task.date}</td>
      <td class="p-2"><span class="inline-block px-2 py-1 rounded ${statusClasses(
        item.task.status
      )}">${item.task.status}</span></td>
      <td class="p-2">
        <button title="Tandai Selesai" class="bg-green-500 hover:bg-green-600 rounded text-white p-1 ml-2" onclick="markTaskDone(${
          item.originalIndex
        })"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path fill-rule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clip-rule="evenodd" />
        </svg></button>
        <button title="Rubah" class="bg-yellow-500 hover:bg-yellow-600 rounded text-white p-1 ml-2" onclick="EditTask(${
          item.originalIndex
        })"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
          <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
        </svg></button>
        <button title="Hapus" class="bg-red-500 hover:bg-red-600 rounded text-white p-1" onclick="deleteTask(${
          item.originalIndex
        })"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-5">
          <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clip-rule="evenodd" />
        </svg></button>
      </td>
    `;
    taskList.appendChild(row);
  });
}

function validateInput(task, dueDate) {
  // validasi input sebelum menambahkan atau menyimpan
  if (task.trim() === "" || dueDate.trim() === "") {
    alert("Please enter both task and due date.");
    return false;
  }
  return true;
}

function statusClasses(status) {
  // menentukan kelas CSS berdasarkan status
  if (!status) return "";
  const s = status.toLowerCase();
  if (s === "pending")
    return "bg-orange-100 text-orange-800 rounded font-semibold";
  if (s === "done") return "bg-green-100 text-green-800 rounded font-semibold";
  return "";
}
