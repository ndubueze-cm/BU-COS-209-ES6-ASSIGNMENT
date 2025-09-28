const numbers = [10, 20, 30, 40];
const [first, second, ...rest] = numbers;
console.log(first, second, rest);




const person = {
  name: "Mike",
  location: { city: "Lagos", country: "Nigeria" },
  hobbies: ["reading", "coding"],
};

const {
  name,
  location: { city },
  hobbies,
} = person;
console.log(name, city, hobbies[1]);
