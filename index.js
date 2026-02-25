function App() {
  return React.createElement("div", null, "Hello from Vanilla React!");
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
