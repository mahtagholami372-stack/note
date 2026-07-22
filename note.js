const closeBtn=document.querySelectorAll(".plus")
const modal=document.querySelector("#myModal")
closeBtn.forEach(function(q) {
    q.addEventListener("click",function(){
        c = q.closest(".today1, .today2, .today3").querySelector(".list");
        modal.style.display="flex"
    })
    const closebtn = document.querySelector(".close-button");
if(closebtn){
    closebtn.addEventListener("click",function(){
        modal.style.display="none";
    })
}
    
});

const modalmsg=document.querySelector("#modal-msg")
const subb=document.querySelector(".sub")
const t=document.querySelector(".result")
const pdateInput = document.querySelector(".pdate"); 
const ptimeInput = document.querySelector(".ptime"); 
let c;
let istask=true
subb.addEventListener("click",function(){
       if(istask){
        const r=t.value.trim()
        const date=pdateInput.value.trim()
        const time=ptimeInput.value.trim()
    
if(r==="" || date==="" || time===""){
    modalmsg.textContent="Please complete all required fields"
    modalmsg.style.display="flex"
    setTimeout(function(){
        modalmsg.style.display="none"
    },3000)
    return
}
            else{
            const newItem=document.createElement("li")
            newItem.dataset.date = date;
            const checkbox=document.createElement("input")
            checkbox.type="checkbox"
            checkbox.checked = false;
            checkbox.addEventListener("change",function(e){
    const wrapper = e.target.parentElement.querySelector(".task-content");
    if(e.target.checked){
        wrapper.style.textDecoration="line-through"
    }
    else{
        wrapper.style.textDecoration="none"
    }
})
            newItem.appendChild(checkbox)
            const wrapper=document.createElement("div")
wrapper.className="task-content"

const titleSpan=document.createElement("span")
titleSpan.className="task-title"
titleSpan.textContent=r

const dateSpan=document.createElement("span")
dateSpan.className="task-date"
dateSpan.innerHTML=`<i class="fa-regular fa-calendar"></i> ${date} — ${time}`

wrapper.appendChild(titleSpan)
wrapper.appendChild(dateSpan)
newItem.appendChild(wrapper)
const creatButton=document.createElement("button")
creatButton.className="deletebtn"
creatButton.textContent="✕"
newItem.appendChild(creatButton)
            c.appendChild(newItem)
            modal.style.display="none"
             t.value=""
             pdateInput.value=""
             modalmsg.textContent=""
             modalmsg.style.display="none"
       
            
        }  
          
    }        
})

t.addEventListener("input",function(){
    const r=t.value.trim()
    if(!c) return
    const d=Array.from(c.children).some(function(li){
    return li.querySelector(".task-title").textContent === r
})
if(d && r!==""){
    modalmsg.textContent="This task has already been registered"
    modalmsg.style.display="flex"
}
else{

    modalmsg.textContent=""    
    modalmsg.style.display="none"
        
}
})


