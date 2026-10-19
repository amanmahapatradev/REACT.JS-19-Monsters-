// Public
class Persons { 
  public first: string;
  public last: string;

  constructor(first: string , last: string){
    this.first = first;
    this.last = last;
  }
}

let p1 = new Persons("John" , "Doe")
console.log(p1.first)

// Private & Protected

class Person {
  private first : string
  public last : string
  protected age : number

  constructor(first: string , last: string , age: number) {
    this.first = first
    this.last = last
    this.age = age
  }
  getName(): string {
    return `${this.first} ${this.last} ${this.age}`
  }
}

// let p2 = new Person("John", "Doe", 21)
// console.log(p2.getName())

class Person2 extends Person {
  constructor(first: string , last: string , age: number){
    super(first,last,age)
  }
}
const aman = new Person2("aman", "Shankar" , 21)
console.log(aman)

