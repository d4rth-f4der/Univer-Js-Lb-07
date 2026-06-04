// script.js
// Головний контролер додатка

import { 
  getTodos, 
  fetchTodos,
  addTodo, 
  toggleTodo, 
  deleteTodoFromState, 
  getCounts 
} from './state.js';

import { 
  render, 
  updateCounter,
  showStatus,
  hideStatus,
  showError
} from './render.js';

// Змінна для тимчасового збереження ID завдання, яке планується видалити
let todoIdToDelete = null;

// Отримуємо екземпляри модальних вікон Bootstrap
const getAddModal = () => bootstrap.Modal.getOrCreateInstance(document.getElementById('addTodoModal'));
const getDeleteModal = () => bootstrap.Modal.getOrCreateInstance(document.getElementById('deleteConfirmModal'));

/**
 * Оновити весь інтерфейс (рендеринг списку + лічильники)
 */
function refreshUI() {
  const todos = getTodos();
  render(todos);
  updateCounter(getCounts());
}

/**
 * Відкрити модальне вікно для додавання нової задачі
 */
function newTodo() {
  const input = document.getElementById('todoTextInput');
  input.value = '';
  input.classList.remove('is-invalid');

  const modal = getAddModal();
  modal.show();

  // Фокусуємо поле введення після показу модалки
  const modalElement = document.getElementById('addTodoModal');
  modalElement.addEventListener('shown.bs.modal', () => {
    input.focus();
  }, { once: true });
}

/**
 * Зберегти нову задачу (викликається при натисканні "Зберегти" або Enter)
 */
async function saveTodo() {
  const input = document.getElementById('todoTextInput');
  const text = input.value.trim();

  if (text === '') {
    input.classList.add('is-invalid');
    return;
  }

  try {
    showStatus('Збереження завдання...');
    // Додаємо в стан та очікуємо успішного збереження в Firebase
    await addTodo(text);

    // Закриваємо модальне вікно
    getAddModal().hide();

    // Оновлюємо UI
    refreshUI();
  } catch (error) {
    showError('Помилка при збереженні завдання: ' + error.message);
  } finally {
    hideStatus();
  }
}

/**
 * Перемкнути статус виконання задачі
 * @param {number|string} id 
 */
async function checkTodo(id) {
  try {
    showStatus('Оновлення статусу...');
    await toggleTodo(id);
    refreshUI();
  } catch (error) {
    showError('Не вдалося оновити статус завдання: ' + error.message);
    // Відновлюємо початковий стан прапорця у DOM
    refreshUI();
  } finally {
    hideStatus();
  }
}

/**
 * Запустити процес видалення задачі (відкриває модальне вікно підтвердження)
 * @param {number|string} id 
 */
function deleteTodo(id) {
  todoIdToDelete = id;
  getDeleteModal().show();
}

/**
 * Підтвердити видалення задачі (викликається з модального вікна підтвердження)
 */
async function confirmDelete() {
  if (todoIdToDelete !== null) {
    try {
      showStatus('Видалення завдання...');
      await deleteTodoFromState(todoIdToDelete);
      todoIdToDelete = null;
    } catch (error) {
      showError('Не вдалося видалити завдання: ' + error.message);
    } finally {
      hideStatus();
    }
  }
  getDeleteModal().hide();
  refreshUI();
}

// Прив'язуємо функції до глобального об'єкту window, 
// щоб інлайнові обробники onclick/onchange в HTML/шаблонах могли їх викликати
window.newTodo = newTodo;
window.checkTodo = checkTodo;
window.deleteTodo = deleteTodo;

// Налаштування слухачів подій для модальних вікон
document.addEventListener('DOMContentLoaded', async () => {
  // Кнопка збереження завдання
  document.getElementById('saveTodoBtn').addEventListener('click', saveTodo);

  // Додавання завдання при натисканні клавіші Enter у полі введення
  document.getElementById('todoTextInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      saveTodo();
    }
  });

  // Кнопка підтвердження видалення завдання
  document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);

  // Завантажуємо існуючі завдання з Firebase перед початковим рендерингом
  try {
    showStatus('Завантаження завдань...');
    await fetchTodos();
  } catch (error) {
    showError('Не вдалося завантажити завдання: ' + error.message);
  } finally {
    hideStatus();
  }

  // Початковий рендеринг при завантаженні сторінки
  refreshUI();
});
