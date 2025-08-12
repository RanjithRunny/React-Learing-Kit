import React from "react";

const HOCDemo = () => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "2rem",
        lineHeight: 1.6
      }}
    >
      <h1>🧱 Higher-Order Components (HOC) in React</h1>

      <section>
        <h2>🔍 What is a HOC?</h2>
        <p>
          A <strong>Higher-Order Component (HOC)</strong> is a function that
          takes a component and returns a new component with additional props,
          logic, or behavior.
        </p>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>{`const EnhancedComponent = withSomething(WrappedComponent);`}</code>
        </pre>
        <p>
          HOCs are used to share common logic between components without
          repeating code or using render props.
        </p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🎯 Real-World Use Cases</h2>
        <ul>
          <li>✅ Authentication wrapper (e.g. redirect if not logged in)</li>
          <li>🔁 Reusable logic like data fetching or pagination</li>
          <li>🎯 Inject props (e.g. theme, permissions, location)</li>
          <li>🧪 Component logging or analytics</li>
          <li>🧩 Code splitting or lazy loading</li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>⚙️ Basic Example</h2>
        <p>Here’s a simple HOC that logs when a component mounts:</p>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>
            {`// withLogger.js
import React, { useEffect } from 'react';

const withLogger = (WrappedComponent) => {
  return (props) => {
    useEffect(() => {
      console.log(\`[HOC] Mounted: \${WrappedComponent.name}\`);
    }, []);
    
    return <WrappedComponent {...props} />;
  };
};

export default withLogger;`}
          </code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🚀 Using the HOC</h2>
        <p>Wrap your component when exporting it:</p>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>
            {`// MyComponent.jsx
import React from 'react';
import withLogger from './withLogger';

const MyComponent = () => {
  return <div>Hello from MyComponent</div>;
};

export default withLogger(MyComponent);`}
          </code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🧠 Key Notes About HOCs</h2>
        <ul>
          <li>📦 They don't modify the original component — they wrap it.</li>
          <li>
            🎁 Props are passed through transparently using{" "}
            <code>{`{...props}`}</code>.
          </li>
          <li>
            ⚠️ HOCs can cause props conflicts if not carefully structured.
          </li>
          <li>
            🧪 Great for logic reuse, but use <code>Hooks</code> for simpler
            cases in modern React.
          </li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>📊 Comparison: HOC vs Hook</h2>
        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Aspect</th>
              <th>HOC</th>
              <th>Hook</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Concept</td>
              <td>Wraps component to inject logic</td>
              <td>Reuses logic inside functional component</td>
            </tr>
            <tr>
              <td>Syntax</td>
              <td>
                <code>withSomething(Component)</code>
              </td>
              <td>
                <code>useSomething()</code>
              </td>
            </tr>
            <tr>
              <td>Preferred For</td>
              <td>Cross-cutting concerns</td>
              <td>Most modern logic reuse</td>
            </tr>
            <tr>
              <td>Boilerplate</td>
              <td>More verbose</td>
              <td>Cleaner & simpler</td>
            </tr>
            <tr>
              <td>React Version</td>
              <td>Used more in class components</td>
              <td>Preferred in function components (Hooks)</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default HOCDemo;
