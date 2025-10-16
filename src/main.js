import './style.css'
import { App } from "./app-component/app";
import todosStore from "./todos/store/todos-store";



todosStore.initStore();
App('#app');