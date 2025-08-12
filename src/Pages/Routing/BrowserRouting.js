// BrowserRoutingStudy.jsx
import React from "react";

const BrowserRoutingStudy = () => {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>🌐 React Browser Routing</h1>

      <p>
        <strong>Browser Routing</strong> in React uses the HTML5{" "}
        <code>history API</code> to manage navigation in single-page
        applications (SPA). It allows clean, user-friendly URLs without the
        <code>#</code> symbol and is used with{" "}
        <code>&lt;BrowserRouter&gt;</code> from React Router.
      </p>

      <h2>📦 Install React Router</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`npm install react-router-dom`}
      </pre>

      <h2>⚙️ What is BrowserRouter?</h2>
      <p>
        <code>&lt;BrowserRouter&gt;</code> provides navigation and routing using
        the browser’s history object. It enables deep linking and clean URLs
        (e.g., <code>/about</code>, <code>/contact</code>).
      </p>

      <h2>🔧 Basic Example</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
        {`import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <h2>Home Page</h2>;
const About = () => <h2>About Page</h2>;
const Contact = () => <h2>Contact Page</h2>;

const App = () => (
  <BrowserRouter>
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
  </BrowserRouter>
);

export default App;`}
      </pre>

      <h2>📍 URL Behavior</h2>
      <p>
        With <code>BrowserRouter</code>, your URLs look like this:
      </p>
      <ul>
        <li>
          <code>http://localhost:3000/</code> → Home
        </li>
        <li>
          <code>http://localhost:3000/about</code> → About
        </li>
        <li>
          <code>http://localhost:3000/contact</code> → Contact
        </li>
      </ul>

      <h2>🚀 Deploying with BrowserRouter</h2>
      <p>
        Since the URLs don’t include <code>#</code>, your server needs to be
        configured to always serve
        <code>index.html</code> for all routes. For example:
      </p>
      <ul>
        <li>
          ✅ <strong>Netlify:</strong> Add a <code>_redirects</code> file with{" "}
          <code>/* /index.html 200</code>
        </li>
        <li>
          ✅ <strong>Vercel:</strong> No extra config needed
        </li>
        <li>
          ⚠️ <strong>GitHub Pages:</strong> Use <code>HashRouter</code> instead
        </li>
      </ul>

      <h2>📘 When to Use BrowserRouter</h2>
      <ul>
        <li>
          You're deploying to a server that supports dynamic routing (like
          Vercel, Netlify, etc.).
        </li>
        <li>
          You want clean, modern URLs (without <code>#</code>).
        </li>
        <li>
          You need full support for the history API (back/forward buttons).
        </li>
      </ul>

      <h2>⚠️ Limitations</h2>
      <ul>
        <li>
          Not suitable for static file servers unless they handle routing
          correctly.
        </li>
        <li>
          Requires server configuration for deep links to work after page
          refreshes.
        </li>
      </ul>

      <h2>🧾 Summary</h2>
      <ul>
        <li>
          <code>BrowserRouter</code> gives clean URLs using the HTML5 history
          API.
        </li>
        <li>Great for production if your host supports SPA routing.</li>
        <li>Needs fallback routing setup when deploying.</li>
      </ul>
    </div>
  );
};

export default BrowserRoutingStudy;
