// render.js
// Модуль для роботи з відображенням (рендерингом) інтерфейсу

import { todoItem }    from './templates/todoItem.js';
import { addModal }    from './templates/addModal.js';
import { deleteModal } from './templates/deleteModal.js';
import { errorModal }  from './templates/errorModal.js';

// DOM-посилання
const list             = document.getElementById('todo-list');
const itemCountSpan    = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');
const statusContainer  = document.getElementById('status-container');
const statusText       = document.getElementById('status-text');
const modalContent     = document.getElementById('appModalContent');
const modalDialog      = document.getElementById('appModalDialog');

// ─── Список ───────────────────────────────────────────────

/**
 * Оновлює список справ на екрані
 * @param {Array} todosArray Масив справ для відображення
 */
export function render(todosArray) {
  list.innerHTML = todosArray.map(todoItem).join('');
}

/**
 * Оновлює значення лічильників на сторінці
 * @param {Object} counts { total, unchecked }
 */
export function updateCounter(counts) {
  itemCountSpan.textContent    = counts.total;
  uncheckedCountSpan.textContent = counts.unchecked;
}

// ─── Спінер завантаження ──────────────────────────────────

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

// ─── Модальні вікна ───────────────────────────────────────

/**
 * Рендерить вміст модального вікна для додавання нової справи
 */
export function renderAddTodoModal() {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = addModal();
}

/**
 * Рендерить вміст модального вікна для підтвердження видалення справи
 */
export function renderDeleteModal() {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = deleteModal();
}

/**
 * Рендерить вміст модального вікна для відображення помилки
 * @param {string} message Повідомлення про помилку
 */
export function renderErrorModal(message) {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = errorModal(message);
}
