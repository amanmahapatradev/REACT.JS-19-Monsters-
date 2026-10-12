import { useContext, useState} from 'react'
import { UserContext } from './UserContext(9)'
import { BiColor } from 'react-icons/bi'

const UpdateUser = () => {
    const {updateUser} = useContext(UserContext)
    const [newName, setNewName] = useState('')

    const handleSubmit = e => {
        e.preventDefault()
        if(newName.trim()){
            updateUser(newName)
            setNewName('')
        }
    }

  return (
    <div>
        <h2>Update User Name</h2>
        <form onSubmit={handleSubmit}>
            <input style={{color:"black"}}
              type="text" 
              value={newName} 
              onChange={e => setNewName(e.target.value)} 
              placeholder='Enter New Name'
            />
            <button type="submit" style={{color: "black"}}>Update</button> 
        </form>
    </div>
  )
}

export default UpdateUser