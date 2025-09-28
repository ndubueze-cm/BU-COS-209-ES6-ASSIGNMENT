class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  walk(){
    return `${this.name} is walking now`;
  }
}

const emma = new Person("Emmanuel", 29);


console.log(emma)
console.log(emma.walk())