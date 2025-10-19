//SNGLE ELEMENT---
// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "this is a first react code"
// );

//NESTED ELEMENT--
const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement(
      "h1",
      { id: "heading" },
      "this is h1 heading with react"
    ),
    React.createElement(
      "h2",
      { id: "heading" },
      "this is a h2 heading with react"
    ),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement(
      "h1",
      { id: "heading" },
      "this is h1 heading with react"
    ),
    React.createElement(
      "h2",
      { id: "heading" },
      "this is a h2 heading with react"
    ),
  ]),
]);
console.log(parent); //it is an object, react elements are objects
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
console.log("done");
