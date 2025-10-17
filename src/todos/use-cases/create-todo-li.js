export const createHTMLLiTodo = (todo) => {
  const liTodo = document.createElement('li');
  liTodo.setAttribute('data-id', todo.id);
  liTodo.classList.add((todo.done === true) ? 'completed' : 'pending');
  liTodo.innerHTML = `
                <div class="view">
                    <input class="toggle" type="checkbox" ${(todo.done === true) ? 'checked' : ''}>
                    <label> ${todo.description} </label>
                    <button class="destroy"></button>
                </div>
                <input class="edit" value="Create a TodoMVC template">
  `;
  return liTodo;
};



