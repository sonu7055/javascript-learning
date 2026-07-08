//  let color = "green";

// // // //Traffic Light System
// if(color==="red"){
//     console.log("Stop! Light color is red");
// }
// else if(color=== "yellow"){
//     console.log("Slow down. light color is yellow");
// }
// else if(color==="green"){
//     console.log("go. light color is green");
// }

// let age=23;
// if(age>=18){
//     console.log("you can vote");
// }else if (age>=18){
//     console.log("you cannot vote");
// }

// let marks = 25;
// if(marks >= 80){
//     console.log("A+");
// }else if(marks>=60){
//     console.log("A");
// }else if (marks >= 33){
//     console.log("B");
// }else if (marks < 33){
//     console.log("F");
// }

// let month="april";

// if(month==="january"){
//     console.log("winter is here");
// }else if(month==="april"){
//     console.log("summer is here");
// }

// let size ='M';
// if(size==='XL'){
//     console.log("Price is Rs. 250");
// }else if(size==='L'){
//     console.log("Price is Rs. 200");
// }else if(size==='M'){
//     console.log("Price is Rs. 100");
// }else {
//     console.log("Price is Rs. 50");
// }

//logical Operators

// //AND operator

// let marks = 75;

// if(marks>=33&&marks>=80){
//     console.log("pass");   
// }else{ 
//    console.log("A+");
// }
//OR operator
// let marks = 90;
// if(marks>=33 && marks>=80){
//     console.log("pass");
// }else{
//      console.log("A+");
// }

// //NOT opern
// let marks = 75;
// if(!(marks < 33)){
//     console.log("pass");
//     console.log("A+")
// }


// Practice Question

// let str = "apple";

// if(str[0] === "a" && str.length > 3) {
//     console.log("good string");
// }else{
//     console.log("not a good string");
//  }

// let num =12;
// if((num%3===0)&&((num+1==15)||(num-1==11))){
//     console.log("safe");
// }else{
//     console.log("unsafe");
// }

//truthly and falsy

// if(true){
//     console.log("it has true value");
// }else{
//     console.log("it has false value");
// }

// let string =" ";
// if(string){
//     console.log("string is not empty");
// }else{
//     console.log("num is equal to 0");
// }

//Switch Statement

// let color = "green";
// switch(color) {
//     case "red":
//         console.log("stop");
//         break;
//     case "yellow":
//         console.log("slow down");
//         break;
//     case "green":
//         console.log("Go");
//         break;     
//     default:
//         console.log("Broken Light");       
// }

// let day=3;

// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//         case 2:
//         console.log("Tuesday");
//         break;
//         case 3:
//         console.log("Wednesday");
//         break;
//         case 4:
//         console.log("Thursday");
//         break;
//         case 5:
//         console.log("Friday");
//         break;
//         case 6:
//         console.log("Saturday");
//         break;
//         case 7:
//         console.log("Sunday, fun day");
//         break;
//         default:
//             console.log("wrong day!");
        
// }

// console.log("this is a single log");
// console.error("this is an error msg");
// console.warning("this is a wrong msg");
// let firstName = prompt("enter first name:");
// let lastName = prompt("enter last name:");
// console.log("Welcome",firstName," ", lastName, "!");

// Practice Question JS Part2
//Q1
// let num=20;
// if(num%10==0){
//     console.log("good");
// }else{
//     console.log("bad");
// } //good

//Q2
// let firstName = prompt("enter first name");
// let age=prompt("enter your age");
// console.log("Wekcome",firstName," ",age, "!");

//Q3
// let quarter=1;
// switch(quarter){
// case 1:
//     console.log("Janury , February ,March");
//     break;
// case 2:    
//     console.log("April, May, June");
//     break;
// case 3:
//     console.log("July, Augest,September");
//     break;
// case 4:
//     console.log("Octuber, November, December");
//     break;
// default :
// console.log("Wrong Answer");   
// }

//Q4
// let str="Apples";
// if(str[0]&&str.length>5){
//     console.log("Good");
// }else{
//     console.log("String is not good");
// }  //Good

// Q5

// let a = 10;
// let b = 25;
// let c = 15;

// if (a > b) { 
//     if (a > c) {
//         console.log(a, "is largest");
//     } else {
//         console.log(c, "is largest");
//     }
// } else {
//     if (b > c) {
//         console.log(b, "is largest");
//     } else {
//         console.log(c, "is largest");
//     }
// } //25 is largest

//Q6
// let num1 = 32;
// let num2 = 47852;

// if (num1 % 10 === num2 % 10) {
//     console.log("Same last digit:", num1 % 10);
// } else {
//     console.log("Different last digits");
// } //2
