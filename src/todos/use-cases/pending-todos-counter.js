export const counterPendings = (todos, pendingCountContainerId) => {
  let pendingTodos = 0;
  for (const todo of todos) {
    if (todo.done === false)
      pendingTodos += 1;
  }

  const pendingsContainer = document.querySelector(pendingCountContainerId);
  pendingsContainer.innerHTML = `${pendingTodos}`;
};