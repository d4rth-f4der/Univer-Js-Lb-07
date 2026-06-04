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

function refreshUI() {
  const todos = getTodos();
  render(todos);
  updateCounter(getCounts());
}

function newTodo() {
  renderAddTodoModal();

  const input = document.getElementById('todoTextInput');
  input.value = '';
  input.classList.remove('is-invalid');

  document.getElementById('saveTodoBtn').addEventListener('click', saveTodo);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      saveTodo();
    }
  });

  const modal = getAppModal();
  modal.show();

  // Фокусуємо поле введення після показу модалки
  const modalElement = document.getElementById('appModal');
  modalElement.addEventListener('shown.bs.modal', () => {
    input.focus();
  }, { once: true });
}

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

function deleteTodo(id) {
  todoIdToDelete = id;
  
  renderDeleteModal();

  document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);

  getAppModal().show();
}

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
