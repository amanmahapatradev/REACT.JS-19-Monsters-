import { useRef, useState, type FormEvent } from 'react'

type formData = {
    name: string,
    email: string,
    password: string
}

const Forms = () => {
    const [submittedData, setSubmittedData] = useState<formData>({
        name: '',
        email: '',
        password: ''
    })

    const name = useRef<HTMLInputElement>(null)
    const email = useRef<HTMLInputElement>(null)
    const password = useRef<HTMLInputElement>(null)
    
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const nameValue = name.current!.value
        const emailValue = email.current!.value
        const passwordValue = password.current!.value

        setSubmittedData({
            name: nameValue,
            email: emailValue,
            password: passwordValue
        })
    }
    return (
        <form onSubmit={handleSubmit}>
            <input style={{color: "black"}} type="text" placeholder='Enter your Name' ref={name} />
            <input style={{color: "black"}} type="email" placeholder='Enter your Email' ref={email} />
            <input style={{color: "black"}} type="password" placeholder='Enter your Password' ref={password} />
            <button style={{ color: "black" }} type='submit'>Submit</button>
        <section>
                <h1 style={{color: "black"}}>Name: { submittedData.name }</h1>
                <h1 style={{color: "black"}}>Email: { submittedData.email }</h1>
                <h1 style={{color: "black"}}>Password: { submittedData.password }</h1>
        </section>
        </form>
  )
}

export default Forms