import React from 'react'

const Register = () => {
  return (
    <>
      <div className="card">
        
        <div className="card-body">
            <h4 className="card-title">form</h4>
            
         <form >
            <div class="form-floating mb-3">
                <input
                    type="text"
                    class="form-control"
                    name="formId1"
                    id="formId1"
                    placeholder=""
                />
                <label for="formId1">Name</label>
            </div>
            
            <div class="form-floating mb-3">
                <input
                    type="email"
                    class="form-control"
                    name="formId1"
                    id="formId1"
                    placeholder=""
                />
                <label for="formId1">Email</label>
            </div>
            
            <div class="form-floating mb-3">
                <input
                    type="password"
                    class="form-control"
                    name="formId1"
                    id="formId1"
                    placeholder=""
                />
                <label for="formId1">password</label>
            </div>
             <button
                type="button"
                class="btn btn-primary"
             >
submit
             </button>
             
         </form>

        </div>
      </div>
      
    </>
  )
}

export default Register
