import React from 'react'
import { useState } from 'react'

const Todolist = () => {
    const[list ,setList]= useState([])
    const[todo,setTodo]=useState('')

    const handlelist=()=>{
        setList([...list,todo])
    }
  return (
    <>
      <input type="text" onChange={(e)=>setTodo(e.target.value)} />
      <button
        type="button"
        className="btn btn-primary"
        onClick={handlelist}
      >
        add
      </button>
      
      <ul>
        {
            list.map((l)=>(
                <li key={l}>{l}</li>
            ))
        }
      </ul>

    </>
  )
}

export default Todolist
