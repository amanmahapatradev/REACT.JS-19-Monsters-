import { useState, type ChangeEvent, type FormEvent } from 'react'

interface ContactFormState {
    name: string
    email: string
}

const ContactForm = () => {
    const [formData, setFormData] = useState<ContactFormState>({
        name: "",
        email: ""
    })
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData((prevState) => ({...prevState, [name]: value}))
    }
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log('Form Submitted', formData)
    }
    return (
        <form onSubmit={handleSubmit} >
            <div>
                <label>
                    Name: <input style={{color: "black"}} type="text" name="name" value={formData.name} onChange={handleChange} />
                </label>
                <br/>
                <label>
                    Email: <input style={{color: "black"}} type="email" name="email" value={formData.email} onChange={handleChange} />
                </label>
            </div>

            <button style={{ color: "black" }} type='submit'>Submit</button>
      </form>
  )
}

export default ContactForm