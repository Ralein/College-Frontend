if(true){
    var a = 10;
    let b = 10;
}
console.log(a);
console.log(b); //error

//var is function-scoped, hoisted, and can be redeclared within the same scope.
//let is block-scoped, avoids hoisting issues (Temporal Dead Zone), and cannot be redeclared.

//Hoisted means that something (like a variable or a function) is moved to the top of its scope before the code runs.
