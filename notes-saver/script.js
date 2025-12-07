const parent=document.body.querySelector(".parent");
let btn=document.getElementById("addbtn");
btn.addEventListener("click",()=>{
    const child=document.createElement("div");
    child.innerHTML='<input type="text"placeholder="Add new note" id="inputTask">';
    parent.appendChild(child);
   
   deleteNote(child);
})
function deleteNote(child){
    const deleteBtn=document.createElement('button');
    deleteBtn.textContent="Delete";
    child.appendChild(deleteBtn);
    deleteBtn.onclick=function(){
        child.remove()
    }
}
let modeBtn=document.querySelector("#mode");
let body=document.querySelector("body");
let currmode="light";
modeBtn.addEventListener("click",()=>{
    if(currmode=="light"){
        currmode="dark";
        body.classList.add("dark");
    }
    else{
        currmode="light";
        body.classList.add("light");
    }
    console.log(currmode);
})