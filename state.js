// state.js
// Модуль для роботи із даними (станом) додатка

import {
  fetchTodos as apiFetchTodos,
  createTodo as apiCreateTodo,
  updateTodoStatus as apiUpdateTodoStatus,
  deleteTodo as apiDeleteTodo
} from './api.js';

// Масив для збереження завдань у пам'яті
let todos = [];

/**
 * Отримати поточний список справ з пам'яті
 * @returns {Array} Масив задач
 */
export function getTodos() {
  return todos;
}

/**
 * Завантажити список справ з Firebase через API та оновити локальний стан
 * @returns {Promise<Array>} Завантажений список справ
 */
export async function fetchTodos() {
  todos = await apiFetchTodos();
  return todos;
}

/**
 * Додати нову задачу в масив та зберегти зміни в Firebase через API
 * @param {string} text Текст завдання
 * @returns {Promise<Object>} Створений об'єкт завдання
 */
export async function addTodo(text) {
  const createdTodo = await apiCreateTodo(text);
  todos.push(createdTodo);
  return createdTodo;
}

/**
 * Перемкнути статус виконання завдання в Firebase через API та в локальному стані
 * @param {number|string} id ID завдання
 * @returns {Promise<Object|undefined>} Змінене завдання
 */
export async function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return undefined;

  const newCompleted = !todo.completed;
  await apiUpdateTodoStatus(id, newCompleted);
  todo.completed = newCompleted;
  return todo;
}

/**
 * Видалити завдання з масиву та з Firebase через API
 * @param {number|string} id ID завдання
 * @returns {Promise<void>}
 */
export async function deleteTodoFromState(id) {
  await apiDeleteTodo(id);
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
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
