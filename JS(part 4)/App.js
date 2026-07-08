// for(let i=1; i<=5; i++){
//     console.log(i);
// }

// for(let i=10; i>=1; i=i-3){
//     console.log(i);
// }

//Print all odd number

// for(let i=1; i<=20; i=i+2){
//     console.log(i);
// }

//backwards

// for(let i=15; i>=1; i=i-2){
//     console.log(i);
// }

// print all even numbers (2 to 10)

// for(let i=2; i<=20; i=i+2){
//     console.log(i);
// }

//backwords

// for(let i=20; i>=2; i=i-2){
//     console.log(i);
// }


//Print the multiplication table for 5

// for(let i=5; i<=50; i=i+5){
//     console.log(i);
// }

//Backwords

// for(let i=50; i>=5; i=i-5){
//     console.log(i);
// }

// print table 3

// for(let i=3; i<=30; i=i+3){
//     console.log(i);
// }

//Backwords

// for(let i=30; i>=3; i=i-3){
//     console.log(i);
// }


// table of n number in js
// let n = prompt("write your number");
// n=parseInt(n);

// for(let i=n; i<=n*10; i=i+n){
//     console.log(i);
// }

//Nested loop

// for(let i=1; i<=3; i++){
//     console.log(`outer loop $(i)`)
//     for(let j=1; j<=3; j++){
//     console.log(j);
//     }
// }


//while loop
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// Favrate Movie
// const favMovie = "avatar";
// let guess = prompt("guess my favorite movie");

// while((guess != favMovie) && (guess != "quit")){
//     guess = prompt("wrong guess. please try again");
// }
// if(guess == favMovie){
//     console.log("congrats!!");
// }else{
//     console.log("you quit");
// }

//break keyword

// let i=1;
// while(i<=5){
//     if(i==3){
//         break;
//     }
//     console.log(i);
//     i++;
// }
// console.log("we used break at 3"); 


//Loops with Arrays

// let fruits = ["mango", "apple", "banana", "litchi", "orange"];
// fruits.push("pineapple");
// for(let i=0; i<fruits.length;i= i++){
//     console.log(i,fruits[i]);
// }

//backwords

// let fruits = ["mango", "apple", "banana", "litchi", "orange"];
// fruits.push("pineapple");
// for(let i=fruits.length-1; i>=0; i--){
//     console.log(i,fruits[i]);
//}

//Nested Loops with Nested Arrays

// let heroes=[
//     ["ironman","spiderman","thor"],
//     ["superman","wonder woman","flash"]
// ];
// for(let i=0; i<heroes.length;i++){
//     console.log(i, heroes[i], heroes[i].length);
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(`j=${j}, ${heroes[i][j]}`);
//     }
// }

//for of loop

// let fruits = ["mango", "apple", "banana", "litchi", "orange"];

// for(fruit of fruits){
//     console.log(fruit);
// }

// for(char of "appnacollege"){
//     console.log(char);
// } 

//Nested for of loop

// let heroes=[
//     ["ironman","spiderman","thor"],
//     ["superman","wonder woman","flash"]
// ];

// for(list of heroes){
//     //console.log(list);
//     for(name of list){
//         console.log(name);
//     }
// }

//Todo App

// let todo =[];
// let req = prompt("please enter your request");
// while(true){
//     if(req=="quit"){
//         console.log("quitting app");
//         break;
//     }
//     if(req == "list"){
//         console.log("-----------");
//         for(let i=0; i<todo.length; i++){
//             console.log(i, todo[i]);
//         }
//         console.log("-----------");
//     }else if(req == "add"){
//         let task= prompt("please enter the task you want to add");
//         todo.push(task);
//         console.log("task added");
//     }else if(req == "delete"){
//         let idx = prompt("please enter the task index");
//         todo.splice(idx,1);
//         console.log("task delete");
//     }
//     req = prompt("please enter  your request");
// }

//Practice question
//Qs1.Write a JS program tode lete all occurrences of element ‘num’ in a given array. Example: if arr = [1, 2, 3, 4, 5, 6, 2, 3] & num=2
// let arr = [1, 2, 3, 4, 5, 6, 2, 3];
// let num = 2;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == num) {
//         arr.splice(i, 1);
//     }
// }
// console.log(arr);

//write a program to find the no of digits ina number 
//example if number = 287152, count =6
//  let number  = 287152;
//  let count =0;
//  let copy = number;
//  while(copy>0){
//     count++;
//     copy=Math.floor(copy/10);
//  }
//  console.log(count);

// Q3
// let number = 287152;
// let sum =0;
// let copy =  number;

// while(copy > 0){
//    digit = copy % 10;
//    sum+=digit;
//    copy = Math.floor(copy/10);
// }
// console.log(sum);//25


// Q4
// let n = 5;
// let factorial=1;
// for(let i=1; i<=n; i++){
//    factorial*=i;
// }
// console.log(`factorial of ${n} is ${factorial}`);//factorial of 5 is 120

// //  Q5
// let arr= [2, 5, 10, 4, 2, 7, 1, 9];
// let largest = 0;
// for(let i=0; i<=arr.length; i++){
//    if(largest<arr[i]){
//       largest=arr[i];
//    }
// }
// console.log(largest); //10
 