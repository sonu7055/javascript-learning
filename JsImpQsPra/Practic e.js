//Global Scope
// let name = "Sonu"; // Global variable

// function showName() {
//   console.log(name);
// }

// showName();       // Sonu
// // console.log(name); // Sonu

// Local Scope
// function test() {
//   let x = 10; // Local variable
//   console.log(x);
// }

// test();       // 10
// console.log(x); //  Error (x not defined)

// Function Scope
function demo() {
  var a = 5;
  let b = 6;
  const c = 7;

  console.log(a, b, c);
}

demo();       // 5 6 7
// console.log(a); //  Error


