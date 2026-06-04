// render.js
// Модуль для роботи з відображенням (рендерингом) інтерфейсу

const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

const statusContainer = document.getElementById('status-container');
const statusText = document.getElementById('status-text');
const modalContent = document.getElementById('appModalContent');
const modalDialog = document.getElementById('appModalDialog');

/**
 * Генерує HTML-рядок для однієї справи
 * @param {Object} todo Об'єкт справи
 * @returns {string} HTML розмітка
 */
export function renderTodo(todo) {
  const isChecked = todo.completed ? 'checked' : '';
  const textClass = todo.completed ? 'text-success text-decoration-line-through' : '';

  return `
    <li class="list-group-item">
      <input 
        type="checkbox" 
        class="form-check-input me-2" 
        id="${todo.id}" 
        ${isChecked} 
        onchange="checkTodo('${todo.id}')" 
      />
      <label for="${todo.id}">
        <span class="${textClass}">${todo.text}</span>
      </label>
      <button 
        class="btn btn-danger btn-sm float-end" 
        onclick="deleteTodo('${todo.id}')"
      >delete</button>
    </li>
  `;
}

/**
 * Оновлює список справ на екрані
 * @param {Array} todosArray Масив справ для відображення
 */
export function render(todosArray) {
  list.innerHTML = todosArray.map(renderTodo).join('');
}

/**
 * Оновлює значення лічильників на сторінці
 * @param {Object} counts Об'єкт із порахованими даними { total, unchecked }
 */
export function updateCounter(counts) {
  itemCountSpan.textContent = counts.total;
  uncheckedCountSpan.textContent = counts.unchecked;
}

/**
 * Показує індикатор завантаження з відповідним текстом
 * @param {string} text Текст статусу
 */
export function showStatus(text = 'Завантаження...') {
  statusText.textContent = text;
  statusContainer.classList.remove('d-none');
}

/**
 * Приховує індикатор завантаження
 */
export function hideStatus() {
  statusContainer.classList.add('d-none');
}

/**
 * Рендерить вміст модального вікна для додавання нової справи
 */
export function renderAddTodoModal() {
  modalDialog.className = "modal-dialog modal-dialog-centered";
  modalContent.innerHTML = `
    <div class="modal-header">
      <h5 class="modal-title">Додати нове завдання</h5>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div class="modal-body">
      <div class="mb-3">
        <label for="todoTextInput" class="form-label">Опис завдання</label>
        <input type="text" class="form-control" id="todoTextInput" placeholder="Що потрібно зробити?" required>
        <div id="todoInputFeedback" class="invalid-feedback">
          Будь ласка, введіть опис завдання.
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Скасувати</button>
      <button type="button" class="btn btn-primary" id="saveTodoBtn">Зберегти</button>
    </div>
  `;
}

/**
 * Рендерить вміст модального вікна для підтвердження видалення справи
 */
export function renderDeleteModal() {
  modalDialog.className = "modal-dialog modal-dialog-centered";
  modalContent.innerHTML = `
    <div class="modal-header">
      <h5 class="modal-title">Підтвердження видалення</h5>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div class="modal-body">
      Ви впевнені, що хочете видалити це завдання?
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Скасувати</button>
      <button type="button" class="btn btn-danger" id="confirmDeleteBtn">Видалити</button>
    </div>
  `;
}

/**
 * Рендерить вміст модального вікна для відображення помилки
 * @param {string} message Повідомлення про помилку
 */
export function renderErrorModal(message) {
  modalDialog.className = "modal-dialog modal-dialog-centered";
  modalContent.innerHTML = `
    <div class="modal-header bg-danger text-white">
      <h5 class="modal-title">Помилка</h5>
      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div class="modal-body">
      ${message}
    </div>
    <div class="modal-footer">
      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Ок</button>
    </div>
  `;
}
