//call stack in JS
// function hello(){
//     console.log("inside hello fnx");
//     console.log("hello");
// }
// function demo(){
//     hello();
// }
// console.log("calling demo fnx");
// demo();
// console.log("done, bye!");
 
//Visualizing the call stack 

// function one(){ //1
//     return 1;
// }
// function two(){ //2
//     return one() + one();
// }
// function three(){ //3
//     let ans = two() + one();
//     console.log(ans);
// }
 
//Breakpoints
// function one(){ //1
//     return 1;
// }
// function two(){ //2
//     return one() + one();
// }
// function three(){ //3
//     let ans = two() + one();
//     console.log(ans);
// }
// three();
 
//Theard in js 

// let a=25;
// console.log(a);
// let b=10;
// console.log(b);
// console.log(a+b);

// setInterval(()=>{
//     console.log("apna college");
// }, 2000);

// console.log("hello...");

//Call back Hell

// h1 = document.querySelector("h1");
// function changeColor(color, delay, nextColorChange){
//     setTimeout(()=> {
//         h1.style.color = color;
//         if(nextColorChange) nextColorChange();
//     }, delay);
// }

// changeColor("red", 1000, ()=>{
//     changeColor("orange", 1000, ()=> {
//         changeColor("green", 1000, ()=>{
//             changeColor("blue", 1000, ()=>{
//                 changeColor("yellow", 1000);
//             });
//         });
//     });
// }); //callback nesting -> callback hell

// Setting for up promise

// function savetoDb(data, success, failure){
//     let internetSpeed=Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         success();
//         console.log("your data was saved:", data);
//     }else{
//          failure();
//     }
// }
// savetoDb("apna college",
//     ()=>{
//     console.log("success: your data was saved:");
//     savetoDb(
//         "hello world", 
//         ()=>{
//         console.log("success2: data2 saved");
//     },
//     () =>{
//         console.log("failure2: weak connection");
//     });
// },
// ()=>{
//     console.log("failure: weak connection. data not saved");
// });
 
//Refactoring with promise //success, failure

// function savetoDb(data){
//     return new Promise((success, failure)=>{
//      let internetSpeed=Math.floor(Math.random()*10)+1;
//      if(internetSpeed>4){
//       success("success: data was saved");
//      }else{
//         failure("failure: weak connection");
//      }
//     });
// }
// savetoDb("apna college");

//resolve and reject

// function savetoDb(data){
//     return new Promise((resolve, reject)=>{
//      let internetSpeed=Math.floor(Math.random()*10)+1;
//      if(internetSpeed>4){
//         resolve("success: data was saved");
//      }else{
//         reject("failure: weak connection");
//      }
//     });
// }

//Promise chaining (Improved version)
//then and catch

// function savetoDb(data){
//     return new Promise((resolve, reject)=>{
//      let internetSpeed=Math.floor(Math.random()*10)+1;
//      if(internetSpeed>4){
//         resolve("success: data was saved");
//      }else{
//         reject("failure: weak connection");
//      }
//     });
// }

// savetoDb("apna college")
// .then(()=>{
//     console.log("data1 saved.");
//     return savetoDb("helloworld");
//     })
//     .then(()=>{
//         console.log("data2 saved");
//     })
// .catch(()=>{
//     console.log("promise was rejected");
// });

//Promise Result and Error

// function savetoDb(data){
//     return new Promise((resolve, reject)=>{
//      let internetSpeed=Math.floor(Math.random()*10)+1;
//      if(internetSpeed>4){
//         resolve("success: data was saved");
//      }else{
//         reject("failure: weak connection");
//      }
//     });
// }

// savetoDb("apna college")
//   .then((result)=>{
//     console.log("data1 saved");
//     console.log("result of promise",result);
//     return savetoDb("helloworld");
//   })
//     .then((result)=>{
//     console.log("data2 saved");
//     console.log(result);
//     return savetoDb("shradha");
//   })

//     .then((result)=>{
//     console.log("data3 saved");
//     console.log("result of promise", result);
//     return savetoDb("sonu");
//   })

//   .catch((error)=>{
//     console.log("promise was rejected");
//     console.log("error of promise",error);
//   });

//Refactoring old code//callback hell
// h1 = document.querySelector("h1");

// function changeColor(color, delay){
//     return new Promise((resolve, reject) =>{
//         setTimeout(()=> {
//         h1.style.color = color;
//         resolve("color changed!");
//     }, delay);
//    });
// }

// changeColor("red", 1000)
//   .then(() =>{
//     console.log("red color was completed");
//     return changeColor("red", 1000);
//   }) 
//   .then(() =>{
//     console.log("orange color was completed");
//     return changeColor("orange", 1000);
//   }) 
// .then(() =>{
//     console.log("green color was completed");
//     return changeColor("green", 1000);
//   }) 
// .then(() =>{
//     console.log("blue color was completed");
//   }) 


