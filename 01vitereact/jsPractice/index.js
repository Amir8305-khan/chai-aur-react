// async function sayMyname() {
//     setTimeout(()=>{
//         console.log("i am amir khan");

//     },4000)
    
// }
// sayMyname();

// async function getUsers() {
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");

//         const users = await response.json();
//         console.log(users);
//     } catch (error) {
//         console.log(error);
//     }
// }

// getUsers();

// async function getData(){
//  const response = await fetch("https://jsonplaceholder.typicode.com/users");
//  const data=response.json();
//  console.log(data);

// }
// getData();
 function outerFunction(){
    let name="hello ji";
    function innerFunction(){
        console.log(name);

    }
    return innerFunction;
 }
 let inner=outerFunction();
 inner();
