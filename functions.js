// 1חלק א

function square(n) {
    return (n*n)
}
console.log(square(5));
// א2
function greet(name, greeting=`שלום`)
{
  return  (`${name} ${greeting}`)
}
console.log(greet("ruty","heppy"));
// א3
const calculate = (a, b, operation) => operation(a, b);
console.log(calculate(6, 3, (x, y) => x * y));  //18
console.log(calculate(6, 3, (x, y) => x + y));  //9
console.log(calculate(6, 3, (x, y) => x - y));  //3