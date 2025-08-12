// HashRoutingStudy.jsx
import React from "react";

const HashRoutingStudy = () => {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>🔗 React Hash Routing</h1>

      <p>
        <strong>Hash Routing</strong> is a type of client-side routing in React
        that uses the
        <code> # </code> symbol in the URL to manage navigation between views.
        It's helpful when you're deploying to static file hosts like GitHub
        Pages, which don't support server-side routing.
      </p>

      <h2>📦 Install React Router</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`npm install react-router-dom`}
      </pre>

      <h2>🚦 What is HashRouter?</h2>
      <p>
        React Router provides a <code>&lt;HashRouter&gt;</code> component which
        handles routing using the hash portion of the URL (the part after{" "}
        <code>#</code>).
      </p>

      <h2>🧱 Basic Example</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <h2>Home Page</h2>;
const About = () => <h2>About Page</h2>;
const Contact = () => <h2>Contact Page</h2>;

const App = () => (
  <HashRouter>
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> | 
      <Link to="/contact">Contact</Link>
    </nav>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  </HashRouter>
);

export default App;`}
      </pre>

      <h2>🔍 URL Behavior</h2>
      <p>When you navigate, your browser's address bar will look like:</p>
      <ul>
        <li>
          <code>http://localhost:3000/#/</code> → Home
        </li>
        <li>
          <code>http://localhost:3000/#/about</code> → About
        </li>
        <li>
          <code>http://localhost:3000/#/contact</code> → Contact
        </li>
      </ul>

      <h2>📘 When to Use HashRouter</h2>
      <ul>
        <li>
          You're deploying to static file hosts (e.g., GitHub Pages, Netlify
          without redirects).
        </li>
        <li>You don't want to configure server-side route handling.</li>
        <li>You want a quick, easy routing solution.</li>
      </ul>

      <h2>⚠️ Limitations</h2>
      <ul>
        <li>Not SEO-friendly (search engines may ignore hash-based URLs).</li>
        <li>Less clean URLs compared to BrowserRouter.</li>
      </ul>

      <h2>🧾 Summary</h2>
      <ul>
        <li>
          Use <code>HashRouter</code> for static hosting where server routes
          aren’t available.
        </li>
        <li>It's a plug-and-play router for small React apps.</li>
        <li>Always test your routes on the deployed domain.</li>
      </ul>
    </div>
  );
};

export default HashRoutingStudy;
