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