// api.js
// Модуль для прямої роботи з мережею (Firebase REST API)

const FIREBASE_URL = 'https://uni-js-lab-07-default-rtdb.europe-west1.firebasedatabase.app';

/**
 * Допоміжна функція для вилучення детального опису помилки з відповіді Firebase
 * @param {Response} response Об'єкт відповіді fetch
 * @returns {Promise<Error>} Об'єкт помилки із детальним описом
 */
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
 * Завантажити список справ з Firebase
 * @returns {Promise<Array>} Масив справ
 */
export async function fetchTodos() {
  const response = await fetch(`${FIREBASE_URL}/todos.json`);
  
  if (!response.ok) {
    const error = await handleResponseError(response);
    throw error;
  }
  
  const data = await response.json();
  
  if (data === null) {
    return [];
  }
  
  // Перетворюємо об'єкт з Firebase { id: { text, completed } } в масив
  return Object.entries(data).map(([id, value]) => ({
    id: id,
    text: value.text,
    completed: value.completed
  }));
}

/**
 * Створити нову справу в Firebase
 * @param {string} text Текст завдання
 * @returns {Promise<Object>} Створений об'єкт справи з Firebase ID
 */
export async function createTodo(text) {
  const newTodoItem = {
    text: text.trim(),
    completed: false
  };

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
  
  return {
    id: data.name, // Поле name містить унікальний ключ
    text: newTodoItem.text,
    completed: newTodoItem.completed
  };
}

/**
 * Оновити статус виконання справи в Firebase
 * @param {string} id ID справи
 * @param {boolean} completed Новий статус виконання
 * @returns {Promise<Object>} Оновлені дані
 */
export async function updateTodoStatus(id, completed) {
  const response = await fetch(`${FIREBASE_URL}/todos/${id}.json`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ completed })
  });

  if (!response.ok) {
    const error = await handleResponseError(response);
    throw error;
  }

  return await response.json();
}

/**
 * Видалити справу з Firebase
 * @param {string} id ID справи
 * @returns {Promise<void>}
 */
export async function deleteTodo(id) {
  const response = await fetch(`${FIREBASE_URL}/todos/${id}.json`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const error = await handleResponseError(response);
    throw error;
  }
}
