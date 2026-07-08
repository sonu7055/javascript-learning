// this keyword

// const student = {
//     name: "shradha",
//     age: 23,
//     eng: 95,
//     math: 93,
//     phy: 97,
//     getAvg(){
//         console.log(this);
//         let avg=(this.eng+this.math+this.phy)/3;
//         console.log(`${this.name} got avg marks=${avg}`); 
//     }
// }  
// console.log(student.getAvg());
 
// //try & catch
//  console.log("hello");
//  console.log("hello");
//  try{
//      console.log(a);
//  } catch{
//     console.log("caught an error.. a is not define");
//  }
//  console.log("hello2");
//  console.log("hello2");
//  console.log("hello2");

 //Miscellaneous Topics
 //Arrow function
//const func=(arg1, arg2..)=> {function defination}

//   const sum = (a, b) =>{
//     console.log(a+b);
//   };
//   sum(2,3);

//   const cube = (n) =>{
//     return n*n*n;
//   };
//   console.log(cube(2));
 
//   const pow = (a, b) =>{
//     return a**b;
//   };
//   console.log(pow(2,2));

//Arrow Functions //Implicit return
  
// const mul=(a, b)=>(a*b);
// console.log(mul(2,2)); //4
 
// const sum =(a,b)=>(a+b);

// const pow=(a,b)=>(a**b); 

//Set Timeout

// console.log("Hi there!");
 
// setTimeout(() =>{
//     console.log("Apna College");
// }, 4000);
// console.log("Welcome to");

//Set Interval

// console.log("Hi there!");

//  let id = setInterval(()=>{
//     console.log("Apna College");
// }, 2000);

// console.log(id);

// let id2 = setInterval(()=>{
//     console.log("Hello World");
// }, 3000);

// console.log(id2);

//this with Arrow Functions

// const student = {
//     name:"aman",
//     marks: 95,
//     prop: this, //global scope
//     getName: function(){
//        console.log(this);
//        return this.name; 
//     },
//     getMarks:()=>{
//         console.log(this); //parent's scope
//         return this.marks;
//     },
//     getInfo1: function(){
//         setTimeout(()=>{
//             console.log("Apna College")
//         }, 2000);
//     },
//     getInfo2: function(){
//         setTimeout(function(){
//             console.log("Apna College")
//         }, 2000);
//     }
// };

//chatgpt example important this keyword with arrow function
// const obj = {
//     name: "Sonu",
//     greet() {
//         console.log(this.name);
//     }
// };
// obj.greet();

// //PQ  Write an arrow function that returns the square of a number 'n'.
// const  square=(n)=>n*n;
// console.log(square(4));

//Write a function that prints "Hello World" 5 times at intervals of 2s each

// let id=setInterval(()=>{
//     console.log("Hello World");
// },2000);
// setTimeout(()=>{
//     clearInterval(id);
//     console.log("clear interval ran");
// }, 10000);

//Practice Question (part 7)
//PQ1
// const arrayAverage=(arr)=>{
//     let total = 0;
//     for(let number of arr){
//         total += number;
//     }
//     return total / arr.length;
// };

// let arr=[1, 2, 3, 4, 5, 6];
// console.log(arrayAverage(arr));//3.5

//PQ2
// let num = 4;
// const isEven=(num) => num%2==0;
// console.log(isEven(num)); //true


//PQ3
const object={
    message:'Hello,World!',
    logMessage(){
        console.log(this.message);
    }
};
setTimeout(object.logMessage,1000); //undefined
