// חלק א

// א1
// פונקציה רגילה
// function square(n) {
//     return n * n;
// }

// פונקציית חץ
const square = (n) => (n * n);
console.log(square(5));

// א2
function greet(name, greeting = "שלום"){
    return (`${greeting} ${name}`);
}

console.log(greet("שירה", "בוקר טוב"));

