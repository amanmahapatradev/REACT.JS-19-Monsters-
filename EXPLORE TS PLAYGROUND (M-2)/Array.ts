// const nums: number[] = [1,2,'string',true]
const nums: number[] = [1,2,,3,4,5]
const str: string[] =["one","two","Three"]
console.log(str)
console.log(nums)

const items : string[]= []
items.push("Keyboard")
// items.push(12)
console.log(items)

const numList: number[]= []
numList.push(20)
console.log(numList)

const item: Array<number> = [1,5,4,6,8]
console.log(item)

// Multidimentional Array

const singleDi : number[] = [1,2,3,4,5,6]
const multiDi : number[][] = [[1,2,3,4,5,6]]
const triple : number[][][] = [[[1,2,3,4,5,6]]]

console.log(singleDi)
console.log(multiDi)
console.log(triple)

// Objects

const person : {firstName: string; lastName: string; age: number} = {
  firstName: 'Aman',
  lastName: 'Shankar Mahapatra',
  age: 30
}

console.log(`Name: ${person.firstName} ${person.lastName} Age: ${person.age}`)
// --------------------------------------------------------
function printUser(): {name: string; age: number; location: string} {
  return {
    name: "Aman",
    age: 20,
    location: 'India'
  }
}
const res = printUser()
console.log(res);
