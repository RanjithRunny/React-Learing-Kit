import React from "react";

const FetchVsAxiosComparison = () => {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "2rem" }}>
      <h1>🆚 Fetch vs Axios in React</h1>

      <section>
        <h2>1. 🧠 Basic Concept</h2>
        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Aspect</th>
              <th>
                <code>fetch()</code>
              </th>
              <th>
                <code>axios</code>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Definition</td>
              <td>Native browser API for HTTP requests</td>
              <td>Promise-based HTTP client library</td>
            </tr>
            <tr>
              <td>Installation</td>
              <td>Built-in, no need to install</td>
              <td>
                Requires: <code>npm install axios</code>
              </td>
            </tr>
            <tr>
              <td>Returns</td>
              <td>
                Only rejects on network failure; needs manual error handling
              </td>
              <td>Rejects on HTTP errors (e.g., 404, 500) automatically</td>
            </tr>
            <tr>
              <td>JSON Parsing</td>
              <td>
                Manual: <code>res.json()</code>
              </td>
              <td>Automatic: response is already parsed</td>
            </tr>
            <tr>
              <td>Interceptors</td>
              <td>❌ Not available</td>
              <td>✅ Supported for request/response</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>2. 🧪 Syntax Comparison (GET Request)</h2>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <h3>
              <code>fetch()</code>
            </h3>
            <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
              <code>
                {`fetch('https://api.example.com/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));`}
              </code>
            </pre>
          </div>

          <div style={{ flex: 1 }}>
            <h3>
              <code>axios</code>
            </h3>
            <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
              <code>
                {`axios.get('https://api.example.com/data')
  .then(res => console.log(res.data))
  .catch(err => console.error(err));`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>3. 📝 Syntax Comparison (POST Request)</h2>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <h3>
              <code>fetch()</code>
            </h3>
            <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
              <code>
                {`fetch('https://api.example.com/posts', {
  method: 'POST',
  headers: {
    'Content-type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Hello',
    body: 'World'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));`}
              </code>
            </pre>
          </div>

          <div style={{ flex: 1 }}>
            <h3>
              <code>axios</code>
            </h3>
            <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
              <code>
                {`axios.post('https://api.example.com/posts', {
  title: 'Hello',
  body: 'World'
})
  .then(res => console.log(res.data));`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>4. ✅ When to Use</h2>
        <ul>
          <li>
            <strong>
              Use <code>fetch()</code> if:
            </strong>{" "}
            you want a minimal, dependency-free option for basic API calls.
          </li>
          <li>
            <strong>
              Use <code>axios</code> if:
            </strong>{" "}
            you need interceptors, auto JSON parsing, better error handling, or
            advanced config.
          </li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>5. 🧾 Summary</h2>
        <p>
          <code>fetch()</code> is great for simplicity and browser-native
          support, while <code>axios</code> shines in more complex use cases
          requiring streamlined syntax, interceptors, and automatic error
          handling.
        </p>
      </section>
    </div>
  );
};

export default FetchVsAxiosComparison;
