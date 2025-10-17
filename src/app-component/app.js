import generalView from "./general-view.html?raw";  //La sintaxis ?raw es proporcionada por vite, me sirve para importar todo un archivo como un un string
import todosStore from "../todos/store/todos-store";
import { renderTodos } from "../todos/use-cases/index";

const HTML_IDs = {
  todosContainerId: '.todo-list',
}



export const App = (elementId) => {
  //Renderización de la "Vista" general de la aplicación 
  (() => {
    const app = document.createElement('div');
    app.innerHTML = generalView;
    document.querySelector(elementId).append(app);
    renderTodos(todosStore.getTodos(todosStore.getCurrentFilter()), HTML_IDs.todosContainerId);
  })();






};