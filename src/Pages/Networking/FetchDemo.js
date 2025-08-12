import React, { useEffect, useState } from "react";

const FetchDemo = () => {
  const [users, setUsers] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [postResponse, setPostResponse] = useState(null);
  const [error, setError] = useState(null);

  // GET request using fetch
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message));
  }, []);

  // POST request using fetch
  const handlePost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify({ ...newPost, userId: 1 })
    })
      .then((res) => {
        if (!res.ok) throw new Error(`POST failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setPostResponse(data);
        setNewPost({ title: "", body: "" });
      })
      .catch((err) => setError(err.message));
  };

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.6
      }}
    >
      <h1>Fetch API in React – Description and Examples</h1>

      <section>
        <h2>📌 What is the Fetch API?</h2>
        <p>
          The <code>fetch()</code> API is a native JavaScript feature for making
          HTTP requests in the browser. It's built into all modern browsers and
          returns a promise, allowing you to use <code>.then()</code> or{" "}
          <code>async/await</code> syntax.
        </p>
      </section>

      <section>
        <h2>💡 Why Use Fetch?</h2>
        <ul>
          <li>✅ No installation needed – it's built into the browser</li>
          <li>✅ Supports promise-based and async/await syntax</li>
          <li>✅ Useful for simple data fetching</li>
          <li>✅ Easy to integrate in functional components with useEffect</li>
          <li>✅ Lightweight and fast</li>
        </ul>
      </section>

      <section>
        <h2>✅ Example 1: GET Users</h2>
        {error && <p style={{ color: "red" }}>❌ Error: {error}</p>}
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
        <pre
          style={{ background: "#f4f4f4", padding: "1rem", marginTop: "1rem" }}
        >
          <code>
            {`useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => setUsers(data))
    .catch(err => console.error(err));
}, []);`}
          </code>
        </pre>
      </section>

      <section>
        <h2>✅ Example 2: POST New Post</h2>
        <input
          type="text"
          placeholder="Title"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          style={{ marginRight: "1rem" }}
        />
        <input
          type="text"
          placeholder="Body"
          value={newPost.body}
          onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
        />
        <br />
        <button style={{ marginTop: "1rem" }} onClick={handlePost}>
          Submit Post
        </button>

        {postResponse && (
          <div
            style={{
              backgroundColor: "#e6f7ff",
              padding: "1rem",
              marginTop: "1rem"
            }}
          >
            <h4>✅ Response:</h4>
            <pre>{JSON.stringify(postResponse, null, 2)}</pre>
          </div>
        )}

        <pre
          style={{ background: "#f4f4f4", padding: "1rem", marginTop: "1rem" }}
        >
          <code>
            {`fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: {
    'Content-type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Hello',
    body: 'World',
    userId: 1
  })
})
  .then(res => res.json())
  .then(data => console.log(data));`}
          </code>
        </pre>
      </section>

      <section>
        <h2>📘 When to Use Fetch</h2>
        <ul>
          <li>🔹 For quick data fetching without installing Axios</li>
          <li>🔹 In small apps where you don’t need interceptors</li>
          <li>
            🔹 When you want full manual control over headers, status, and
            response handling
          </li>
          <li>🔹 For JAMstack or serverless projects</li>
          <li>🔹 When minimizing bundle size is a priority</li>
        </ul>
      </section>
    </div>
  );
};

export default FetchDemo;
