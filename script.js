const inputMessage = document.getElementById('input-message');
const addInput = document.getElementById('add-input');
const listItem = document.getElementById('listItem');

let myTasks = [];
const tasksFromLocalStorage = JSON.parse(localStorage.getItem("myTasks")); 
if (tasksFromLocalStorage) {
    myTasks = tasksFromLocalStorage;
    render(myTasks);
};

addInput.addEventListener('click', function () {
    const inputValue = inputMessage.value;
    if (inputValue === "") {
        return alert("you need to write a task");
    }
myTasks.push({
    text: inputValue,
    checked: false
});
render(myTasks);
inputMessage.value = '';
    localStorage.setItem("myTasks", JSON.stringify(myTasks))
});

function render(tasks) {
    listItem.innerHTML = "";
    let html = '';
    for (let i = 0; i < tasks.length; i++) {
        html += `
        <li class="check ${tasks[i].checked ? 'checked' : ''}" data-index="${i}">
        <span class="task-text">
        ${tasks[i].text}
        </span>
        <button class="delete-btn" data-index="${i}">
        <img src="imgs/cancel-icon.webp" alt="">
        </button>
    </li>
       `
    }
    listItem.innerHTML = html;
};


listItem.addEventListener('click', function (e) {
    if (e.target.tagName === "LI") {
        const index = e.target.getAttribute('data-index')
        myTasks[index].checked = !myTasks[index].checked; 
        render(myTasks);
      localStorage.setItem("myTasks", JSON.stringify(myTasks))
    };
    if (e.target.closest(".delete-btn")) {
        const index = e.target.closest(".delete-btn").getAttribute('data-index');
        myTasks.splice(index, 1);
        render(myTasks);
      localStorage.setItem("myTasks", JSON.stringify(myTasks))
    };
});

