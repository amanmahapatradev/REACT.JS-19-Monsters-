class Dog {
  bark(): void {
    console.log("Woff Woff")
  }
}
class Cat {
  meow(): void {
    console.log("Meow")
  }
}
function animalSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark()
  } else {
    animal.meow()
  }
}
const myDog = new Dog()
const myCat = new Cat()

animalSound(myDog)
animalSound(myCat)

// Intersection Type
type Employee = {
  id: number
  name: string

}
type Manager = {
  department: string
  role: string 
}
type ManagerWithEmployeeInfo = Employee & Manager
const manager: ManagerWithEmployeeInfo = {
  id: 123,
  name: "Alex Merson",
  department: "Engineering",
  role: "Team Leader"
}
console.log(manager.id)
console.log(manager.name)
console.log(manager.department)
console.log(manager.role)