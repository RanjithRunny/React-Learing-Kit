import React from "react";

const ReactHooksGuide = () => {
  return (
    <div className="container">
      <h1>React Hooks - Concepts & Code Examples</h1>

      <div className="hook" id="useState">
        <h2>useState</h2>
        <p>Manage local component state.</p>
        <pre>
          <code>{`const [count, setCount] = useState(0);

return (
  <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>
);`}</code>
        </pre>
      </div>

      <div className="hook" id="useEffect">
        <h2>useEffect</h2>
        <p>Perform side effects like API calls.</p>
        <pre>
          <code>{`useEffect(() => {
  fetchData();
}, []);`}</code>
        </pre>
      </div>

      <div className="hook" id="useContext">
        <h2>useContext</h2>
        <p>Consume a context value.</p>
        <pre>
          <code>{`const theme = useContext(ThemeContext);

return <div className={theme}>Hello</div>;`}</code>
        </pre>
      </div>

      <div className="hook" id="useRef">
        <h2>useRef</h2>
        <p>Access or persist a mutable value.</p>
        <pre>
          <code>{`const inputRef = useRef();

const focusInput = () => {
  inputRef.current.focus();
};`}</code>
        </pre>
      </div>

      <div className="hook" id="useReducer">
        <h2>useReducer</h2>
        <p>Use for complex state logic.</p>
        <pre>
          <code>{`const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });`}</code>
        </pre>
      </div>

      <div className="hook" id="useMemo">
        <h2>useMemo</h2>
        <p>Memoize an expensive calculation.</p>
        <pre>
          <code>{`const expensiveValue = useMemo(() => compute(a, b), [a, b]);`}</code>
        </pre>
      </div>

      <div className="hook" id="useCallback">
        <h2>useCallback</h2>
        <p>Memoize a function reference.</p>
        <pre>
          <code>{`const memoizedFn = useCallback(() => {
  doSomething();
}, [dependency]);`}</code>
        </pre>
      </div>

      <div className="hook" id="useLayoutEffect">
        <h2>useLayoutEffect</h2>
        <p>Run sync effect after DOM changes.</p>
        <pre>
          <code>{`useLayoutEffect(() => {
  // Measure DOM here
}, []);`}</code>
        </pre>
      </div>

      <div className="hook" id="useImperativeHandle">
        <h2>useImperativeHandle</h2>
        <p>Expose custom methods from a child to parent.</p>
        <pre>
          <code>{`useImperativeHandle(ref, () => ({
  focus: () => inputRef.current.focus()
}));`}</code>
        </pre>
      </div>

      <div className="hook" id="useDebugValue">
        <h2>useDebugValue</h2>
        <p>Label custom hooks for DevTools.</p>
        <pre>
          <code>{`useDebugValue(isOnline ? 'Online' : 'Offline');`}</code>
        </pre>
      </div>

      <div className="hook" id="useId">
        <h2>useId</h2>
        <p>Generate a unique ID (SSR-friendly).</p>
        <pre>
          <code>{`const id = useId();
return <input id={id} />;`}</code>
        </pre>
      </div>

      <div className="hook" id="useTransition">
        <h2>useTransition</h2>
        <p>Mark state updates as non-urgent.</p>
        <pre>
          <code>{`const [isPending, startTransition] = useTransition();

startTransition(() => {
  setInputValue(newValue);
});`}</code>
        </pre>
      </div>

      <div className="hook" id="useDeferredValue">
        <h2>useDeferredValue</h2>
        <p>Defer rendering non-urgent updates.</p>
        <pre>
          <code>{`const deferredInput = useDeferredValue(input);`}</code>
        </pre>
      </div>

      <div className="hook" id="useSyncExternalStore">
        <h2>useSyncExternalStore</h2>
        <p>Subscribe to external stores (concurrent-safe).</p>
        <pre>
          <code>{`const state = useSyncExternalStore(subscribe, getSnapshot);`}</code>
        </pre>
      </div>

      <div className="hook" id="useInsertionEffect">
        <h2>useInsertionEffect</h2>
        <p>Inject styles before layout effects.</p>
        <pre>
          <code>{`useInsertionEffect(() => {
  insertStyles();
}, []);`}</code>
        </pre>
      </div>
    </div>
  );
};

export default ReactHooksGuide;
