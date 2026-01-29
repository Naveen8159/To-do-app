import React, { useState } from 'react'
import './Todo.css'
function Todo() {
    const[tasks,setTasks] = useState(["Eat Breakfast","Take Bath","Go For Walk"])
    const[newtasks,setNewtasks] = useState("")

    function handleInputchange(event){
        setNewtasks(event.target.value)
    }
    function addTask(){
        if(newtasks.trim ()!=="" ){
            setTasks(t=>[...tasks,newtasks])
            setNewtasks("")
        }
       
    }
    function deleteTask(index){
        const updatetasks = tasks.filter((_,i)=>i !==index)
        setTasks(updatetasks)
    }
    function moveTaskUp(index){
        if(index>0){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks)
            
        }
    }
    function moveTaskDown(index){
         if(index < tasks.length -1){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks)
            
        }
    }
  return (
    <div className="Todo-main">
        <h1>TODO LIST</h1>
        <div className="input-field">
             
        <input  type='text' placeholder='Enter Task' value={newtasks}
        onChange={handleInputchange}/>
        <button className = "add-button"onClick={addTask}>ADD</button>
        </div>
       
        <ol>
            {tasks.map((task,index)=>(
                <li key={index}>
                    <span>{task}</span>
                    <button className="delete-button"onClick={()=>deleteTask(index)}>Delete</button>
                    <button className = "moveup"onClick={()=>moveTaskUp(index)}>UP</button>
                    <button className="movedown" onClick={()=>moveTaskDown(index)}>Down</button>
                    </li>
                   
            ))}
            
        </ol>
         
    </div>
    
  )
}

export default Todo