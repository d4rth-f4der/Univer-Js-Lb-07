// state.js
// Модуль для роботи із даними (станом) додатка

const FIREBASE_URL = 'https://uni-js-lab-07-default-rtdb.europe-west1.firebasedatabase.app';

// Масив для збереження завдань у пам'яті
let todos = [];

async function handleResponseError(response) {
  let message = `Помилка сервера: ${response.status} ${response.statusText || ''}`;
  try {
    const errorData = await response.json();
    if (errorData && errorData.error) {
      if (typeof errorData.error === 'string') {
        message = errorData.error;
      } else if (errorData.error.message) {
        message = errorData.error.message;
      }
    }
  } catch (e) {
    // Якщо відповідь не в форматі JSON, залишаємо дефолтне повідомлення
  }
  return new Error(message);
}

/**
 * Отримати поточний список справ
 * @returns {Array} Масив задач
 */
export function getTodos() {
  return todos;
}

/**
 * Завантажити список справ з Firebase та оновити локальний стан
 * @returns {Promise<Array>} Завантажений список справ
 */
export async function fetchTodos() {
  try {
    const response = await fetch(`${FIREBASE_URL}/todos.json`);
    
    if (!response.ok) {
      const error = await handleResponseError(response);
      throw error;
    }
    
    const data = await response.json();
    
    // Якщо в базі немає записів, Firebase поверне null
    if (data === null) {
      todos = [];
    } else {
      // Перетворюємо об'єкт з Firebase { id: { text, completed } } в масив
      todos = Object.entries(data).map(([id, value]) => ({
        id: id,
        text: value.text,
        completed: value.completed
      }));
    }
    
    return todos;
  } catch (error) {
    console.error('Помилка у функції fetchTodos:', error);
    throw error;
  }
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
      const error = await handleResponseError(response);
      throw error;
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
 * Перемкнути статус виконання завдання в Firebase та локально
 * @param {number|string} id ID завдання
 * @returns {Promise<Object|undefined>} Змінене завдання
 */
export async function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return undefined;

  const newCompleted = !todo.completed;

  try {
    const response = await fetch(`${FIREBASE_URL}/todos/${id}.json`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ completed: newCompleted })
    });

    if (!response.ok) {
      const error = await handleResponseError(response);
      throw error;
    }

    todo.completed = newCompleted;
    return todo;
  } catch (error) {
    console.error('Помилка у функції toggleTodo:', error);
    throw error;
  }
}

/**
 * Видалити завдання з масиву та з бази даних Firebase
 * @param {number|string} id ID завдання
 */
export async function deleteTodoFromState(id) {
  try {
    const response = await fetch(`${FIREBASE_URL}/todos/${id}.json`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      const error = await handleResponseError(response);
      throw error;
    }

    const index = todos.findIndex(t => t.id === id);
    if (index !== -1) {
      todos.splice(index, 1);
    }
  } catch (error) {
    console.error('Помилка у функції deleteTodoFromState:', error);
    throw error;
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
