/**
 * Модуль 5: Функции (declaration, expression, arrow)
 *
 * Задание: Создайте три функции разными способами:
 * - double (Function Declaration) — удваивает число
 * - triple (Function Expression) — утраивает число
 * - square (Arrow Function) — возводит в квадрат
 */

// Function Declaration — double
function double(n) {
    return n * 2
    // Ваш код здесь
}

// Function Expression — triple
const triple = function(n) {
 return n * 3

    // Ваш код здесь
};

// Arrow Function — square
const square = (n) => {
   return n ** 2

    // Ваш код здесь
};

module.exports = { double, triple, square };
