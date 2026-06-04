// Шаблон модального вікна для додавання нового завдання
export const addModal = () => `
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
