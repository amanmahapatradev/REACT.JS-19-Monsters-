import React,{useState} from 'react'

const Form = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [errorUserName,setErrorUserName] = useState('')
    const [errroEmail,setErrorEmail] = useState('')
    const [errorPassword,setErrorPassword] = useState('')
    const [errorConfirmPassword,setErrorConfirmPassword] = useState('')

  return (
    <div>Form</div>
  )
}

export default Form