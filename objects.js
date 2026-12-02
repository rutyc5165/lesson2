// חלק ב
// ב1 אובייקט
let book = {
    title: "אתה שם",
    author: "ליבי קליין",
    pages: 597,
    price: 99,
    instock: true
};
console.log(`שם הספר: ${book.title}, מספר העמודים: ${book.pages}`);

// ב2 פונקציה שמחזירה HTML
function bookCard(b) {
    let html = `
    <div class = "boxBook">
        <h4>📘 ${b.title}</h4>
        <p>${b.author}</p>
        <p>${b.pages} עמודים</p>
        <p>💰 ${b.price} ש"ח</p>
    </div>
    `;
    return html;
}
document.body.innerHTML = bookCard(book);

// ב3 פונקציה שמחזירה אובייקט
function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}

let book2 = createBook("כי אתה עמדי", "ליבי קליין", 790, 89);
//document.body.innerHTML += bookCard(book2);
document.body.innerHTML = `<div class="books">${bookCard(book)} ${bookCard(book2)}</div>`;


// ב4 אובייקט עובר להפניה
function discount(b, percent) {
    b.price -= percent*b.price/100;
}

function showBook() {
    document.body.innerHTML = `
    <button onclick="giveDiscount()">להנחה</button>
    <div class="books">${bookCard(book)} ${bookCard(book2)}</div>
    `;
}

function giveDiscount() {
    discount(book, 10);
    showBook();
}

showBook();

function addOne(n) {
    n += 1;
}

let x = 5;
addOne(x);
console.log(x);