import React from "react";

const WhatIsReact = () => {
  return (
    <>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          padding: "2rem",
          lineHeight: 1.6
        }}
      >
        <h1>⚛️ What is React?</h1>

        <section>
          <h2>📖 Definition</h2>
          <p class="highlight">
            React is a popular <strong>JavaScript library</strong> for building
            user interfaces, especially single-page applications. It was
            developed by Facebook and helps create reusable UI components.
          </p>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>🌟 Key Features</h2>
          <ul>
            <li>
              🔄 <strong>Declarative:</strong> React makes it easy to create
              interactive UIs by describing how the UI should look.
            </li>
            <li>
              📦 <strong>Component-Based:</strong> Build encapsulated components
              that manage their own state.
            </li>
            <li>
              ⚡ <strong>Fast Rendering:</strong> Uses a virtual DOM to optimize
              updates efficiently.
            </li>
            <li>
              🔧 <strong>Reusable:</strong> Components can be reused and
              composed to build complex UIs.
            </li>
            <li>
              🛠️ <strong>Strong Ecosystem:</strong> Large community, rich
              tooling, and libraries.
            </li>
          </ul>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>💻 Installation Steps</h2>
          <p>Here are some common ways to set up React in your project:</p>

          <h3>
            1. Using <code>create-react-app</code> (Recommended)
          </h3>
          <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
            <code>{`npx create-react-app my-app
cd my-app
npm start`}</code>
          </pre>

          <h3>
            2. Using <code>npm</code> in an existing project
          </h3>
          <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
            <code>{`npm install react react-dom
// Then configure your build tool (e.g. Webpack, Vite)`}</code>
          </pre>

          <h3>3. Using CDN (for quick demos)</h3>
          <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
            <code>{`<!-- Include in HTML -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>`}</code>
          </pre>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>🚀 Basic React Example</h2>
          <p>
            This example shows a simple React component displaying a greeting:
          </p>
          <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
            <code>{`import React from 'react';

const Greeting = () => {
  return <h2>Hello, welcome to React!</h2>;
};

export default Greeting;`}</code>
          </pre>

          <p>Use it in your app:</p>
          <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
            <code>{`import React from 'react';
import Greeting from './Greeting';

const App = () => {
  return (
    <div>
      <Greeting />
    </div>
  );
};

export default App;`}</code>
          </pre>
        </section>
      </div>
      <div class="container">
        <h2>🌟 Key Features</h2>
        <ul>
          <li>
            <strong>Component-Based:</strong> Build encapsulated components that
            manage their own state.
          </li>
          <li>
            <strong>Virtual DOM:</strong> React updates only parts of the page
            that change, improving performance.
          </li>
          <li>
            <strong>JSX Syntax:</strong> Combines HTML with JavaScript (but it's
            optional).
          </li>
          <li>
            <strong>Unidirectional Data Flow:</strong> Makes code predictable
            and easier to debug.
          </li>
        </ul>

        <h2>✅ Benefits of Using React</h2>
        <ul>
          <li>Efficient and fast UI updates</li>
          <li>Large community and rich ecosystem</li>
          <li>Reusable components save time</li>
          <li>Easy integration with other libraries</li>
        </ul>

        <h2>📦 Prerequisites to Learn React</h2>
        <ul>
          <li>
            Good understanding of <code>HTML</code>, <code>CSS</code>, and{" "}
            <code>JavaScript</code>
          </li>
          <li>
            Familiarity with ES6+ JavaScript (like arrow functions, classes,
            imports/exports)
          </li>
          <li>Basic knowledge of DOM and browser behavior</li>
          <li>
            Optional: Understanding of build tools like <code>npm</code>,{" "}
            <code>Webpack</code>, and <code>Babel</code>
          </li>
        </ul>

        <h2>🚀 Use Cases</h2>
        <ul>
          <li>Single Page Applications (SPAs)</li>
          <li>Dynamic websites or dashboards</li>
          <li>Interactive UIs like forms, modals, etc.</li>
          <li>Cross-platform apps (using React Native)</li>
        </ul>

        <h2>🔗 Related Technologies</h2>
        <ul>
          <li>
            <strong>React Router:</strong> For routing in React apps
          </li>
          <li>
            <strong>Redux / Context API:</strong> For state management
          </li>
          <li>
            <strong>Next.js:</strong> Framework for server-side rendering with
            React
          </li>
        </ul>
      </div>
      <section style={{ marginTop: "2rem" }}>
        <h2>🔗 Useful Links</h2>
        <ul>
          <li>
            <a href="https://reactjs.org/" target="_blank" rel="noreferrer">
              Official React Website
            </a>
          </li>
          <li>
            <a
              href="https://reactjs.org/docs/getting-started.html"
              target="_blank"
              rel="noreferrer"
            >
              React Docs
            </a>
          </li>
          <li>
            <a
              href="https://create-react-app.dev/"
              target="_blank"
              rel="noreferrer"
            >
              Create React App
            </a>
          </li>
        </ul>
      </section>
    </>
  );
};
export default WhatIsReact;
