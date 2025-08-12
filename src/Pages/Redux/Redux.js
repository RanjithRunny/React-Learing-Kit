import React from "react";

const ReduxIntro = () => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "2rem",
        lineHeight: 1.6
      }}
    >
      <h1>🧠 Redux in React</h1>

      <section>
        <h2>📖 What is Redux?</h2>
        <p>
          <strong>Redux</strong> is a predictable state management library for
          JavaScript apps. It’s commonly used with React to manage
          application-level state (global state) outside individual components.
        </p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🌟 Core Concepts</h2>
        <ul>
          <li>
            <strong>Store:</strong> Holds the entire app state in one object
          </li>
          <li>
            <strong>Actions:</strong> Describe events that happen in the app
          </li>
          <li>
            <strong>Reducers:</strong> Pure functions that update the state
            based on actions
          </li>
          <li>
            <strong>Dispatch:</strong> Sends actions to the store to update
            state
          </li>
          <li>
            <strong>Provider:</strong> Wraps the app and makes Redux available
            in React
          </li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>⚙️ Installation</h2>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`npm install redux react-redux`}</code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🚀 Redux Example: Counter</h2>

        <h3>1. actions/counterActions.js</h3>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`export const increment = () => ({
  type: 'INCREMENT'
});

export const decrement = () => ({
  type: 'DECREMENT'
});`}</code>
        </pre>

        <h3>2. reducers/counterReducer.js</h3>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`const initialState = {
  count: 0
};

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export default counterReducer;`}</code>
        </pre>

        <h3>3. store.js</h3>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`import { createStore } from 'redux';
import counterReducer from './reducers/counterReducer';

const store = createStore(counterReducer);

export default store;`}</code>
        </pre>

        <h3>4. index.js (Setup Provider)</h3>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
);`}</code>
        </pre>

        <h3>5. Counter Component (App.js)</h3>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './actions/counterActions';

const App = () => {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2>🧮 Redux Counter</h2>
      <h3>Count: {count}</h3>
      <button onClick={() => dispatch(increment())}>➕ Increment</button>
      <button onClick={() => dispatch(decrement())}>➖ Decrement</button>
    </div>
  );
};

export default App;`}</code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>✅ When to Use Redux</h2>
        <ul>
          <li>📦 When state needs to be shared across many components</li>
          <li>
            🔁 When logic like loading, caching, or filtering needs central
            control
          </li>
          <li>🧪 When state history or debugging is important</li>
          <li>📚 For large-scale applications with multiple data domains</li>
          <li>⛓️ To separate side effects using middleware like redux-thunk</li>
        </ul>
      </section>
    </div>
  );
};

export default ReduxIntro;
