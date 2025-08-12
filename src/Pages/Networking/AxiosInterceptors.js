import React from "react";

const AxiosInterceptorsExplanation = () => {
  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
        lineHeight: 1.6
      }}
    >
      <h1>🔐 Axios Interceptors in React</h1>

      <section>
        <h2>💡 What Are Interceptors?</h2>
        <p>
          <strong>Interceptors</strong> in Axios let you run custom logic:
        </p>
        <ul>
          <li>
            🧪 <strong>Before</strong> a request is sent
          </li>
          <li>
            📬 <strong>After</strong> a response is received
          </li>
        </ul>
        <p>
          They're useful for attaching tokens, handling errors globally,
          logging, and more.
        </p>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>⚙️ Basic Setup</h2>
        <p>Here’s how to create a custom Axios instance with interceptors:</p>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>
            {`// api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com',
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = \`Bearer \${token}\`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('🔒 Unauthorized! Redirecting to login...');
    }
    return Promise.reject(error);
  }
);

export default api;`}
          </code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🚀 Using It in Components</h2>
        <p>Import your custom Axios instance like this:</p>
        <pre style={{ background: "#f4f4f4", padding: "1rem" }}>
          <code>
            {`// In a component
import React, { useEffect, useState } from 'react';
import api from './api'; // axios instance with interceptors

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/users')
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;`}
          </code>
        </pre>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>🧠 Common Use Cases</h2>
        <ul>
          <li>🔐 Attach auth tokens to every request</li>
          <li>🔄 Retry failed requests automatically</li>
          <li>📢 Global error notifications (e.g., Toast)</li>
          <li>📊 Log requests/responses for debugging</li>
          <li>📍 Redirect to login on 401/403 responses</li>
        </ul>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>📊 Interceptors Summary Table</h2>
        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead>
            <tr>
              <th>Interceptor Type</th>
              <th>Purpose</th>
              <th>Example Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Request</td>
              <td>Modify or add headers before request is sent</td>
              <td>Add auth token</td>
            </tr>
            <tr>
              <td>Response</td>
              <td>Inspect or transform server response</td>
              <td>Redirect on 401 error</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AxiosInterceptorsExplanation;
