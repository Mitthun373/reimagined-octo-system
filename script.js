let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function addTask(){

let input = document.getElementById("taskInput");

let text = input.value.trim();


if(text==""){
    return;
}


tasks.push({
    text:text,
    completed:false
});


saveTasks();

input.value="";

}



function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();

}



function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";


tasks.forEach((task,index)=>{


let li=document.createElement("li");


li.innerHTML = `

<input type="checkbox"
${task.completed ? "checked":""}
onclick="completeTask(${index})">

<span class="${task.completed?'completed':''}">
${task.text}
</span>

<button onclick="deleteTask(${index})">
Delete
</button>

`;


list.appendChild(li);


});


}



function completeTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();

}



function deleteTask(index){

tasks.splice(index,1);

saveTasks();

}



displayTasks();