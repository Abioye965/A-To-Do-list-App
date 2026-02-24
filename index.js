const addInput = document.getElementById('add-input');
const inputMessage = document.getElementById('input-message');
const listItem = document.getElementById('listItem');

let myTask = [];
const taskFromLocalStorage = JSON.parse(localStorage.getItem("myTask"));
if (taskFromLocalStorage) {
  myTask = taskFromLocalStorage ; 
  render(myTask);
};
// the showcase function
function render(task) {
  listItem.innerHTML = '';
  let tasks = '';
  for (let i = 0; i < task.length; i++) {
    tasks += `
    <li class="check ${task[i].checked ? 'checked' : ''}" data-index="${i}">
        <span class="task-text">
        ${task[i].text}
        </span>
        <button class="delete-btn" data-index="${i}">
        <img src="imgs/cancel-icon.webp" alt="">
        </button>
    </li>
        `;
  }
  listItem.innerHTML = tasks;
}

// the add function
addInput.addEventListener('click', function () {
    const inputValue = inputMessage.value;
    if (inputValue === "") {
        return alert('you need to add a task');  
    }
    myTask.push({
        text: inputValue,
        checked: false
    });
    render(myTask);
    inputMessage.value = '';
  localStorage.setItem("myTask", JSON.stringify(myTask));
});
// the change state function
listItem.addEventListener('click', function (e) {
    if (e.target.tagName === "LI") {
    const index = e.target.getAttribute('data-index');
    myTask[index].checked = !myTask[index].checked;
    render(myTask);
    localStorage.setItem("myTask", JSON.stringify(myTask));
}
// the delete function
if (e.target.closest(".delete-btn")) {
    const index = e.target.closest(".delete-btn").getAttribute('data-index');
    myTask.splice(index, 1);
    render(myTask);
  localStorage.setItem("myTask", JSON.stringify(myTask));

}
});