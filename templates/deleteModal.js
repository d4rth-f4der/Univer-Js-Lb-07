// Шаблон модального вікна для підтвердження видалення завдання
export const deleteModal = () => `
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
