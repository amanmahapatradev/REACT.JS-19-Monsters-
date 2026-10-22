import React from 'react'
import type { Info } from './UserInfo1'

type AdminInfoList = Info & {admin: string}

const AdminInfo1 = ({ username,email,age,location, admin} : AdminInfoList) => {
  return (
      <ul>
          <li>{username}</li>
          <li>{email}</li>
          <li>{age}</li>
          <li>{JSON.stringify(location)}</li>
          <li>{admin}</li>
    </ul>
  )
}

export default AdminInfo1