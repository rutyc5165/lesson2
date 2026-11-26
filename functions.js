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

// א3
const calculate = (a, b, operation) => operation(a, b);
console.log(calculate(6, 3, (x, y) => x + y));   // 9
console.log(calculate(6, 3, (x, y) => x - y));   // 3
console.log(calculate(6, 3, (x, y) => x * y));   // 18