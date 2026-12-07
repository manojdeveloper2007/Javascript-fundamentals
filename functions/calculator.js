
// anonymous function
let add = function (num1, num2) {
    return num1 + num2;
}

// arrow functions
let sub = (num1, num2) => num1 - num2;

// immediate invoke function
(function () {
    console.log("Immediate function invoke");
})();

// normal function
function mul(num1, num2) {
    return num1 * num2;
}

function div(num1, num2) {
    if (num2 == 0) {
        return 0;
    }

    else {
        return num1 / num2;
    }
}


console.log(add(12, 4));
console.log(sub(10, 2));

console.log(mul(2, 9));
console.log(div(12, 6));