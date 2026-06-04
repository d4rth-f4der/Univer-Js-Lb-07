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
  renderAddTodoModal,
  renderDeleteModal,
  renderErrorModal
} from './render.js';

// Змінна для тимчасового збереження ID завдання, яке планується видалити
let todoIdToDelete = null;

// Отримуємо єдиний екземпляр модального вікна Bootstrap
const getAppModal = () => bootstrap.Modal.getOrCreateInstance(document.getElementById('appModal'));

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
  // 1. Рендеримо форму додавання в модалку
  renderAddTodoModal();

  const input = document.getElementById('todoTextInput');
  input.value = '';
  input.classList.remove('is-invalid');

  // 2. Навішуємо слухачі подій на динамічно створені елементи
  document.getElementById('saveTodoBtn').addEventListener('click', saveTodo);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      saveTodo();
    }
  });

  // 3. Показуємо модалку
  const modal = getAppModal();
  modal.show();

  // Фокусуємо поле введення після показу модалки
  const modalElement = document.getElementById('appModal');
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
    await addTodo(text);

    // Закриваємо модальне вікно
    getAppModal().hide();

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
  
  // 1. Рендеримо вікно підтвердження у модалку
  renderDeleteModal();

  // 2. Навішуємо обробник події підтвердження
  document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);

  // 3. Показуємо модалку
  getAppModal().show();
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
  getAppModal().hide();
  refreshUI();
}

/**
 * Відображає помилку через універсальне модальне вікно
 * @param {string} message Повідомлення про помилку
 */
function showError(message) {
  renderErrorModal(message);
  getAppModal().show();
}

// Прив'язуємо функції до глобального об'єкту window, 
// щоб інлайнові обробники onclick/onchange в HTML/шаблонах могли їх викликати
window.newTodo = newTodo;
window.checkTodo = checkTodo;
window.deleteTodo = deleteTodo;

// Налаштування слухачів подій для ініціалізації
document.addEventListener('DOMContentLoaded', async () => {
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
