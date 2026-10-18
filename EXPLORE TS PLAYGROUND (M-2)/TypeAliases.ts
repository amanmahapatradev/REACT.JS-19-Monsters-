type User = {
  name: string;
  age: number;
  location: string
}

const printUserInfo = (user: User) => {
  return `Name: (${user.name}) Age: (${user.age}) Location: (${user.location})`
}
const res = printUserInfo({name: 'Aman', age:20, location: "India"});
console.log(res);

// Optional peoperties
type User1 = {
  name: string;
  age?: number;
  readonly location: string
}

const user1:User1 = {
  name: "Aman",
  age: 21,
  location: "india"
}
console.log(`Name: ${user1.name} Age: ${user1.age} Location: ${user1.location}` )

