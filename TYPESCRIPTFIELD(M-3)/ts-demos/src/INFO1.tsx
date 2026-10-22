import React from 'react'
import UserInfo1 from './components/UserInfo1'
import AdminInfo1 from './components/AdminInfo1'

const INFO1 = () => {
  return (
      <div>
          <h1>User Info 👇</h1>
          <UserInfo1 username="Alex" email="alex@gmail.com" age={20} location={["Earth" , "USA"]} />
          
          <h1>Admin Info 👇</h1>
          <AdminInfo1 username="Alex" email="alex@gmail.com" age={20} location={["Jupiter", "USA"]} admin= "yes"/>
          
    </div>
  )
}

export default INFO1