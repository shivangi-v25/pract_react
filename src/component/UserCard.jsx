import React from 'react'

const UserCard = ({name,email}) => {


  return (
    <>
      <div className="card p-2 bg-primary col-5">
      
        <div className="card-body">
            
            <p className="card-text"> name:{name}- email:{email}</p>
        </div>
      </div>
      
    </>
  )
}

export default UserCard
