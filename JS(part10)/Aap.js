// let btn = document.querySelector("button");
// console.dir(btn);

// btn.onclick=function(){
//     console.log("button was clicked");
// };
//multiple button

// let btns = document.querySelectorAll("button");
// for(btn of btns){
//     btn.onclick = sayHello;
//     btn.onmouseenter=function(){
//         console.log("you entered a button");
//     };
//     console.dir(btn);
// }
// function sayHello(){
//     alert("Hello!");
// } 

//Events Listener

// let btns = document.querySelectorAll("button");
// for(btn of btns){
//     // btn.onclick=sayHello;
//     // btn.onclick=sayName;

//     // btn.addEventListener("click", sayHello);
//     // btn.addEventListener("click", sayName);
//     btn.addEventListener("dblclick", function(){
//         console.log("you double clicked me");
//     });
// }
// function sayHello(){
//     alert("Hello!");
// }

// function sayName(){
//     alert("Apna College");
// }

//Event listener for elements

// let p = document.querySelector("p");
// p.addEventListener("click", function(){
//     console.log("parah was clicked");
// });
// let box = document.querySelector(".box");
// box.addEventListener("mouseenter", function(){
//     console.log("mouse inside box");
// })

// //this in Event Listeners
// let btn = document.querySelector("button");
// let p=document.querySelector("p");
// let h1=document.querySelector("h1");
// let h3=document.querySelector("h3");

// function changeColor(){
//     console.log(this.innerText);
//     this.style.backgroundColor="blue";
// }
// // btn.addEventListener("click", function(){
// //     console.log(this.innerText);
// // this.style.backgroundColor="blue";
// // });

// p.addEventListener("click", changeColor);
// h1.addEventListener("click", changeColor);
// h3.addEventListener("click", changeColor);

//Keyboard Events
// let btn = document.querySelector("button");
// btn.addEventListener("click", function (event) {
//     console.log(event);
//     console.log("button clicked");
// });

// let inp=document.querySelector("input");
// inp.addEventListener("keydown", function(){
//     console.log("key=", event.key);
//     console.log("code =",event.code);
//     console.log("key was pressed"); 
// })

// inp.addEventListener("keydown", function(){
//     console.log("key was released");
// });

// let inp=document.querySelector("input");

// inp.addEventListener("keydown", function (event){
//     console.log("code=", event.code); //ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRight(R)
//     if(event.code=="keyU"){
//         console.log("charcter moves up");
//     } else if (event.code == "keyD"){
//         console.log("charcter moves down");
//     }else if(event.code == "keyL"){
//         console.log("character moves left");
//     }else if(event.code == "keyR"){
//         console.log("character moves right");
//     }
// });

//Form Events
// let form = document.querySelector("form");
// form.addEventListener("submit", function(){
//     event.preventDefault();//important
//     alert("form submitted");
// });

//Extracting Form Data
// let form = document.querySelector("form");

// form.addEventListener("submit", function(event){
//     event.preventDefault();
    
//     let user= document.querySelector("#user");
//     let pass = document.querySelector("#pass")
//     console.log(user.value);
//     console.log(pass.value);
//     alert(`Hi ${user.value}, your password is set to ${pass.value}`);
// });

//More Events
// let inp = document.querySelector("#text");
// let p = document.querySelector("p");

// inp.addEventListener("input", function(){
//     console.log(inp.value);
//     p.innerText = inp.value;
// });

//Event Bubbling
// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelector("li");

// div.addEventListener("click", function(){
//     console.log("div was clicked");
// });

// ul.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis){
//     li.addEventListener("click", function(event){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }






