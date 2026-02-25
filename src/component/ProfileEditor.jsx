import React, { useState } from 'react'

const ProfileEditor = () => {
    const[profile,setProfile]=useState({name:'',age:0,email:''},)
    const[name,setName]=useState('')
    const[age,setage]=useState(0)
    const[email,setEmail]=useState('')
    const handleSub=(e)=>{
        e.preventDefault()
        setProfile({name,age,email})
    }
  return (
    <>
      <form onSubmit={handleSub}>
       <input type="text" onChange={e=>setName(e.target.value)} />
       <input type="number" onChange={e=>setage(e.target.value)} />
       <input type="text" onChange={e=>setEmail(e.target.value)} />
       <button type="submit" >submit</button>

      </form>


      <ul>
        <li key="1">{profile.name}</li>
        <li key="2">{profile.age}</li>
        <li key="3">{profile.email}</li>
      </ul>
    </>
  )
}

export default ProfileEditor
