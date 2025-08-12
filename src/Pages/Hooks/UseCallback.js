import React, {
  useState,
  useCallback,
  useMemo,
  createContext,
  useContext
} from "react";

// ---------------- useCallback Example ----------------
const ChildButton = React.memo(({ onClick }) => {
  console.log("ChildButton rendered");
  return <button onClick={onClick}>Click Child Button</button>;
});

const UseCallbackExample = () => {
  const [count, setCount] = useState(0);

  // useCallback ensures this function is not recreated on every render
  const handleChildClick = useCallback(() => {
    alert("Child button clicked!");
  }, []);

  return (
    <section style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <h2>🔁 useCallback</h2>
      <p>
        <strong>useCallback</strong> returns a memoized version of a function.
        This is useful when passing callbacks to memoized child components to
        prevent unnecessary re-renders.
      </p>

      <p>
        <b>When to use:</b> When you have memoized children that depend on
        function props.
      </p>

      <p>Parent Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment Parent Count
      </button>
      <ChildButton onClick={handleChildClick} />

      <h4>Code Example:</h4>
      <pre
        style={{ background: "#f4f4f4", padding: "1rem", overflowX: "auto" }}
      >
        {`const handleChildClick = useCallback(() => {
  alert('Child button clicked!');
}, []);

<ChildButton onClick={handleChildClick} />`}
      </pre>
    </section>
  );
};

// ---------------- useMemo Example ----------------
const UseMemoExample = () => {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);

  const slowSquare = (n) => {
    console.log("Heavy calculation...");
    for (let i = 0; i < 1e8; i++) {} // simulate heavy work
    return n * n;
  };

  const squaredValue = useMemo(() => slowSquare(number), [number]);

  const themeStyles = {
    backgroundColor: dark ? "#333" : "#fff",
    color: dark ? "#fff" : "#000",
    padding: "1rem",
    marginTop: "1rem"
  };

  return (
    <section style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <h2>📦 useMemo</h2>
      <p>
        <strong>useMemo</strong> memoizes the result of an expensive
        calculation, recomputing it only when its dependencies change.
      </p>

      <p>
        <b>When to use:</b> Heavy calculations or derived values that don’t need
        recalculating every render.
      </p>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <button onClick={() => setDark((prev) => !prev)}>Toggle Theme</button>

      <div style={themeStyles}>
        <p>Squared Value: {squaredValue}</p>
      </div>

      <h4>Code Example:</h4>
      <pre
        style={{ background: "#f4f4f4", padding: "1rem", overflowX: "auto" }}
      >
        {`const squaredValue = useMemo(() => slowSquare(number), [number]);`}
      </pre>
    </section>
  );
};

// ---------------- useContext Example ----------------
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const ThemeToggler = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const style = {
    backgroundColor: theme === "light" ? "#eee" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "1rem",
    textAlign: "center"
  };
  return (
    <div style={style}>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

const UseContextExample = () => (
  <section style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
    <h2>🌍 useContext</h2>
    <p>
      <strong>useContext</strong> lets you access values from a context without
      passing props down manually.
    </p>

    <p>
      <b>When to use:</b> When multiple components need the same global data.
    </p>

    <ThemeProvider>
      <ThemeToggler />
    </ThemeProvider>

    <h4>Code Example:</h4>
    <pre style={{ background: "#f4f4f4", padding: "1rem", overflowX: "auto" }}>
      {`const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

const { theme, toggleTheme } = useContext(ThemeContext);`}
    </pre>
  </section>
);

// ---------------- Main Page ----------------
const ReactHooksStudy = () => {
  return (
    <div>
      <UseCallbackExample />
      <UseMemoExample />
      <UseContextExample />
    </div>
  );
};

export default ReactHooksStudy;
