// let smallImage=document.getElementsByClassName("oldImg");

// for(let i=0; i<smallImage.length; i++){
//     smallImage[i].src="assets/spiderman_img.png";
//     console.log(`value of image no. ${i} is changed.`);
// }

//Query selector
// console.dir(document.querySelectorAll("h1"));

// console.dir(document.querySelector("#description"));

// console.dir(document.querySelector(".oldImg"));

// console.dir(document.querySelector("div a"));

// console.dir(document.querySelectorAll("div a"));

//Using Properties & Methods
//innerText
//innerHTML
//textContent

// let para = document.querySelector('p');
// console.dir(para);

//Manipulating Attributes

// let img = document.querySelector('img');
// console.log(img);

//Manipulating style

// let links = document.querySelectorAll(".box a");

// for(let i=0; i<links.length; i++){
//     links[i].style.color="green";
// }

//Manipulating Style
//using classList
 
//Navigation
// let h4=document.querySelector('h4');
// console.log(h4.parentElement);
// console.log(h4.children);//HTMLCollection []

// let box=document.querySelector('.box');
// console.log(box.children);//HTMLCollection(2) [h4, ul]
// console.log(box.childElementCount);//2

// let ul=document.querySelector('ul');
// console.log(ul.parentElement);

// //Adding Elements
// document.createElement('p');
// let newP=document.createElement('p');
// console.dir(newP);//p

// newP.innerText="hi, I am a new p";
// let body = document.querySelector('body');
// console.log(body.appendChild(newP));

//Practice Question

// let para1 = document.createElement("p");
// para1.innerText="Hey I'm red!";
// document.querySelector('body').append(para1);
// para1.classList.add("red");

// let h3 =document.createElement("h3");
// h3.innerText = "I'm a blue h3!";
// document.querySelector("body").append(h3);
// h3.classList.add("blue");

// let div = document.createElement("div");
// let h1 = document.createElement("h1");
// let para2 = document.createElement("p");

// h1.innerText = "I'm in a div";
// para2.innerText = "ME TOO!";

// div.append(h1);
// div.append(para2);
// div.classList.add("box");
// document.querySelector('body').append(div);


//Practice Question JS(Part 9)
// Q1
let button = document.createElement("button");
let input = document.createElement("input");
button.innerText = "Click me";

document.querySelector("body").append(input);
document.querySelector("body").append(button);

// Q2
button.setAttribute("id", "btn");
input.setAttribute("placeholder", "username");
// Q3
let btn = document.querySelector("#btn");
btn.classList.add("btnStyle");

// Q4
let h1 = document.createElement("h1");
h1.innerHTML = "<u>DOM Practice</u>";
document.querySelector("body").append(h1);

// Q5
let p = document.createElement("p");
p.innerHTML = "Apna College <b>Delta</b> Practice";
document.querySelector("body").append(p);