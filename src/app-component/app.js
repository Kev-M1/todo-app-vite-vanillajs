import generalView from "./general-view.html?raw";  //La sintaxis ?raw es proporcionada por vite, me sirve para importar todo un archivo como un un string


export const App = (elementId) => {





  //Renderización de la "Vista" general de la aplicación 
  (() => {
    const app = document.createElement('div');
    app.innerHTML = generalView;
    document.querySelector(elementId).append(app);
  })();






};