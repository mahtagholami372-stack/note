
const modal=document.querySelector("#myModal")
const pl=document.querySelector(".plus")
pl.addEventListener("click",function(){
    modal.style.display="flex"
})
const closeBtn=document.querySelector(".close-button")
if(closeBtn){
    closeBtn.addEventListener("click",function(){
        modal.style.display="none"
    })
}
const input=document.querySelector(".result")

const listitem=document.querySelector(".list-item")
const subb=document.querySelector(".sub")
subb.addEventListener("click",function(){
    const newItem=document.createElement("li") 
    newItem.textContent=input.value
 listitem.appendChild(newItem)
 mahta(newItem)
 input.value=""
 modal.style.display="none"
})
let drag=null
function mahta(r){
    r.setAttribute("draggable","true")
    r.addEventListener("dragstart",function(event){
        drag=this
        drag.classList.add("shoot")
    })
    r.addEventListener("dragover",function(event){
        event.preventDefault()
    })
    r.addEventListener("drop",function(){
        if(drag && drag!==this){               
                const temp=this.textContent
                this.textContent=drag.textContent
                drag.textContent=temp
                console.log(temp)
                 
                
                
        }
        drag=null
    })
    r.addEventListener("dragend",function(){
        
        if(drag) drag.classList.remove("shoot")
            
    })
}
document.querySelectorAll(".list-item li ").forEach(mahta)


document.querySelector('.back').addEventListener('click', function () {
    window.location.href = 'note-continue-backup.html';
});