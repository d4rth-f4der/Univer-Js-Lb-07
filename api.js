const FIREBASE_URL = 'https://uni-js-lab-07-default-rtdb.europe-west1.firebasedatabase.app';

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

export async function deleteTodo(id) {
  const response = await fetch(`${FIREBASE_URL}/todos/${id}.json`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const error = await handleResponseError(response);
    throw error;
  }
}
