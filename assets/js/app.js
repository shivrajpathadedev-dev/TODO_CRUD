const cl=console.log;

const todoform=document.getElementById("todoform");
const todoItem=document.getElementById("todoItem");
const cardbody=document.getElementById("cardbody");
const todocontainer=document.getElementById("todocontainer");
const updatebtn=document.getElementById("updatebtn");
const submitbtn=document.getElementById("submitbtn");




let todoarr=[
    {
        todoItem:"css",
        todoId:"123"
    },
    {
        todoItem:"js",
        todoId:"321"
    }
]


const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}


function createList(arr){
    let result=`<ul class="list-group">`
     
    arr.forEach(ele=>{
        result+=`<li id="${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                                <strong>${ele.todoItem}</strong>
                                <div>
                                <i onclick="onEdit(this)" 
                                type="button" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                <i onclick="onRemove(this)" 
                                type="button"  class="fa-regular fa-trash-can fa-2x text-danger"></i>
                                </div>
                            </li>`
    })
    result+=`</ul>`
   todocontainer.innerHTML=result;
    
}

 function onaddTodo(eve){
    eve.preventDefault()

    let todoObj={
        todoItem : todoItem.value,
        todoId: uuid()
    }
    
    todoform.reset()
    todoarr.push(todoObj)
    // createList(todoarr)

    let li=document.createElement('li')
    li.id=todoObj.todoId
    li.className=`list-group-item d-flex justify-content-between align-items-center`
    li.innerHTML=`<strong>${todoObj.todoItem}</strong>
                                <div>
                                <i 
                                onclick="onEdit(this)" 
                                type="button" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                <i  
                                onclick="onRemove(this)" 
                                type="button" class="fa-regular fa-trash-can fa-2x text-danger"></i>
                                </div>`
    let ul=document.querySelector('#todocontainer ul')
    ul.prepend(li)
              
 }

 //Edit
 let EDIT_ID
 function onEdit(ele){
    EDIT_ID=ele.closest('li').id
    // cl(EDIT_ID)
    let EDIT_OBJ=todoarr.find(c=>c.todoId===EDIT_ID)

    todoItem.value=EDIT_OBJ.todoItem
    submitbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
}

function onupdatetodo(eve){
    let UPDATE_OBJ={
        todoItem:todoItem.value,
        todoId:EDIT_ID
    }

    todoform.reset()

    let getIndex=todoarr.findIndex(c=>c.todoId===EDIT_ID)
    todoarr[getIndex]=UPDATE_OBJ
    updatebtn.classList.add('d-none');
    submitbtn.classList.remove('d-none');
    
    let li=document.getElementById(EDIT_ID).firstElementChild
    li.innerText=UPDATE_OBJ.todoItem
}

function onRemove(eve){
    let REMOVE_ID=eve.closest('li').id
// cl(REMOVE_ID)
  let getindex=todoarr.findIndex(c=>c.todoId===REMOVE_ID)

  todoarr.splice(getindex,1)
  eve.closest('li').remove()
}
createList(todoarr)
todoform.addEventListener('submit',onaddTodo)
updatebtn.addEventListener('click',onupdatetodo)


















