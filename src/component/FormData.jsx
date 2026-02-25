import React from 'react'
import { useState } from 'react'

const FormData = () => {

     const[list,setList]=useState([])
      const[name,setName]=useState('')
        const[msg,setMsg]=useState('')
        const[email,setEmail]=useState('')

        const handleSub=(e)=>{
              e.preventDefault()
              setList([...list,{name,email,msg}])

        }
 

   
  return (
    <>
        <form onSubmit={handleSub}>
       <input type="text" onChange={e=>setName(e.target.value)}  required />
       <input type="text" onChange={e=>setMsg(e.target.value)} required />
       <input type="text" onChange={e=>setEmail(e.target.value)} required />
       <button type="submit" >submit</button>

      </form>

      <ul >
        {list.map((o)=>(
            <span key={o.name}>name:{o.name}-message:{o.msg}-email:{o.email}</span>
            
            
        ))}
        
      </ul>
    </>
  )
}






export default FormData
