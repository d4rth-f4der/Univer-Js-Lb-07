// render.js
// Модуль для роботи з відображенням (рендерингом) інтерфейсу

const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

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

const statusContainer = document.getElementById('status-container');
const statusText = document.getElementById('status-text');
const errorModalBody = document.getElementById('errorModalBody');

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
 * Показує модальне вікно помилки із заданим повідомленням
 * @param {string} message Повідомлення про помилку
 */
export function showError(message) {
  errorModalBody.textContent = message;
  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('errorModal'));
  modal.show();
}

