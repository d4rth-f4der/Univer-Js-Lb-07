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

export function render(todosArray) {
  list.innerHTML = todosArray.map(todoItem).join('');
}

export function updateCounter(counts) {
  itemCountSpan.textContent    = counts.total;
  uncheckedCountSpan.textContent = counts.unchecked;
}

export function showStatus(text = 'Завантаження...') {
  statusText.textContent = text;
  statusContainer.classList.remove('d-none');
}

export function hideStatus() {
  statusContainer.classList.add('d-none');
}

export function renderAddTodoModal() {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = addModal();
}

export function renderDeleteModal() {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = deleteModal();
}

export function renderErrorModal(message) {
  modalDialog.className    = 'modal-dialog modal-dialog-centered';
  modalContent.innerHTML   = errorModal(message);
}
