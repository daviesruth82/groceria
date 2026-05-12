import React from "react";
import { useReducer, useState } from "react";

const Reducer = () => {
  const counter = (state, action) => {
    switch (action.type) {
      case "INCREMENT":
        return state + 1;
      case "DECREMENT":
        return state - 1;
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(counter, 0);
  console.log(state);

  return (
    <div>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>iNCREMENT</button>
      {state}
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrememt</button>
    </div>
  );
};

export default Reducer;
