import React from 'react'

const LoginStatus = ({isLoggedIn}) => {
if (isLoggedIn) {
    return <h1>Welcome back user !</h1>
}else{
    return <h1>please log in !</h1>
}
}

export default LoginStatus
