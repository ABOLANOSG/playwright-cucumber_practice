
const person = {name: "test", age: 18};
//option1 Object.freeze(person);
//option 2
/*interface Person {
    readonly age: Number;
    name: String;
}*/

//console.log(person.age);

//person.age = 20;

//.log(person.age);

/*console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve()
  .then(() => {
    console.log('C');
    setTimeout(() => console.log('D'), 0);
  })
  .then(() => console.log('E'));
console.log('F');*/

const numeros = [1, 2, 3, 4];
const doubles = numeros.map(num => num * 2);
console.log(doubles);


const users = [
    {name: "anna", age: 18},
    {name: "Luis", age: 15},
    {name: "Maria", age: 20}
];

const mayors = users.filter(mayorUser => mayorUser.age >= 18);

console.log(mayors);

const inventory = ["apple", "banana", "melon"];
const findFruit = inventory.find(fruit => fruit === "banana");

console.log(findFruit);

const prices = [10, 11, 12];

const total = prices.reduce((a, b) => a + b, 0);

console.log(total);

const originalArray = [1, 2, 3, 4, 5];

const copyArray = [...originalArray, 6, 7, 8];

console.log(copyArray);

const numbers = [1, 2, 3, 4, 5, 6];

const biggestNumber = Math.max(...numbers);

console.log(biggestNumber);