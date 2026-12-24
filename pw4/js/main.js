// Практична робота №4 — Онлайн-магазин (об'єкти та прототипне наслідування)
// Студент: Плиско Богдан Юрійович (група ІП42)

// Базовий спільний прототип для сутностей магазину
const StoreEntityPrototype = {
  getSummary: function () {
    return `[${this.entityType}] ${this.label}`;
  }
};

// Конструктор товару: назва, ціна, категорія
function Product(title, price, category) {
  this.title = title;
  this.price = price;
  this.category = category;
  this.entityType = "Товар";
  this.label = title;
}

Product.prototype = Object.create(StoreEntityPrototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function () {
  return `${this.title} (${this.category}) — ${this.price} грн`;
};

// Конструктор замовлення: номер, перелік товарів, загальна сума
function Order(orderId) {
  this.orderId = orderId;
  this.entityType = "Замовлення";
  this.label = `№${orderId}`;
  this.items = [];
  this.totalPrice = 0;
}

Order.prototype = Object.create(StoreEntityPrototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product) {
  this.items.push(product);
  this.totalPrice += product.price;
  console.log(`До замовлення №${this.orderId} додано товар: ${product.getInfo()}`);
};

Order.prototype.showOrder = function () {
  console.log(`--- ${this.getSummary()} | Разом: ${this.totalPrice} грн ---`);
  if (this.items.length === 0) {
    console.log("  Список товарів порожній.");
    return;
  }
  this.items.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.getInfo()}`);
  });
};

// Конструктор клієнта: ім'я та історія замовлень
function Customer(fullName) {
  this.fullName = fullName;
  this.entityType = "Клієнт";
  this.label = fullName;
  this.orders = [];
}

Customer.prototype = Object.create(StoreEntityPrototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
  this.orders.push(order);
};

Customer.prototype.viewOrders = function () {
  console.log(`=== Історія замовлень клієнта: ${this.fullName} ===`);
  if (this.orders.length === 0) {
    console.log("  Замовлень ще немає.");
    return;
  }
  this.orders.forEach((order) => {
    console.log(`  Замовлення №${order.orderId}: позицій — ${order.items.length}, сума — ${order.totalPrice} грн`);
  });
};

// Створення тестових екземплярів
const router = new Product("Wi-Fi роутер AX3000", 2890, "Мережеве обладнання");
const headphones = new Product("Студійні навушники", 3450, "Аудіо");
const ssd = new Product("SSD NVMe 1 ТБ", 2650, "Накопичувачі");

const firstOrder = new Order(401);
firstOrder.addProduct(router);
firstOrder.addProduct(ssd);
firstOrder.showOrder();

const secondOrder = new Order(402);
secondOrder.addProduct(headphones);
secondOrder.showOrder();

const customer = new Customer("Богдан Плиско");
customer.addOrder(firstOrder);
customer.addOrder(secondOrder);
customer.viewOrders();

// Перевірка прототипного наслідування
console.log("Product наслідує StoreEntityPrototype:", Object.getPrototypeOf(Product.prototype) === StoreEntityPrototype);
console.log("Order наслідує StoreEntityPrototype:", Object.getPrototypeOf(Order.prototype) === StoreEntityPrototype);
console.log("Customer наслідує StoreEntityPrototype:", Object.getPrototypeOf(Customer.prototype) === StoreEntityPrototype);