$(".pdate").pDatepicker({
    format: 'YYYY/MM/DD',
    autoClose: true,
    calendarType: 'persian',
    calendar:{
        persian: {
            locale: 'fa'
        },
        gregorian: {
            show: false 
        }
    },
    toolbox:{
        calendarSwitch:{
            enabled: false 
        }
    }
});
$(".ptime").pDatepicker({
    onlyTimePicker: true, 
    format: 'HH:mm',      
    autoClose: true,
    calendarType: 'persian',
    calendar:{
        persian: {
            locale: 'fa' 
        }
    }
});
const box=document.querySelectorAll(".today1, .today2, .today3")
let drag=null
box.forEach(r =>{
    r.setAttribute("draggable", "true")
    r.addEventListener("dragstart",function(){
        drag=this
        drag.classList.add("shoot")
    })
    r.addEventListener("dragover",function(e){
        e.preventDefault()
    })
    r.addEventListener("drop",function(){
        if(drag && drag!==this){
            const dragTask=drag.querySelector(".list")
            const thisTask=this.querySelector(".list")
            if(dragTask && thisTask){
                const tempHTML=dragTask.innerHTML
                dragTask.innerHTML=thisTask.innerHTML
                thisTask.innerHTML=tempHTML
            }
            let dragclass=drag.classList
            let thisclass=this.classList
            dragclass.forEach(item =>{
                if(item.startsWith("today")) dragclass=item
            })
            thisclass.forEach(item =>{
                if(item.startsWith("today")) thisclass=item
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
            if(drag)drag.classList.remove("shoot")
                drag=null
        })
})


const toggleBtn=document.querySelector(".toggle")
const circleBtn=document.querySelector(".circle")

toggleBtn.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode")
    if(document.body.classList.contains("dark-mode")){
        toggleBtn.textContent="☀️"
    }
    else{
        toggleBtn.textContent="🌙"
    }
})

const searchinput=document.querySelector(".search-input")
const searchBtn=document.querySelector(".searchicon")
document.addEventListener("click",function(event){
    if(event.target.closest(".searchicon")){
          searchinput.style.display="block"
    }

})


const allDays=document.querySelectorAll(".today1, .today2, .today3")
const weekDays={
  "Saturday": "today1",
  "Sunday": "today2",
  "Monday": "today1",
  "Tuesday": "today2",
  "Wednesday": "today3",
  "Friday": "today1"
};
searchinput.addEventListener("input",function(){
    const searchitem=searchinput.value
    allDays.forEach(item =>{
        item.classList.remove("hilight")
    })
    if(searchitem){
        for(const days in weekDays){
            if(days.includes(searchitem)){
                const daysbox=weekDays[days]
                const targetbox=Array.from(allDays).find(item => item.classList.contains(daysbox))
                if(targetbox){
                    targetbox.classList.add("hilight")
                }
            }
        }
    }
}) 
const workBtn=document.querySelector(".work")
const MSG=document.querySelector("#work1")
const MODAL=document.querySelector("#Modal-Msg")
const worklist=document.querySelector(".work-list")
if(workBtn){
    workBtn.addEventListener("click",function(){
     worklist.innerHTML=""
     const alllist=document.querySelectorAll(".today1 .list, .today2 .list, .today3 .list")
     alllist.forEach(function(list){
        const item=list.querySelectorAll("li")
        item.forEach(function(li){
            const checkbox=li.querySelector("input[type='checkbox']")
            if(checkbox && checkbox.checked){
                const newLi=document.createElement("li")
                newLi.textContent=li.querySelector("span").textContent
                worklist.appendChild(newLi)
            }
        })
     })
     MSG.style.display="flex"
     MODAL.style.display="flex"
    })
    
}

const closee=document.querySelector(".closebutton")
if(closee){
    closee.addEventListener("click",function(){
       MODAL.style.display="none"
        MSG.style.display="none"  
    })
}   
const TodayyBtn=document.querySelector(".Todayy")
const MG=document.querySelector("#note")
const MOD=document.querySelector("#Today-Modal-Msg")
const notelist=document.querySelector(".note-list")

if(TodayyBtn){
    function normalizeDigits(str){
    const fa = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹']
    return String(str).replace(/[۰-۹]/g, d => fa.indexOf(d))
}

TodayyBtn.addEventListener("click",function(){
        notelist.innerHTML=""
        
        const todayDate = normalizeDigits(new persianDate().format("YYYY/MM/DD"))
        const todayDateEl = document.querySelector(".today-date")
        if(todayDateEl) todayDateEl.textContent = todayDate
        
        let total = 0
        let done = 0
        
        const allLis = document.querySelectorAll(".today1 .list li, .today2 .list li, .today3 .list li")
        
        allLis.forEach(function(li){
            const rawDate = li.dataset.date
            if(!rawDate) return;

            if(normalizeDigits(rawDate) === todayDate){
                total++
                const checkbox = li.querySelector("input[type='checkbox']")
                if(checkbox && checkbox.checked) done++
                
                const newLi = document.createElement("li")
                newLi.textContent = li.querySelector(".task-title").textContent
                notelist.appendChild(newLi)
            }
        })
        
        const percent = total === 0 ? 0 : Math.round((done/total)*100)
        const percentEl = document.querySelector(".progress-percent")
        const fillEl = document.querySelector(".progress-bar-fill")
        if(percentEl) percentEl.textContent = percent + "٪"
        if(fillEl) fillEl.style.width = percent + "%"
        
        MG.style.display="flex"
        MOD.style.display="flex"
    })
    
}
const closes=document.querySelector(".closesbutton")
if(closes){
    closes.addEventListener("click",function(){
       MOD.style.display="none"
        MG.style.display="none"  
    })
}   
document.querySelector(".total").addEventListener("click",function(event){
    const eventt=event.target.closest(".deletebtn")
    if(eventt){
         console.log("ggg")
        eventt.closest("li").remove()
    }
})
const tt=document.querySelector(".not")
tt.addEventListener("click",function(){
    window.location.href="note2.html"
})





