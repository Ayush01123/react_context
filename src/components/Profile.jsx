import React from 'react'
import { userApp } from '../AppContext'

function Profile() {
    const {user,login} = userApp();
  return (
    <div>
        <h3>Profile : </h3>
        <p>Name : {user.name}</p>
        <p>Role : {user.role}</p>

        <button onClick={()=>login()}>login</button>
    </div>
  )
}

export default Profile