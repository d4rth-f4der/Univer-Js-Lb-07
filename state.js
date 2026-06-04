// state.js
// Модуль для роботи із даними (станом) додатка

// Намагаємося отримати збережені дані з Local Storage.
// Якщо даних немає — використовуємо початковий список із трьох завдань.
const savedTodos = localStorage.getItem('todos');
let todos = savedTodos ? JSON.parse(savedTodos) : [
  { id: 1, text: 'Вивчити HTML', completed: true },
  { id: 2, text: 'Вивчити CSS', completed: true },
  { id: 3, text: 'Вивчити JavaScript', completed: false }
];

/**
 * Зберегти поточний список справ у Local Storage
 */
function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

/**
 * Отримати поточний список справ
 * @returns {Array} Масив задач
 */
export function getTodos() {
  return todos;
}

/**
 * Додати нову задачу в масив та зберегти зміни
 * @param {string} text Текст завдання
 * @returns {Object} Створений об'єкт завдання
 */
export function addTodo(text) {
  const newTodoItem = {
    id: Date.now(),
    text: text.trim(),
    completed: false
  };
  todos.push(newTodoItem);
  saveToLocalStorage(); // Зберігаємо оновлений список у сховище
  return newTodoItem;
}

/**
 * Перемкнути статус виконання завдання та зберегти зміни
 * @param {number|string} id ID завдання
 * @returns {Object|undefined} Змінене завдання
 */
export function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveToLocalStorage(); // Зберігаємо оновлений список у сховище
  }
  return todo;
}

/**
 * Видалити завдання з масиву за його ID та зберегти зміни
 * @param {number|string} id ID завдання
 */
export function deleteTodoFromState(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
    saveToLocalStorage(); // Зберігаємо оновлений список у сховище
  }
}

/**
 * Розрахувати кількість загальних та незроблених задач
 * @returns {Object} { total, unchecked }
 */
export function getCounts() {
  const total = todos.length;
  const unchecked = todos.filter(t => !t.completed).length;
  return { total, unchecked };
}
