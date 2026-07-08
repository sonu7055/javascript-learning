//object litheral
// let student= {
//     name: "shradha",
//     age: 23,
//     marks:94.4
// };
// console.log(student);

//object with Array

// const item={
//     price: 100.99,
//     discunt:50,
//     colors:["red", "pink"]
// };
// console.log(item);

//Create a post
// const post = {
//     username: "@shradhakhapra",
//     content:"This is my #firstPost",
//   //  likes:150,
//     reports:5,
//     tags: ["@apnacollege", "@delta"]
// };
// console.log(post);

//Get values

// let student={
//     name:"shradha",
//     marks:"94.4"
// };  
// console.log(student);  

//Add/Update Value

//const student={
//     name:"shradha",
//     age:23,
//     marks:94.4,
//     city: "Delhi"
// };    
// console.log(student);


//conversion in get value
// const obj={
//     1:"a",
//     2:"b",
//     true:"c",
//     null:"d",
//     undefined:"e"
// };
// console.log(obj);
// console.log(obj[1]);
// console.log(obj[2]);
// console.log(obj[3]);
// console.log(obj[4]);

//Add/Update Value

// const student = {
//     name: "shradha",
//     age: 23,
//     marks: 94.4,
//     city: "Delhi"
// };
// console.log(student);
// console.log(student.gender = "female");
// console.log(student);
// console.log(student.marks = "A");
// console.log(student);


//Delete operation

// const student={
//     name:"shradha",
//     age:23,
//     marks:94.4,
//     city: "Delhi"
// };

//delete operation update
// {name: 'shradha', age: 23, marks: 94.4, city: 'Delhi'}age: 23name: "shradha"[[Prototype]]: Object
// delete student.marks;
// true
// delete student.city;
// true

//Nested object

// const classInfo={
//     sonu:{
//         grade: "A+",
//         city: "Deli",
//     },
//     shradha:{
//         grade:"A",
//         city:"Pune",
//     },
//     karan:{
//         grade:"O",
//         city:"Mumbai",
//     },
// };
// console.log(classInfo);

//Array of objects
// const classInfo=[
//         {
//             name:"aman",
//         grade: "A+",
//         city: "Deli",
//     },
//     {
//         name:"shradha",
//         grade:"A",
//         city:"Pune",
//     },
//     {
//         name:"sonu",
//         grade:"O",
//         city:"Mumbai",
//     },

// ]
// console.log(classInfo);

//Math object
//PI()
//E()
//Ceil()
//floor
//random()

//Random Integers from 1 to 10
// let step1=Math.random();
//  Math.floor(Math.random()*10)+1;
//   Math.floor(Math.random()*100)+1;
//    Math.floor(Math.random()*5)+20;

//Guessing Game
// const max = prompt("enter the max number");

// const random = Math.floor(Math.random() * max) + 1;

// let guess = prompt("guess the number");

// while (true) {
//     if (guess == "quit") {
//         console.log("user quit");
//         break;
//     }
//     if (guess == random) {
//         console.log("you are right! congrats!! random number was", random);
//         break;
//     } else if (guess < random) {
//         guess = prompt("hint: your guess was too small. please try again");
//     } else {
//         guess = prompt("hint: your guess was too large. please try again");

//     }
// }

//Practice no.
// Q1
// const num=Math.floor(Math.random()*6)+1;
// console.log(num); //Random output

// Q2
// const car={
//     name:"verna",
//     mode:"a20",
//     colors:"black",
// }
// console.log(car.name);//verna


// Q3

const person={
    name:"sonu",
    age:"20",
    city:"Bulandshahr"
};
person.city="New York";
person.country="United States";
console.log(person);//{ name: 'sonu', age: '20', city: 'New York', country: 'United States' }