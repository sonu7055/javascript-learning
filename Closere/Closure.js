// // let name = "Manish";
// function outerFunction(){
//     let name = "Sonu"; //let-> block scoped
//     function innerFunction(){
//        let name = "Love";
//         console.log(name);   
//      }
//     innerFunction();
// }
// outerFunction();

function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

let fn = outer(); // outer function execute ho gaya
fn(); // 1
fn(); // 2
fn(); // 3
