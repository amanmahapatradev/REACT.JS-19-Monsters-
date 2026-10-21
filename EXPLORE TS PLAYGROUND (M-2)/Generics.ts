function printNumber(item: number, defaultValue : number): [number, number] {
  return [item , defaultValue]
}
function printString(item: string, defaultValue: string): [string, string] {
  return [item,defaultValue]
}
function printBoolean(item: boolean, defaultValue: boolean): [boolean, boolean] {
  return [item,defaultValue]
}

const num = printNumber(12,20)
console.log(num)
const string = printString("aman", "shankar")
console.log(string)
const bool = printBoolean(true,false)
console.log(bool)


function Printany(item: any, defaultValue: any): [any, any]{
  return [item, defaultValue]
}
const Any = Printany(1,"sharktenk")
console.log(Any)

// -----------------------------------------------------------------
// Generic function
function uniqueDataTypesFunc<Type>(item: Type, defaultValue:Type): [Type,Type] {
  return [item, defaultValue]
}
const number = uniqueDataTypesFunc<number>(10, 20)
const str = uniqueDataTypesFunc<string>("Hello", "bady")
const Bool = uniqueDataTypesFunc<boolean>(true,false)
console.log(number)
console.log(str)
console.log(Bool)



function DogData<T>(item: T, defaultValue: T): [T, T]{
  return [item, defaultValue]
}
interface Dog {
  name: string
  breed: string
}

const dog1 = DogData<Dog>(
  { name: "Buddy", breed: "Labrador" },
  { name: "Default", breed: "Unknown" }
)
console.log(dog1);



function getRandomKeyValuePair<True>(obj: { [key: string]: True }): {
  key: string
  value: True
}{
  const keys = Object.keys(obj)
  const randomKey = keys[Math.floor(Math.random() * keys.length)]
  return {key: randomKey, value: obj[randomKey]}
}

const stringObject = { a: 'apple', b: 'banana', c: 'cherry' }
const res1 = getRandomKeyValuePair<string>(stringObject)
console.log(res1) 

const numberObject = { one: 1, two: 2, three: 3 }
const randomNumberPair = getRandomKeyValuePair<number>(numberObject)
console.log(randomNumberPair)


function filterArray<F> (array: F[], condition: (item: F) => boolean): F[] {
  return array.filter((item) => condition(item))
}
const numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const evenNumbers = filterArray<number>(numberArray, (num) => num % 2 === 0)
console.log(evenNumbers)

const stringArr = ['apple', 'banana', 'orange', 'pinaple']
const shortWords = filterArray<string>(stringArr, (words) => words.length < 6)
console.log(shortWords)

interface Fruit {
  name: string 
  color: string
}
const fruitArray: Fruit[] = [
  { name: 'apple', color: 'red' },
  { name: 'banana', color: 'Yellow' },
  { name: 'Orange' , color: 'orange' }
]
const redFruits = filterArray<Fruit>(fruitArray, (fruit) => fruit.color === 'red')
console.log(redFruits)



// -----------------------------------------------------------
//  Generic function with two value 
function reversePair<T, U>(value1: T, value2: U): [T,U]{
  return [value1, value2]
}
const RP = reversePair("hello", 20)
console.log(RP)

class Box<Z>{
  private content: Z

  constructor(initialContact : Z) {
    this.content = initialContact
  }
  getContent(): Z {
    return this.content
  }
  setContent(newContent: Z): void {
    this.content = newContent
  }
}
// For string
const stringBox = new Box<string>("Hello, TS")
console.log(stringBox.getContent())
stringBox.setContent("new Content added")
console.log(stringBox.getContent());

// for Number 
const numberBox = new Box<number>(100)
console.log(numberBox.getContent())
numberBox.setContent(150)
console.log(numberBox.getContent()) 