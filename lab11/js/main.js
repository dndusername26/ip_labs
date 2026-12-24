// Лабораторна робота №11 — Варіант 2
// Студент: Плиско Богдан Юрійович (група ІП42)

// Завдання 1: Іменована функція findMax(a, b)
function findMax(a, b) {
  return a > b ? a : b;
}

// Завдання 2: Функціональний вираз subtract(a, b)
const subtract = function (a, b) {
  return a - b;
};

// Завдання 3: Стрілкова функція sqrt(n)
const sqrt = (n) => (n >= 0 ? Math.sqrt(n) : NaN);

// Завдання 4: Рекурсивна функція geometricProgression(n, a, r)
// Обчислює суму перших n членів геометричної прогресії: S_n = a * (1 - r^n) / (1 - r)
function geometricProgression(n, a, r) {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return a;
  }
  return a + r * geometricProgression(n - 1, a, r);
}

// Завдання 5: Функція-замикання createDivider(divisor)
function createDivider(divisor) {
  return function (value) {
    if (divisor === 0) {
      return NaN;
    }
    return value / divisor;
  };
}

// Завдання 6*: Функція зворотного виклику для множини Set
function processSet(set, callback) {
  set.forEach((element) => {
    callback(element);
  });
}

// Перевірка роботи всіх функцій у консолі
console.log("=== Тестування функцій (Варіант 2) ===");
console.log("Завдання 1 — findMax(24, 17):", findMax(24, 17));
console.log("Завдання 2 — subtract(90, 34):", subtract(90, 34));
console.log("Завдання 3 — sqrt(196):", sqrt(196));
console.log("Завдання 4 — geometricProgression(5, 3, 2):", geometricProgression(5, 3, 2)); // 3+6+12+24+48 = 93

const divideBy5 = createDivider(5);
console.log("Завдання 5 — createDivider(5)(125):", divideBy5(125));

const sampleSet = new Set([3, 6, 9, 12]);
console.log("Завдання 6* — processSet(Set{3, 6, 9, 12}):");
processSet(sampleSet, (num) => {
  console.log(`  ${num} -> подвоєне значення: ${num * 2}`);
});
