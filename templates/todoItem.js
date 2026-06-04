// Шаблон для одного елемента списку справ
export const todoItem = (todo) => {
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
};
