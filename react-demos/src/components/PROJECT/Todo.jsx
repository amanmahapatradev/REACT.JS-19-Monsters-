import React, { useState } from 'react'
import './style.css'

const Todo = () => {
    const [todos, setTodos] = useState([])
    const [input, setInput] = useState("")

    const handleSubmit = (e) => {
        if (e) e.preventDefault()
        if (!input.trim()) return

        setTodos((prevTodos) =>
            prevTodos.concat({
                text: input.trim(),
                id: Date.now(),
            })
        )
        setInput("")
    }

    const removeTodo = (id) => {
        setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id))
    }

    return (
        <div className='container'>
            <form onSubmit={handleSubmit} className='todo-form'>
                <input
                    type="text"
                    placeholder='New Todo'
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className='submit-btn'>Submit</button>
            </form>

            <ul className='todosList'>
                {todos.map(({ text, id }) => (
                    <li className="todo" key={id}>
                        <span>{text}</span>
                        <button className='close' onClick={() => removeTodo(id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Todo