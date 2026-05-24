/**
 * Модуль 6: Методы массивов (push, pop, shift, unshift)
 *
 * Задание: Создайте две функции для ротации массива:
 * - rotateLeft(arr) — сдвигает влево (первый → в конец)
 * - rotateRight(arr) — сдвигает вправо (последний → в начало)
 */

/**
 * Сдвигает массив влево: первый элемент перемещается в конец.
 * @param {Array} arr - исходный массив (изменяется)
 * @returns {*} перемещённый элемент или undefined для пустого массива
 */
function rotateLeft(arr) {
    const pervi = arr.shift()
    arr.push(pervi)
   
    return pervi 
    // Ваш код здесь
}

/**
 * Сдвигает массив вправо: последний элемент перемещается в начало.
 * @param {Array} arr - исходный массив (изменяется)
 * @returns {*} перемещённый элемент или undefined для пустого массива
 */
function rotateRight(arr) {
    const posledni = arr.pop()
    arr.unshift(posledni)
    
    return posledni
    // Ваш код здесь
}

module.exports = { rotateLeft, rotateRight };
