// let msg = "    hello    ";
// let password = prompt("set your password");
// console.log(password.trim());

// let password = prompt("set your password");
// let newPass=password.trim();
// console.log(newPass); 

//Upper and lower case 


// let name = "Apna College";
// let msg ="error";
// console.log(msg.toUpperCase());
// console.log(name.toLowerCase()); 

 
//let msg="ILoveCoding";

// let msg=" hello   ";
// let newMsg = msg.trim();
// console.log(newMsg); 
//let msg = "    hello  ";
// let newMsg= msg.trim();
// console.log("after trim : ", newMsg );
// newMsg=newMsg.trim.toUpperCase();
// console.log("after uppercase :", newMsg);


// let newMsg=msg.trim().toUpperCase();
// console.log(newMsg);

// String slice

// let str = "iloveCoding";
// console.log(str.slice(1,4));//lov
// console.log(str.slice(5));//Coding
// console.log(str.slice(length-1));//g

//Replace method

// msg = "iloveCoding";

//Repeat method

// let str = "iloveCoding";
// console.log(str.repeat(2)); //iloveCodingiloveCoding

//Practice Question

// let msg = "  hello  ";
// console.log(msg.trim().toUpperCase()) ;

// let name="ApnaCollege";
// console.log(name.slice(4,9));
// console.log(name.indexOf("na"));
// console.log(name.replace("Apna" , "Our"));


//Array in Js

// let students=["aman", "shradha","sagar"];
// console.log(students);

// //Create array
 
//  info=["shradha",23,89.9];
// console.log(info);
// coletnsole.log(info.length);

// let cars=["audi","bmw","xuv","maruti"];
// console.log(cars);

// //Array are Mutable
// let fruits = ["mango", "apple", "litchi"];
// console.log(fruits[0]="banana");
// console.log(fruits);


// //Array methods

// let cars=["audi","bmw","xuv","maruti"];
// console.log(cars);

// output
// cars.indexOf("bmw")
// 1
// cars.indexOf("xuv")
// 2
// cars.indexOf("XUV")
// -1

//Practice Qs
//  let months=['january','july','march','augest'];
//  console.log(months);
//  console.log(months.shift());
//  console.log(months);
//   console.log(months.shift());
//   console.log(months);
//  console.log(months.unshift("june"));
//  console.log(months);
//  console.log(months.unshift("july"));
//  console.log(months); 

// //concat 
// let primary = ["red", "yellow", "blue"];
// let secondary = ["orange", "green", "violet"];
//  console.log(primary.concat(secondary));

// //reverse
// console.log(primary.reverse());

// //slice
// let colors=['red', 'yellow', 'blue', 'orange', 'pink', 'white'];
// console.log(colors.slice(2));
// console.log(colors.slice(2,4));
// console.log(colors.slice(-2));

//splice
// let colors=['red', 'yellow', 'blue', 'orange', 'pink', 'white'];
// console.log(colors.splice(4));
// console.log(colors);
// console.log(colors.splice(0,1));
// console.log(colors);
// console.log(colors.splice(0,1, "black", "grey"));
// console.log(colors);

//sort method

// let days = ["monday", "sunday", "wednesday", "tuesday"];
// console.log(days.sort());

// let squares =[25,16,4,49,36,9];
// console.log(squares.sort());

// // Practice Question
// //Qs1

// let months=["january", "july", "march", "augest"];
// console.log(months.splice(0,2, "july", "june"));
// console.log(months);
//Qs2
// let lang=["c","c++","html","javascript","python","java","c#"];
// console.log(lang.push("sql"));
// console.log(lang.reverse());
// console.log(lang);

////Array References

let s="name"== "name";
console.log(s);

console.log([1]==[1]);

// let arr=['a','b','c'];
// let arrCopy=arr;
// console.log(arr=arrCopy);
// arr.push('d');
// console.log(arr);
// console.log(arrCopy);
// arrCopy.pop();
// console.log(arrCopy);

//Constant Array

// const g=10;
// console.log(g);

// const arr=[1,2,3,];
// console.log(arr.push(4));
// console.log(arr);

//Nested Array


// let nums=[[1,2],[3,4],[4,5]];
// console.log(nums);

//tic tac teo

// let game=[['X', null, 'O'],[null, 'X', null],['O', null, 'X']];
// console.log(game);

//PQ(part3)
//Q1
// let arr=[7,9,0,-2];
// let n=3;
// let ans = arr.slice(0, n);
// console.log(ans);//[ 7, 9, 0 ]

//Q2
// let arr=[7,9,0,-2];
// let n=3;
// let ans = arr.slice(arr.length-n);
// console.log(ans);//[ 9, 0, -2 ]

//Q3
// let str = prompt("please enter a string");
// if(str.length==0){
//     console.log("string is empty");
// }else{
//     console.log("string is not empty");
// }

// Q4
// let str = "ApNaCoLlEgE";
// let idx=3;
// if(str[idx]==str[idx].toLocaleLowerCase()){
//     console.log("character is lowercase");
// }else{
//     console.log("charactwer is not lowercase");
// }
// character is lowercase

// //Q5
// let str = prompt("please enter a string");
// console.log(`original string =${str}`);
// console.log(`string without spaces = ${str.trim()}`);

// Q6
// let arr=["hello", 'a', 23, 64, 99, -6];
// let item = 64;
// if(arr.indexOf(item)!=-1){
//     console.log("element exists in array");
// }else{
//     console.log("element doesn't exist in array")
// }//element exists in array 