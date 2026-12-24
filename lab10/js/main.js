// Лабораторна робота №10 — Варіант 2
// Студент: Плиско Богдан Юрійович (група ІП42)
console.log("Скрипт лабораторної роботи №10 запущено (Варіант 2).");

// === Завдання 1: Матриця з цифр 1 та 0 розміром n * n ===
console.log("=== Завдання 1: Шахова матриця n * n ===");
const sizeInput = prompt("Завдання 1. Введіть розмір матриці n (наприклад, 5):");
const size = sizeInput === null ? NaN : Number(sizeInput.trim());

if (Number.isInteger(size) && size > 0) {
  for (let row = 0; row < size; row++) {
    const cells = [];
    for (let col = 0; col < size; col++) {
      cells.push((row + col) % 2 === 0 ? "1" : "0");
    }
    console.log(cells.join(" "));
  }
} else {
  console.log("Некоректний розмір матриці.");
}

// === Завдання 2: Геометричний ряд S = a + a*r + a*r^2 + ... + a*r^(n-1) ===
console.log("=== Завдання 2: Геометричний ряд ===");
const firstInput = prompt("Завдання 2. Введіть перший член ряду a:");
const ratioInput = prompt("Завдання 2. Введіть знаменник r:");
const countInput = prompt("Завдання 2. Введіть кількість членів n:");

const a = firstInput === null ? NaN : Number(firstInput.trim());
const r = ratioInput === null ? NaN : Number(ratioInput.trim());
const count = countInput === null ? NaN : Number(countInput.trim());

if (Number.isFinite(a) && Number.isFinite(r) && Number.isInteger(count) && count > 0) {
  let seriesSum = 0;
  let member = a;
  let expression = "";

  for (let idx = 0; idx < count; idx++) {
    expression += idx === 0 ? `${Number(member.toFixed(4))}` : ` + ${Number(member.toFixed(4))}`;
    seriesSum += member;
    member *= r;
  }

  console.log("Побудований ряд:", expression);
  console.log("Сума ряду S =", Number(seriesSum.toFixed(4)));
} else {
  console.log("Некоректні вхідні дані для геометричного ряду.");
}

// === Завдання 3: Калькулятор у нескінченному циклі while(true) зі switch ===
console.log("=== Завдання 3: Калькулятор ===");

while (true) {
  const opInput = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");

  if (opInput === null) {
    alert("Введення скасовано. Завершення роботи.");
    break;
  }

  const operation = opInput.trim().toLowerCase();
  if (operation === "end") {
    alert("Вихід із калькулятора.");
    break;
  }

  if (operation !== "+" && operation !== "-" && operation !== "*" && operation !== "/" && operation !== "%") {
    alert("Непідтримувана операція. Оберіть +, -, *, /, % або 'end'.");
    continue;
  }

  const leftInput = prompt("Введіть перше число:");
  const rightInput = prompt("Введіть друге число:");

  if (leftInput === null || rightInput === null) {
    alert("Обчислення скасовано.");
    break;
  }

  const num1 = Number(leftInput.trim());
  const num2 = Number(rightInput.trim());

  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    alert("Помилка: введіть коректні числові значення.");
    continue;
  }

  let output;
  switch (operation) {
    case "+":
      output = num1 + num2;
      break;
    case "-":
      output = num1 - num2;
      break;
    case "*":
      output = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        alert("Помилка: на нуль ділити не можна.");
        continue;
      }
      output = num1 / num2;
      break;
    case "%":
      if (num2 === 0) {
        alert("Помилка: неможливо знайти остачу при діленні на нуль.");
        continue;
      }
      output = num1 % num2;
      break;
  }

  const report = `${num1} ${operation} ${num2} = ${output}`;
  alert(report);
  console.log(report);
}
