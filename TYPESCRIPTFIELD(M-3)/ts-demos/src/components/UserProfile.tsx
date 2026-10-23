import { useState } from 'react'

interface UserProfileState {
    name: string
    age: number
    email: string
}

const UserProfile = () => {
    const [profile, setProfile] = useState<UserProfileState>({
        name: '',
        age: 0,
        email: '',
    })

    const updateName = (name: string) => {
        setProfile((prevProfile) => ({ ...prevProfile, name }))
    }

    const updateAge = (age: string) => {
        setProfile((prevProfile) => ({ ...prevProfile, age: Number(age) || 0 }))
    }

    const updateEmail = (email: string) => {
        setProfile((prevProfile) => ({ ...prevProfile, email }))
    }

    return (
        <div>
            <h2>User Profile</h2>
            <div>
                <input
                    type="text"
                    placeholder="Name"
                    value={profile.name}
                    style={{ color: 'black'}}
                    onChange={(e) => updateName(e.target.value)}
                />
            </div>
            <div>
                <input
                    type="number"
                    placeholder="Age"
                    value={profile.age > 0 ? profile.age : ''}
                    style={{ color: 'black' }}
                    onChange={(e) => updateAge(e.target.value)}
                />
            </div>
            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={profile.email}
                    style={{ color: 'black' }}
                    onChange={(e) => updateEmail(e.target.value)}
                />
            </div>

            <h3>Profile Information</h3>
            <p>Name: {profile.name}</p>
            <p>Age: {profile.age}</p>
            <p>Email: {profile.email}</p>
        </div>
    )
}

export default UserProfile