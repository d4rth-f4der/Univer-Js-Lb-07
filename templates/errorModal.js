// Шаблон модального вікна для відображення помилок
export const errorModal = (message) => `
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
