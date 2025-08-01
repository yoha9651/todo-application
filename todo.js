function addTodo() {
    const input = document.getElementById("todo-input");
    const value = input.value.trim();
    if (value === "") return;
  
    const list = document.getElementById("todo-list");
  
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = value;
  
    const actions = document.createElement("div");
    actions.classList.add("actions");
  
    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newValue = prompt("Edit task:", span.textContent);
      if (newValue !== null && newValue.trim() !== "") {
        span.textContent = newValue.trim();
      }
    };
  
    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.onclick = () => li.remove();
  
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
  
    li.appendChild(span);
    li.appendChild(actions);
    list.appendChild(li);
  
    input.value = "";
  }
  