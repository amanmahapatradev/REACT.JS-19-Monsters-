import UserInfo from './components/UserInfo'
import AdminInfo from './components/AdminInfo'
import type { Info, AdminInfoList } from './types'

const App3 = () => {
    const user : Info = {
        id: 1,
        name: "John Doe",
        email: "johndoe@gmail.com"
    }

    const admin : AdminInfoList = {
        id: 2,
        name: "Ayush Raj",
        email: "ayush1459@gmail.com",
        role: "admin",
        lastLogin: new Date()
    }
  return (
      <div>
        <UserInfo user={user}  />
        <AdminInfo admin={admin} />
    </div>
  )
}

export default App3