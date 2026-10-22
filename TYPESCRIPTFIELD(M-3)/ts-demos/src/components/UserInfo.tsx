import type { Info } from "../types"

type UserInfoProps = {
    user: Info
}

const UserInfo = ({ user }: UserInfoProps) => {
    return (
    <div>
      <h2>User Info</h2>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

export default UserInfo