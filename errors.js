// חלק ג - מצאי את השגיאות
function add(a,b) {
    // הייתה חסרה המילה רטורן שמחזירה את התוצאה שהתקבלה מהפונקציה
  return a + b;
}
console.log("סכום:", add(2, 3));

function greeting(name) {
    //השם המשתנה היה לא  תקין
    return "שלום " + name;
}
console.log(greeting("דנה"));

const player = { name: "דנה", points: 10 };
function addPoints(p, amount) {
  p.points = p.points + amount;
}
//לא נשלחו לפונקציה כל הפרמטרים שהיו צריכים להישלח
addPoints(player, 1);
console.log(player.points);

const double = x => x * 2;
//לא נשלח לפונקציה הפרמטר שעליו אמורה להתבצע הפונקציה 
// ולכן הודפסה הפונקציה עצמה במקום להפעיל אותה עם ערך
console.log(double(4));

//המשתנה מוגדר כמחרוזת ולא הימרו אותו למספר
const quantity = "3";
console.log(Number(quantity) + 10);