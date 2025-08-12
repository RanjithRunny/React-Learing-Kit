import axios from "axios";
import React, { useEffect, useState } from "react";

const AxiosDemo = () => {
  const [users, setUsers] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [postResponse, setPostResponse] = useState(null);
  const [error, setError] = useState(null);

  // GET Request Example
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(res.data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchUsers();
  }, []);

  // POST Request Example
  const handlePost = async () => {
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          ...newPost,
          userId: 1
        }
      );
      setPostResponse(res.data);
      setNewPost({ title: "", body: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.6
      }}
    >
      <h1>Axios in React – Description and Examples</h1>

      <section>
        <h2>📌 What is Axios?</h2>
        <p>
          Axios is a promise-based HTTP client used to make requests to external
          APIs. It is widely used in React applications for fetching and sending
          data, due to its simplicity and powerful features.
        </p>
      </section>

      <section>
        <h2>💡 Why Use Axios?</h2>
        <ul>
          <li>✅ Clean and concise syntax</li>
          <li>✅ Built-in JSON parsing</li>
          <li>✅ Supports interceptors and custom headers</li>
          <li>✅ Works well with async/await</li>
          <li>
            ✅ Better error handling than <code>fetch()</code>
          </li>
        </ul>
      </section>

      <section>
        <h2>⚙️ Installation</h2>
        <pre style={{ background: "#eee", padding: "1rem" }}>
          <code>npm install axios</code>
        </pre>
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
  axios.get('https://jsonplaceholder.typicode.com/users')
    .then(response => setUsers(response.data))
    .catch(error => console.error(error));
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
            {`axios.post('https://jsonplaceholder.typicode.com/posts', {
  title: 'New Post',
  body: 'Post content here',
  userId: 1
})
.then(response => console.log(response.data))
.catch(error => console.error(error));`}
          </code>
        </pre>
      </section>

      <section>
        <h2>📘 When to Use Axios</h2>
        <ul>
          <li>📡 To fetch data from an external API</li>
          <li>🛠 To send form data to a backend server</li>
          <li>🔐 To manage token-based authentication (with interceptors)</li>
          <li>🔁 To reuse a configured Axios instance across your app</li>
          <li>📈 To track request/response status or progress</li>
        </ul>
      </section>
    </div>
  );
};

export default AxiosDemo;
