let input=document.querySelector("input");
let form =document.querySelector("form");
let todos=document.querySelector(".todos");




function getTodo(value)
{
    let todo=document.createElement("div");
    todo.classList.add("todo");
    let textEl=document.createElement("span");
    textEl.innerText=value;
    todo.appendChild(textEl);
    let delEl=document.createElement("span");
    delEl.innerHTML="&times";
    delEl.classList.add("del");
    todo.appendChild(delEl);
    // todos.appendChild(todo);
    delEl.addEventListener("click",()=>{
        todos.removeChild(todo);
    }
    );

    return todo;

}
// console.log(form);




form.addEventListener("submit",(e)=>{
    console.log("hey");
    let value=input.value;
    if(!value.trim())return;
    e.preventDefault();
    todos.appendChild(getTodo(value));
    input.value="";
})