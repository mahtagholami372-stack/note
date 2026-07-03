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
 input.value=""
 
})
const item=document.querySelectorAll(".list-item")
let drag=null
item.forEach(r =>{
    r.setAttribute("draggable","true")
    r.addEventListener("dragstart",function(){
        drag=this
        drag.classList.add("shoot")
    })
    r.addEventListener("dragover",function(event){
        event.preventDefault()
    })
    r.addEventListener("drop",function(){
        if(drag & drag!==this){
            const dragTask=drag.querySelector(".listitem")
            const thisTask=this.querySelector(".listitem")
            if(dragTask && thisTask){
                const tempHTML=dragTask.innerHTML
                dragTask.innerHTML=thisTask.innerHTML
                thisTask.innerHTML=tempHTML
            }
            let dragclass=drag.classList
            let thisclass=this.classList
            dragclass.forEach(items =>{
                if(items.startsWith("list-item")) dragclass=items
            })
            thisclass.forEach(items =>{
                if(items.startsWith("list-item")) thisclass=items
            })
            if(dragclass && thisclass){
                 drag.classList.remove(dragclass)
                drag.classList.add(thisclass)
                this.classList.remove(thisclass)
                this.classList.add(dragclass)
            }
            setTimeout(function(){
              if(drag) drag.classList.remove("shoot")
            },500)
        }
        drag=null
    })
    r.addEventListener("dragend",function(){
        if(drag) drag.classList.remove("shoot")
            drag=null
    })
})
