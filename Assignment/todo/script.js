const button =document.getElementById("button")
const todoInput = document.getElementById("todoInput")
const todoList = document.getElementById("todoList")

button.addEventListener("click",()=>{
    const task =todoInput.value.trim();
    if(task===""){
        return
    }

    const li =document.createElement("li")
    li.textContent=task;

    const doneCheckbox =document.createElement("input");
    doneCheckbox.type="checkbox"
    li.prepend(doneCheckbox)
    doneCheckbox.addEventListener("change",()=>{
        li.classList.toggle("completed")
    })

    const deleteBtn =document.createElement("button")
    deleteBtn.textContent ="Delete";
    li.appendChild(deleteBtn)
    deleteBtn.addEventListener("click",()=>{
        li.remove();
    })
    
    todoList.appendChild(li);
    todoInput.value ="";
})