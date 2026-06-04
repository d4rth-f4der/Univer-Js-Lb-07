// Модуль для роботи із даними (станом) додатка
import {
  fetchTodos as apiFetchTodos,
  createTodo as apiCreateTodo,
  updateTodoStatus as apiUpdateTodoStatus,
  deleteTodo as apiDeleteTodo
} from './api.js';

// Масив для збереження завдань у пам'яті
let todos = [];

export function getTodos() {
  return todos;
}

export async function fetchTodos() {
  todos = await apiFetchTodos();
  return todos;
}

export async function addTodo(text) {
  const createdTodo = await apiCreateTodo(text);
  todos.push(createdTodo);
  return createdTodo;
}

export async function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return undefined;

  const newCompleted = !todo.completed;
  await apiUpdateTodoStatus(id, newCompleted);
  todo.completed = newCompleted;
  return todo;
}

export async function deleteTodoFromState(id) {
  await apiDeleteTodo(id);
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
  }
}

export function getCounts() {
  const total = todos.length;
  const unchecked = todos.filter(t => !t.completed).length;
  return { total, unchecked };
}
