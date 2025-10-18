import { Todo } from "../models/todos-models";


const FILTERS_ENUM = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
}

const state = {
  todos: [
  ],
  filter: FILTERS_ENUM.ALL,
}

//Store Methods
const initStore = () => {
  console.log('Store initialized');
  loadLocalStorage();
};

const loadLocalStorage = () => {
  if (!localStorage.getItem('todos')) return;

  const todos = localStorage.getItem('todos');
  state.todos = JSON.parse(todos); //La data del local storga se convierte de JSON  a objeto js

};

const saveDataToLocalStorage = () => {
  const todos = JSON.stringify(state.todos);
  localStorage.setItem('todos', todos);
}


//CRUD
//Read 
const getTodos = (filter = FILTERS_ENUM.ALL) => {
  switch (filter) {
    case FILTERS_ENUM.ALL:
      return [...state.todos];
    case FILTERS_ENUM.PENDING:
      return state.todos.filter((todo) => todo.done === false);
    case FILTERS_ENUM.COMPLETED:
      return state.todos.filter((todo) => todo.done === true);
    default:
      throw new Error(`The filter ${filter} is not valid`);
  }
};

//Create
const addNewTodo = (newTodoDescription) => {
  if (!newTodoDescription) {
    throw new Error("Descripción obligatoria");
  }
  const newTodo = new Todo(newTodoDescription);
  state.todos.push(newTodo);
  saveDataToLocalStorage();
};

//Update (Only one property)
const toggleTodo = (todoId) => {
  state.todos = state.todos.map((todo) => {
    if (todo.id === todoId) {
      todo.done = !todo.done;
    }
    return todo
  })
  saveDataToLocalStorage();
};

const toggleAllTodos = () => {
  state.todos = state.todos.map((todo) => {
    if (todo.done === false) {
      todo.done = true;
    }
    return todo;
  })
  saveDataToLocalStorage();
};


//Delete (one element)
const deleteTodo = (todoId) => {
  state.todos = state.todos.filter((todo) => todo.id !== todoId);
  saveDataToLocalStorage();
};

//Delete (all completed todos)
const deleteAllCompletedTodos = () => {
  state.todos = state.todos.filter((todo) => todo.done === false);
  saveDataToLocalStorage();
};

//FILTERS METHODS
const getCurrentFilter = () => {
  return state.filter;
};

const setNewFilter = (newFilter = FILTERS_ENUM.ALL) => {
  state.filter = newFilter;
};



export default {
  FILTERS_ENUM,
  initStore,
  getTodos,
  addNewTodo,
  toggleTodo,
  deleteTodo,
  deleteAllCompletedTodos,
  getCurrentFilter,
  setNewFilter,
  toggleAllTodos,
}