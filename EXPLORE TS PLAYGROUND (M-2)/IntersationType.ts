type UserInfo = {
  first: string
  last: string
  age: number
}

type AccountDetails = {
  email: string
  password: string
}

type User = UserInfo & AccountDetails

const aman: User = {
  first: "aman",
  last: "shankar mahapatra",
  age: 21,
  email:"aman1459@gmail.com",
  password: "14596519"
}

console.log(`Name: ${aman.first} ${aman.last} Age: ${aman.age} Email: ${aman.email} Password: ${aman.password}`)