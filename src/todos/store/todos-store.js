import { Todo } from "../models/todos-models";



const FILTERS_ENUM = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
}


const state = {
  todos: [
    new Todo('Tarea1')
  ],
  filter: FILTERS_ENUM.ALL,
}



//Store Methods
const initStore = () => {
  console.log('Store initialized');
  console.log(state);
};



export default {
  initStore,
}