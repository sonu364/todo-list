const nameName = document.getElementById("firstName");
const surname  = document.getElementById("surname");
const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const removeTask = document.getElementById("removeTask");
const taskContainer = document.getElementById("taskContainer");
// add name surname task at one row
addTask.addEventListener("click", function(){
    const namevalue = nameName.value.trim();
    const surnamevalue = surname.value.trim();
    const taskvalue = taskInput.value.trim();
    if(namevalue === "" || surnamevalue === "" || taskvalue === "" ){
        alert("fill the details valvdu");
        return;
    }
  const createElement = document.createElement("div");
  //store togrther name surname task in one row
    createElement.innerText = namevalue + " " + surnamevalue + " " + taskvalue;
    taskContainer.appendChild(createElement);
    //clear the input fields
    nameName.value = "";
    surname.value = "";
    taskInput.value = "";

});
removeTask.addEventListener("click", function(){
    const lastTask = taskContainer.lastElementChild;
    if(lastTask){
        lastTask.remove();
    } else {
        alert("No tasks to remove");
    }

});