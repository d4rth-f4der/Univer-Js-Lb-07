// state.js
// Модуль для роботи із даними (станом) додатка

const FIREBASE_URL = 'https://uni-js-lab-07-default-rtdb.europe-west1.firebasedatabase.app';

// Тимчасово залишаємо початковий список із трьох завдань у пам'яті.
// Після інтеграції GET-запиту цей список будемо завантажувати з бази.
let todos = [
  { id: 1, text: 'Вивчити HTML', completed: true },
  { id: 2, text: 'Вивчити CSS', completed: true },
  { id: 3, text: 'Вивчити JavaScript', completed: false }
];

/**
 * Отримати поточний список справ
 * @returns {Array} Масив задач
 */
export function getTodos() {
  return todos;
}

/**
 * Додати нову задачу в масив та зберегти зміни в Firebase
 * @param {string} text Текст завдання
 * @returns {Promise<Object>} Створений об'єкт завдання
 */
export async function addTodo(text) {
  const newTodoItem = {
    text: text.trim(),
    completed: false
  };

  try {
    const response = await fetch(`${FIREBASE_URL}/todos.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newTodoItem)
    });

    if (!response.ok) {
      throw new Error('Помилка при збереженні завдання на сервері');
    }

    const data = await response.json();
    
    // Використовуємо унікальне поле `name` з відповіді Firebase як ID завдання
    const createdTodo = {
      id: data.name,
      text: newTodoItem.text,
      completed: newTodoItem.completed
    };

    todos.push(createdTodo);
    return createdTodo;
  } catch (error) {
    console.error('Помилка у функції addTodo:', error);
    throw error;
  }
}

/**
 * Перемкнути статус виконання завдання локально (до впровадження PATCH)
 * @param {number|string} id ID завдання
 * @returns {Object|undefined} Змінене завдання
 */
export function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
  }
  return todo;
}

/**
 * Видалити завдання з масиву локально (до впровадження DELETE)
 * @param {number|string} id ID завдання
 */
export function deleteTodoFromState(id) {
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

