//Array Methods
//forEach
// let arr=[1, 2, 3, 4, 5];
// arr.forEach(function(el){
//     console.log(el);
// });//1 2 3 4 5

//const { use } = require("react");

// let arr=[1, 2, 3, 4, 5];
// let print = function(el){
//     console.log(el);
// };
// arr.forEach(print); //1 2 3 4 5

// forEach Arrow methods
// let arr=[1, 2, 3, 4, 5];
// arr.forEach((el) => {
//     console.log(el);
// }); //1 2 3 4 5

// let arr=[{
//     name: "aman",
//     marks: 95
// },

// {
//     name:"shradha",
//     marks: 94.4
// },

// {
//     name:"sonu",
//     marks: 95
// }];

// arr.forEach((student)=>{
//     console.log(student.marks);
// })

//Map
// let num = [1,2,3,4];
// let double = num.map((el) => {
//     return el * el;
// });
// console.log(double);//[ 1, 4, 9, 16 ]

// let students=[{
//     name: "aman",
//     marks: 95
// },

// {
//     name:"shradha",
//     marks: 94.4
// },

// {
//     name:"sonu",
//     marks: 95
// }];

// let gpa = students.map((el) => {
//     return el.marks /10;
// });
// console.log(gpa); //[ 9.5, 9.440000000000001, 9.5 ]

//Filter
// let nums=[1,2,3,4,5,6,7,8,9,10,12,11];

// let ans = nums.filter((el)=>{
// return el%2==0;//even -> true, //[ 2, 4, 6, 8, 10, 12 ]
//     return el%2!=0;//odd->false //[ 1, 3, 5, 7, 9, 11 ]
// });
// console.log(ans);

//Every 

//Reduce

// let nums = [1,2,3,4];
// let finalVal =  nums.reduce((res, el)=>res+el);
// console.log(finalVal);

// let nums = [1,2,3,4];
// let finalVal =  nums.reduce((res, el)=>{
//     console.log(res);
//     return res+el;
// });
// console.log(finalVal); //1 3 6 10

//finding Maximum number
// let arr=[1,4,2,5,6,7,11,9,2];
// let max = arr.reduce((max,el)=>{
//     if(max<el){
//         return el;
//     }else{
//         return max;
//     }
// });
// console.log(max);//11

//PQ check if all numbers in our array are multiple of 10 or not

// let nums=[10,20,30,40];
// let ans=nums.every((el)=>el%10==0);
// console.log(ans);//true

//Create a function to find the min number in an array

// let nums=[10,20,30,40,5,2];

// let min = nums.reduce((min,el)=>{
//     if(min<el){
//         return min;
//     }else{
//         return el;
//     }
// });
// console.log(min);//2

//Default parameter

// function sum(a=2, b){
//     return a+b;
// }
// sum(1, 3);//4
// sum(1); //a=1, b=undefined

//Spread
//Spread with array literals
// let arr=[1,2,3,4,5];
// let newArr=[...arr]; //[1, 2, 3, 4, 5]

//let chars=[..."hello"]; //['h', 'e', 'l', 'l', 'o']
// let odd = [1,3,5,7,9];
// let even=[2,4,6,8,10];
// let nums=[...odd, ...even];
// console.log(nums); //[1, 3, 5, 7, 9, 2, 4, 6, 8, 10]
//Spread object with Array literals

// const data ={
//     email: "ironman@gmail.com",
//     password: "abcd",
// };
// const dataCopy={...data, id: 123, country: "India" };
// console.log(dataCopy);

// let arr = [1, 2, 3, 4, 5]; //val
// let obj1 = {...arr }; //obj-> key:val
// let obj2 = {..."hello" };

//Rest

// function sum(...args){
//     //arguments
//     for(let i=0; i<args.length; i++){
//         console.log("you gave us:", args[i]);
//     }
// }

// function min(a,b,c,d){
//     console.log(arguments.length);
// }

// function sum(...args){
//     return args.reduce((sum, el) => sum + el);
// }
// console.log(sum(1,4,5)); //10

// function min(...args){
//     return args.reduce((min, el) =>{
//         if(min>el){
//             return el;
//         }else{
//             return min;
//         }
//     }); 
// }
// console.log(min(1,2,3,5));//1


//Destructuring
// let names = ["tony", "bruce", "peter", "steve", "abc", "xyz"];
// // let winner = names[0];
// // let runnerup = names[1];
// // let secondRunnerup = names[2];

// let [winner, runnerup, ...others]=names;

//Destructuring with objects

// const student={
//     name:"karan",
//     age: 14,
//     class: 9,
//     subjects: ["hindi", "english", "math", "science"],
//     username:"karan@123",
//     password: "abcd",
// };
// let { username, password} =student;
// console.log(user);

//PQ(part 8) 
//Qs1 Square and sum the array elements using the arrow function and then find the average of the array.
// let nums = [1,2,3,4,5];
// const square = nums.map((num) => num*num);
// console.log(square);

// let sum = square.reduce((acc, cur)=>acc+cur, 0);
// let avg = sum/nums.length;
// console.log(avg); //[ 1, 4, 9, 16, 25 ]
// //11

//Qs2.Create a new array using the map function whose each element is equal to the original element plus5.
// let numbers = [2,4,6,8,-2,-4];
// console.log(numbers.map((number) => number + 5));//[ 7, 9, 11, 13, 3, 1 ]

// //Qs3 Create a new array whose elements are in uppercase of words parent in the original array
// let strings = ["adam","bob","catlyn","donald","eve"];
// console.log(strings.map((string) => string.toUpperCase()));//[ 'ADAM', 'BOB', 'CATLYN', 'DONALD', 'EVE' ]

//Q4
// const doubleAndReturnArgs = (arr, ...args) => [
//   ...arr,
//   ...args.map(v => v * 2),
// ];

// console.log(doubleAndReturnArgs([1, 2, 3], 4, 4));
// console.log(doubleAndReturnArgs([2], 10, 4));

//Q5
// const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });

// console.log(mergeObjects({ a:1, b:2 }, { c:3, d:4 })); //{ a: 1, b: 2, c: 3, d: 4 }

 