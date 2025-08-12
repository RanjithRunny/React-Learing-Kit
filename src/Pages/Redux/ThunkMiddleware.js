// ThunkMiddlewareStudy.jsx
import React from "react";

const ThunkMiddleware = () => {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>🧠 Redux Thunk Middleware</h1>

      <p>
        <strong>Redux Thunk</strong> is a middleware that lets you write action
        creators that return a function instead of an action. This function can
        perform asynchronous logic (like API calls) before dispatching actions
        to the reducer.
      </p>

      <h2>📦 Why use Thunk?</h2>
      <ul>
        <li>It helps manage side effects (like fetching data).</li>
        <li>You can delay dispatching actions until a condition is met.</li>
        <li>Lets you write complex async flows inside action creators.</li>
      </ul>

      <h2>⚙️ Setup</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`npm install redux-thunk`}
      </pre>

      <h2>🔧 Store Configuration</h2>
      <p>Apply thunk middleware when creating the store:</p>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './reducers';

const store = createStore(rootReducer, applyMiddleware(thunk));`}
      </pre>

      <h2>🚀 Async Action Creator Example</h2>
      <p>Here's how you can write a thunk function to fetch data:</p>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`export const fetchData = () => {
  return async (dispatch) => {
    dispatch({ type: 'FETCH_START' });

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await res.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_FAILURE', payload: error.message });
    }
  };
};`}
      </pre>

      <h2>🧩 Reducer Example</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`const initialState = {
  loading: false,
  data: [],
  error: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};`}
      </pre>

      <h2>📘 Summary</h2>
      <ul>
        <li>Thunk middleware allows async logic inside Redux actions.</li>
        <li>
          Useful for fetching data, chaining actions, or conditional logic.
        </li>
        <li>
          It's simple to set up and enhances Redux without complicating
          reducers.
        </li>
      </ul>
    </div>
  );
};

export default ThunkMiddleware;
