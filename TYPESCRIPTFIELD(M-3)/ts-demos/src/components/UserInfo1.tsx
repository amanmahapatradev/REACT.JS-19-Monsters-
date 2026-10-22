import React from 'react'
export type Info = {
    username: string;
    email: string;
    age: number;
    location: string[];
}

const UserInfo1 = ({username, email, age, location}: Info) => {
  return (
      <ul>
          <li>{username}</li>
          <li>{email}</li>
          <li>{age}</li>
          <li>{JSON.stringify(location)}</li>
    </ul>
  )
}

export default UserInfo1