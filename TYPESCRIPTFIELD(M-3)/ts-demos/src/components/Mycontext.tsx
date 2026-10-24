import { createContext, useState, type FC, type ReactNode } from 'react';

interface MyContextProps {
    count: number,
    increment: () => void,
    decrement: () => void
}

export const Mycontext = createContext<MyContextProps>({
    count: 0,
    increment: () =>{},
    decrement: () =>{}
})

interface MyProviderProps {
    children?: ReactNode
}

const MyProvider: FC<MyProviderProps> = ({ children }) => {
    const [count, setCount] = useState(0)

    const increment = () => {
        setCount(count + 1)
    }

    const decrement = () => {
        setCount(count - 1)
    }

    return (
        <Mycontext.Provider value={{ count, increment, decrement }}>
            {children}
        </Mycontext.Provider>
    )
}

export default MyProvider