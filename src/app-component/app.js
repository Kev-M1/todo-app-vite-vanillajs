import generalView from "./general-view.html?raw";


export const App = (elementId) => {
  console.log('HolaMundo');

  (() => {
    const app = document.createElement('div');
    app.innerHTML = generalView;
    document.querySelector(elementId).append(app);
  })();


};