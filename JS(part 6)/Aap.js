// function hello(){
//     console.log("Sonu Sagar");
// };
// hello();



// function printName(){
//     console.log("apna college");
//     console.log("Sonu Sagar");
// }
// printName();

// //function loop
// function print1to5(){
//     for(let i=1; i<=5; i++){
//         console.log(i);
//     }
// };
// print1to5();


// // function if else
// function isAdult(){
//     let age =18;
//     if(age>=18){
//         console.log("adult");
//     }else{
//         console.log("not adult");
//     }
// }
// isAdult();

// function printPoem(){
//     console.log("Twinkle Twinkle, little star");
//     console.log("how i wonder what you are");
// }
// printPoem();

//Pratice Question, Create a function to roll a dice & always display the value of the dice (1 to 5).
// function rollDice(){
//     let rand=Math.floor(Math.random()*6)+1;
//     console.log(rand);
// }

// rollDice();

//Function with Arguments
// function printName(name){
//     console.log(name);
// }

// printName("Sagar");

// //Function with Multiple Arguments
// function printInfo(name,age){
//     console.log(`${name}'s age is ${age},`);
// }
// printInfo("shradha",23);
// printInfo("Sonu", 19);

// function sum(a, b){
//     console.log(a+b);
// }

// sum(1, 2);
// sum(4,5);

// //Average of 3 number
// function calcAvg(a,b, c){
//     let avg=(a+b+c)/3;
//     console.log(avg);
// }
// calcAvg(2, 4, 6);

// //PQ Create a function that prints the multiplication table of a number
// function printrTable(n){
//     for(let i=n; i<=n*10; i+=n){
//         console.log(i);
//     }
// }
// printrTable(23);

// // Return keyworks
// function sum(a,b){
//     return a+b;
// }
// let s=sum(3,4);
// console.log(s); 

// function isAdult(age){
//     if(age>=18){
//         return "adult";
//     }else{
//         return"not adult";
//     }
// }

// console.log(isAdult());

//PQ create a function that returns the sum of numbers from 1 to n

// function getSum(n){
//     let sum = 0;
//     for(let i = 1; i <= n; i++){
//         sum += i;
//     }
//     return sum;
// }

// console.log(getSum(4));

//PQ Create a function that returns the concatenation of all strings in an array

// let str =["hi", "hello", "bye", "!"];

// function concat(str){
//     let result ="";
//     for(let i=0; i<str.length; i++){
//         result += str[i];
//     }
//     return result;
// }
// console.log(str);
// console.log(concat(str));


// //Scope
// let sum = 54; //Global Scope

// function calSum(a,  b){
//     let sum = a+b;  //function Scope
//     console.log(sum);
// }
// calSum(1, 2);
// console.log(sum);



//Block Scope//let or const ka used nhi kar shakte

// {
//      var a=25;//block scope
// }
// console.log(a);

// //not block scope
// {
//      let a=25;    
// }
// console.log(a);//error

// //not block scope
// {
//      const a=25;    
// }
//console.log(a);//error
// for(let i=1; i<=5; i++){
//     console.log(i); //block scope
// }
// console.log(i)

// let age =25;
// if(age>=18){
//     let str="adult";
//     console.log(str); //adult
// }
// console.log(str); //error block scope ki wajhe se

//Lexical Scope

// function outerFun(){
//     let x=5;
//     let y=6;
//     function innerFun(){//function scope
//         let a=10;
//         console.log(x);
//         console.log(y);
//     }
//     console.log(a);
//     innerFun();
//  }

//  //Pratice question
//  let greet = "hello"; //global scope
//  function changeGreet(){
//     let greet = "namaste"; //function scope
//     console.log(greet);
//     function innerGreet(){
//         console.log(greet); //lexical scope
//     }
//     innerGreet();
//  }
//  console.log(greet);
//  changeGreet();

//Function Expression

// let name = "shradha";

// let sum = function(a, b){
//     return a+b;
// }
// console.log(sum(2, 3));

// let hello = function(){
//     console.log("hello");
// }

//Higher order functions

// function multipleGreet(func, count){//higher order functions
//     for(let i=1; i<=count; i++){
//         func();
//     }
// }

// let greet=function(){
//     console.log("hello");
// }
// multipleGreet(function() {console.log("namaste")}, 2);

//Returns a function
// function oddOrEvenFactory(request){
//     if(request=="odd"){
//         return function(n){
//             console.log(!(n%2==0));
//         }
//     }else if(request =="even"){
//         return function(n){
//             console.log(n%2==0);
//         }
//     }else{
//         console.log("wrong request");
//     }
// }
// let request = "odd";

// //methods
// const calculator={
//     add:function(a,b){
//         return a+b;
//     },
//     sub:function(a,b){
//         return a-b;
//     },
//     mul:function(a,b){
//         return a*b;
//     },
// };
// mul(2,4);  

//Practice Question
//Qs1
// let arr = [8, 9, 10, 1, 2, 3, 4, 5, 6, 7];
// let num = 5;
// //element larger than a number num

// function getElements(arr, num){
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>num){
//             console.log(arr[i]);
//         }
//     }
// }
// getElements(arr, num);

//Qs2
//  let str = "abcdabcdefgggh";

// // function to get String with all unique elements
// function getUnique(str) {
//     let ans = "";
//     for (let i = 0; i < str.length; i++) {
//         let currChar = str[i];
//         if (ans.indexOf(currChar) === -1) {
//             ans += currChar;
//         }
//     }
//     return ans;
// }

// console.log(getUnique(str));

//PQ3
// let  country = ["Australia", "Germany", "United States of America"];
// function longestName(country){
//     let ansIdx = 0;
//     for(let i=0; i<country.length; i++){
//         let ansLen = country[ansIdx].length;
//         let currLen = country[i].length;
//         if(currLen>ansLen){
//             ansIdx=i;
//         }
//     }
//     return country[ansIdx];
// }
// console.log(longestName(country));

//Qs4
// let str = "apnacollege";
// function countVowels(str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (
//             str.charAt(i) == "a" ||
//             str.charAt(i) == "e" ||
//             str.charAt(i) == "i" ||
//             str.charAt(i) == "o" ||
//             str.charAt(i) == "u"
//         ) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowels(str));

//Qs5
let start = 100;
let end = 200;

function generateRandom(start, end) {
    return Math.floor(Math.random() * (end - start + 1)) + start;
}

console.log(generateRandom(start, end));
