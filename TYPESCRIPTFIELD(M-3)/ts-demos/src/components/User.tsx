import type { FC, ReactNode } from 'react';

const User = ({name,age,isStudent}: { name: string; age: number;  isStudent: boolean}) => {
    return (
        <div>
            <h2>{name}</h2>
            <h2>{age}</h2>
            <h2>{isStudent}</h2>
        </div>
    )
}

export default User

// Destructuring (Using the "type" module)
type UserShape = {
    name: string
    age: number
    isStudent: boolean
}
const User1 =({ name, age, isStudent }: UserShape) => {
    return (
        <div>
            <h2>{name}</h2>
            <h2>{age}</h2>
            <h2>{isStudent}</h2>
        </div>
    )
}

export { User1 }

// Destructuring (Using the "Interface" module)
interface UserShape1 {
    children: ReactNode
}
const User2 = ({ children }: UserShape1) => {
    return (
        <div>
            <h1>{children}</h1>
        </div>
    )
}
export { User2 }

// Another format for description

type UserShape2 = {
    name: string
    age: number
    isStudent: boolean
}
const User3: FC<UserShape2> = ({ name, age, isStudent }) => {
    return (
        <div>
            <h1>{ name }</h1>
            <h1>{ age }</h1>
            <h1>{ isStudent }</h1>
        </div>
    )
}
export { User3 }