// חלק ג - מצאי את השגיאות
function add(a,b) {
    // הייתה חסרה המילה רטורנ שמחזירה את התוצאה שהתקבלה מהפונקציה
  return a + b;
}
console.log("סכום:", add(2, 3));

function greeting(name) {
    //שם המשתנה לא היה תקין
    return "שלום " + name;
}
console.log(greeting("דנה"));

const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
//לא נשלחו לפונקציה כל הפרמטרים שצריכים להישלח
addPoints(player, 1);
console.log(player.points);

const double = x => x * 2;
//לא נשלח לפונקציה דבל הפרמטר שעליו אמורה להתבצע הפונקציה 
// ולכן הודפסה הפונקציה עצמה במקום להפעיל אותה עם ערך
console.log(double(4));

//המשתנה הוגדר כמחרוזת ולא הומר למספר
const quantity = "3";
console.log(Number(quantity) + 10);