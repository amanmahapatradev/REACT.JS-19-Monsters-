interface Computer {
  name: string;
  ram: number;
  hdd: number;
}
const computerExample: Computer = {
  name: 'i7',
  ram: 8,
  hdd: 100,
}
console.log(computerExample.name)
console.log(computerExample.ram)
console.log(computerExample.hdd)



// Interface for a Class
interface Movie {
  readonly name: string
  rating: number
  genra?: string
}
const movie1: Movie = {
  name: "The Expendable 3",
  rating: 9.9,
  genra: "Action"
}
console.log(movie1)



// Interface for a function
interface MathOperation {
  (x: number, y: number): number;
}
const add: MathOperation = (a, b) => a + b
const subtract: MathOperation = (a, b) => a - b
console.log(add(5, 6));
console.log(subtract(6, 5))



// Interface for defineing person or peprsons
interface Person {
  firstName: string
  lastName: string
  age: number
  sayHello(): void
}
function greet(person: Person) {
  console.log(`Hello, ${person.firstName} ${person.lastName}`)
  person.sayHello();
}
const aman: Person = {
  firstName: "Aman",
  lastName: "Shankar Mahapatra",
  age: 21,
  sayHello() {
    console.log("Hey there!")
  }
}
const ayush: Person = {
  firstName: "Ayush",
  lastName: "Raj Barik",
  age: 21,
  sayHello() {
    console.log("Hey, What's up !")
  }
}
greet(aman)
greet(ayush)



interface Song {
  SongName: string
  SingerName: string
  printSongInfo(songName: string, singername: string): string
}
const song1: Song = {
  SongName: "Top G",
  SingerName: "Subha",
  printSongInfo:(songName, singername) => {
    return `Song: ${songName} Singer: ${singername}`
  }
}
console.log(song1.printSongInfo("Top G", "subha"))



interface MovieDetails {
  readonly name: string
  ratings: number
  printMovieInfo(name: string, price: number, ratings:number): string | number
}
interface MovieGenra extends MovieDetails {
  genra: string
}
const Movie1: MovieGenra = {
  name: 'The Expendable 3',
  genra: 'Action',
  ratings: 8.9,
  printMovieInfo(name: string, price: number, ratings: number): string | number {
    return `Movie Name: ${name} Price: ${price} Rating: ${ratings}`
  }
}
const res = Movie1.printMovieInfo("TheExpendable3", 100, 8);
console.log(res)


interface Vehicle {
  start(): void
  stop(): void
}
class Car implements Vehicle {
  start(): void {
    console.log("Car is starting...")
  }
  stop(): void {
    console.log("Car is stopping...")
  }
}
const myCar = new Car();
myCar.start()
myCar.stop()

// Original Interface
interface Car {
  brand: string
  start(): void
}
// Declaration Margin (Interface extention)
interface Car {
  model: string
  stop(): void
}
const mycar: Car = {
  brand: "BMW",
  model: "M7",
  start() {
    console.log('Start')
  },
  stop() {
    console.log('Stop')
  }
}
mycar.start()
mycar.stop()