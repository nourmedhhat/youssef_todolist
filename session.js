let inputtask=document.getElementById("inputtask")
let btn=document.getElementById("button1")
let list=document.getElementById("lists")

btn.addEventListener("click" , function(){
    let inputtt=inputtask.value
    if (inputtt === ""){
        alert("please enter another task ")
        return
    }
    let newitem=document.createElement("li")
    newitem.innerText=inputtt
    list.appendChild(newitem)
    inputtask.value=""
    


})