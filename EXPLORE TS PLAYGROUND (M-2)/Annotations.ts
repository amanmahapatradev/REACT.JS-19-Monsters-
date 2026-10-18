// String
let myName: string = 'Aman shankar'
console.log(myName)

// Number 
let favName: number = 12
console.log(favName)

// Boolean
let tsHard: boolean = true
tsHard = false
console.log(tsHard);

// return Annotations(Regular)
function returnfun(x: number):number {
  return x*x
}
const func = returnfun(2)
console.log(func)

// return Annotations(Arrow)
const doub = (x: number) : number => x*x
console.log(doub(2))

// Void
function printMessage(message: string): void {
  console.log(`This is my ${message}`)
}
printMessage("message");

// Nevern keyword

function throwError(msg:string): never {
  throw new Error(msg)
}
function infiniteLoop(): never {
  while(true) {}
}

let x: never;
function neverReturn(parms:true){
  while(true) {}
}
x = neverReturn();
