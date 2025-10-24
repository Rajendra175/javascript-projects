function addTask(){
    let taskInput=document.querySelector(".taskInput");
    let taskValue=taskInput.value.trim();
    
    if (taskValue === ""){
        return alert("please enter something");
    }

    let li=document.createElement("li");
    li.textContent=taskValue;

    document.querySelector(".list").appendChild(li);
    taskInput.value= "";

    li.onclick=function(){
        this.remove();
    };

    
}