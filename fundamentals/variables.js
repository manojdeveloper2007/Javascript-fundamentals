// let , const , var ==> both are used to declare a variables

// javascript is dynamically types language,it is check the type on runtime


const rollno = 810024148015;
let stuName = "Manoj";
var age = 18;

let phoneNumber = null;
let bloodGroup;

console.log(`Type : ${typeof (rollno)} : ${rollno}`)
console.log(`Type : ${stuName} : ${stuName} `)
console.log(typeof (phoneNumber))

console.log(typeof (bloodGroup))


// data types

/*
    Number , String , Boolean , undefined =>primitive types
*/

let isAlive = true;

/*
    Arrays , Objects , Function => Non primitive
*/

let marks = [98, 56, 89, 100, 78];
console.log(typeof (marks))


const products = {
    id: 100,
    productName: "Laptop",
    price: 98000
}

console.log(typeof (products))