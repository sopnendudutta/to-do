let globalId = 1;


function addTodo() {
    const task = document.getElementById("task").value;                     // getting value from the task-bar
    const description = document.getElementById("description").value;         // getting value from the description-bar

    const blockContainer = document.getElementById("emptyContainer");         // creating the big block to store the small set of block(task,description,individualID)
    blockContainer.appendChild(createSmallBlocks(task, description, globalId++));
}

function createSmallBlocks(task, description, id) {
    const smallerBlocks = document.createElement("div");                 // creating a small block for smaller blocks


    const firstSmallBlock = document.createElement("div");              // 1st smaller block
    firstSmallBlock.textContent = task;                                // textContent is used instead of innerHTML , because it makes thing more secure
    // innerHTML shows the running script , textContent shows only the text


    const secondSmallBlock = document.createElement("div");            // 2nd smaller block
    secondSmallBlock.textContent = description;

    const thirdSmallBlock = document.createElement("button");           // 3rd smalller block
    thirdSmallBlock.textContent = "Mark as Done!";
    thirdSmallBlock.setAttribute("onclick", `markAsDone(${id})`);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");                            // We'll style this in CSS
    deleteBtn.setAttribute("onclick", `deleteTodo(${id})`);

    smallerBlocks.appendChild(firstSmallBlock);
    smallerBlocks.appendChild(secondSmallBlock);
    smallerBlocks.appendChild(thirdSmallBlock);
    smallerBlocks.appendChild(deleteBtn);

    smallerBlocks.setAttribute("id", id);

    return smallerBlocks;
}

function markAsDone(todoId) {
    const parent = document.getElementById(todoId);
    parent.children[2].textContent = "Task Completed!"
    parent.style.opacity = "0.5";
    parent.style.borderLeftColor = "#444"; // Change the yellow bar to gray

    parent.children[3].style.display = "inline-block";
}

function deleteTodo(todoId) {
    const elementToRemove = document.getElementById(todoId);
    elementToRemove.remove();
}