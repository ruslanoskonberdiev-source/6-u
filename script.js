
let str = "Привет";
let num = 10;
let empty; 


console.log(empty);        
console.log(false);        
console.log(true);         
console.log("text" * 2);   

console.log(typeof num);   
console.log(typeof str);  

let input = prompt("Введите сумму покупки ($):");


let amount = Number(input);

if (isNaN(amount) || amount <= 0) {
    console.log("Ошибка: введите корректное число");
} else {
    let discount = 0;

    if (amount < 100) {
        discount = 0;
    } else if (amount >= 100 && amount < 500) {
        discount = 0.05;
    } else if (amount >= 500 && amount < 1000) {
        discount = 0.10;
    } else {
        discount = 0.15;
    }

    let finalPrice = amount - (amount * discount);

  
    finalPrice = finalPrice.toFixed(2);

    console.log("Сумма:", amount + "$");
    console.log("Скидка:", discount * 100 + "%");
    console.log("Итог:", finalPrice + "$");
}