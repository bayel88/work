const contactBtn = document.getElementById("contactBtn");
contactBtn.addEventListener("click", () => {
  alert("Спасибо за обращение!");
});

let name = "Байэл";
let age = 20;
let isStudent = true;

console.log("Имя:", name);
console.log("Возраст:", age);
console.log("Студент:", isStudent);

if (age < 18) {
  console.log("Доступ ограничен");
} else {
  console.log("Добро пожаловать!");
}

let languages = ["JavaScript", "Python", "C++"];
for (let lang of languages) {
  console.log(lang);
}

function sum(a, b) {
  return a + b;
}

console.log("Сумма 5 + 3 =", sum(5, 3));
