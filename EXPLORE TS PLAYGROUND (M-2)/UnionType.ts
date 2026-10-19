let passworod : string | number = 20

type UserInfo = {
  first : string,
  last : string,
  age : number 
}

type AccountDetails = {
  email : string,
  password : string
}

// In this case we use both UserInfo and AccountDetails 
let User : UserInfo | AccountDetails = {
  first: "aman",
  last : "shankar Mahapatra ",
  age: 21
}

const items: (number | string)[]=[1,5,4,'hello']
console.log(items)
