import { createHTMLLiTodo } from "./create-todo-li";

export const renderTodos = (todos = [], todosContainerId) => {
  const todosContainer = document.querySelector(todosContainerId);
  todosContainer.innerHTML = '';
  todos.forEach((todo) => {
    todosContainer.append(createHTMLLiTodo(todo));
  })
};



//Este método es bastante sencillo y explicativo, recibe los todos que debe renderizar y el id de donde debe hacerlo, lo complicado es el procedimiento interno
