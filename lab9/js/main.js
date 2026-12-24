// Лабораторна робота №9 — Плиско Богдан Юрійович (ІП42)

/*
  Завдання 1: Hoisting (підняття оголошень)
  Прогноз:
  - var a піднімається та ініціалізується значенням undefined.
  - let b та const c перебувають у тимчасовій мертвій зоні (TDZ) до рядка оголошення,
    тому звернення до них раніше викликає ReferenceError.
*/
console.log("=== Завдання 1: Hoisting ===");
console.log("До оголошення var a:", a); // undefined
var a = 10;
console.log("Після присвоєння var a:", a); // 10

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 20;
console.log("Після оголошення let b:", b); // 20

// console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c = 30;
console.log("Після оголошення const c:", c); // 30


/*
  Завдання 2: Область видимості (Scope)
  Прогноз:
  - var x має функціональну область видимості, тому доступна після блоку if.
  - let y та const z мають блокову область видимості {} і поза if викликають ReferenceError.
*/
console.log("=== Завдання 2: Область видимості ===");
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
    console.log("Усередині if:", x, y, z); // 5 10 15
  }
  console.log("Поза if (var x):", x); // 5
  // console.log(y); // ReferenceError: y is not defined
  // console.log(z); // ReferenceError: z is not defined
}
testScope();


/*
  Завдання 3: Неявне приведення типів
  Прогноз результатів:
  5 + "5" -> "55" (конкатенація рядків)
  "5" - 2 -> 3 (віднімання перетворює рядок на число)
  true + false -> 1 (1 + 0)
  null + 1 -> 1 (0 + 1)
  undefined + 1 -> NaN
  0 == false -> true (нестроге порівняння з приведенням типів)
  0 === false -> false (строге порівняння без приведення типів)
*/
console.log("=== Завдання 3: Приведення типів ===");
console.log('5 + "5" =>', 5 + "5");             // "55"
console.log('"5" - 2 =>', "5" - 2);             // 3
console.log("true + false =>", true + false);   // 1
console.log("null + 1 =>", null + 1);           // 1
console.log("undefined + 1 =>", undefined + 1); // NaN
console.log("0 == false =>", 0 == false);       // true
console.log("0 === false =>", 0 === false);     // false


/*
  Завдання 4: const та Object.freeze()
  const забороняє переприсвоєння самої змінної (посилання), але не захищає властивості об'єкта.
  Щоб заборонити зміну/додавання властивостей, застосовують Object.freeze().
*/
console.log("=== Завдання 4: const і Object.freeze() ===");
const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log("Після мутації полів:", person); // { name: "John", age: 31, city: "New York" }

// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable

Object.freeze(person);
person.age = 45;          // не зміниться (у non-strict режимі ігнорується)
person.country = "USA";   // нова властивість не додасться
console.log("Після Object.freeze():", person); // { name: "John", age: 31, city: "New York" }


/*
  Завдання 5: Функція checkType(value)
*/
console.log("=== Завдання 5: checkType(value) ===");
function checkType(value) {
  return typeof value;
}

console.log("checkType(10) =>", checkType(10));           // "number"
console.log('checkType("Hello") =>', checkType("Hello")); // "string"
console.log("checkType(null) =>", checkType(null));       // "object" (відома історична особливість JS)
