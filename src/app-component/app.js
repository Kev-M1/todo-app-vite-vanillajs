import generalView from "./general-view.html?raw";  //La sintaxis ?raw es proporcionada por vite, me sirve para importar todo un archivo como un un string
import todosStore from "../todos/store/todos-store";
import { renderTodos, renderSelectedBtn, counterPendings } from "../todos/use-cases/index";

const HTML_IDs = {
  TODOS_CONTAINER_IDs: '.todo-list',
  NEW_TODOS: '.new-todo',
  TOGGLE_CHECKBOX: '.toggle',
  DELETE_CHECKBOX: '.destroy',
  DELETE_ALL_COMPLETED: '.clear-completed',
  ALL_TODOS_FILTER: '.all-li-filter',
  PENDING_TODOS_FILTER: '.pending-li-filter',
  COMPLETED_TODOS_FILTER: '.completed-li-filter',
  FILTER_BTNs: '.filter',
  TOGGLE_ALL_TODOS: '.toggle-all',
  PENDING_COUNT: '#pending-count',
}


const displayTodos = () => {
  const todos = todosStore.getTodos(todosStore.getCurrentFilter());
  renderTodos(todos, HTML_IDs.TODOS_CONTAINER_IDs); //Micro-renderización de los todos (array todos)
  counterPendings(todos, HTML_IDs.PENDING_COUNT);
};


export const App = (elementId) => {
  //Renderización de la "Vista" general de la aplicación 
  (() => {
    const app = document.createElement('div');
    app.innerHTML = generalView;
    document.querySelector(elementId).append(app);
    displayTodos();
  })();


  //Implementación de la UI (Estaria mejor hecho si lo hicieramos en un componente aparte pero es implica trabajar con delegación de eventos yd emas cosas, de momento lo haremos de esta forma)
  //HTML REFERENCES


  //Events listeners
  document.addEventListener('keyup', (event) => { //Este listener me escucha todos los keyup ocurridos en la app
    //Create/Add New todo
    if (event.target.matches(HTML_IDs.NEW_TODOS) && event.key === 'Enter') {
      const newTodoDescription = event.target.value.trim();
      todosStore.addNewTodo(newTodoDescription);
      event.target.value = ``;
      displayTodos();
    }
  })

  document.addEventListener('click', (event) => { //Este listener me escucha cualquier click en todo el documento

    if (event.target.matches(HTML_IDs.TOGGLE_CHECKBOX)) { //Con esta validación filtro para que el código se ejecute solo como respuesta a un evento en un lugar en especifico
      const li = event.target.closest('li');
      const liId = li.dataset.id;
      todosStore.toggleTodo(liId);
      displayTodos();
    }

    if (event.target.matches(HTML_IDs.DELETE_CHECKBOX)) {
      const li = event.target.closest('li');
      const liId = li.dataset.id;
      todosStore.deleteTodo(liId);
      displayTodos();
    }


    if (event.target.matches(HTML_IDs.DELETE_ALL_COMPLETED)) {
      todosStore.deleteAllCompletedTodos();
      displayTodos();
    }


    if (event.target.matches(HTML_IDs.ALL_TODOS_FILTER)) {
      renderSelectedBtn(event.target, HTML_IDs.FILTER_BTNs);
      todosStore.setNewFilter(todosStore.FILTERS_ENUM.ALL);
      displayTodos();
    }

    if (event.target.matches(HTML_IDs.PENDING_TODOS_FILTER)) {
      renderSelectedBtn(event.target, HTML_IDs.FILTER_BTNs);
      todosStore.setNewFilter(todosStore.FILTERS_ENUM.PENDING);
      displayTodos();
    }


    if (event.target.matches(HTML_IDs.COMPLETED_TODOS_FILTER)) {
      renderSelectedBtn(event.target, HTML_IDs.FILTER_BTNs);
      todosStore.setNewFilter(todosStore.FILTERS_ENUM.COMPLETED);
      displayTodos();
    }

    if (event.target.matches(HTML_IDs.TOGGLE_ALL_TODOS)) {
      todosStore.toggleAllTodos();
      displayTodos();
    }




  })



};


