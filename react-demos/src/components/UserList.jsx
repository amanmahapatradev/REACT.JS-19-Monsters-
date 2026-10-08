// List - 3 (UserList) ####################################################### 
import React from 'react'

const UserList = () => {
    const users = [
        { id: 1, name: "Alex", age: 25},
        { id: 2, name: "John", age: 30},
        { id: 3, name: "Jeson", age: 28},
        { id: 4, name: "Jone", age: 24}
    ]
  return <div>
    { users.map((users) => (
        <div key={users.id}>

            <h3>name : {users.name}</h3>
            <p>age : {users.age}</p>

        </div>
    ))}
  </div>
}

export default UserList