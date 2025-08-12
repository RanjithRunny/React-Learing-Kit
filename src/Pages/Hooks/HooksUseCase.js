import React, { Component } from "react";

export default function HookUseCase() {
  return (
    <div>
      <h1>React Hooks - Detailed Descriptions & Use Cases</h1>
      <table className="react-hooks-table">
        <thead>
          <tr>
            <th>Hook</th>
            <th>Description</th>
            <th>Use Case 1</th>
            <th>Use Case 2</th>
            <th>Use Case 3</th>
            <th>Use Case 4</th>
            <th>Use Case 5</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>useState</td>
            <td>
              Allows functional components to hold local state. It returns the
              current state and a function to update it. Best used for toggles,
              counters, and form inputs where state logic is simple and
              isolated.
            </td>
            <td>Manage form input values.</td>
            <td>Create toggle buttons (e.g., show/hide password).</td>
            <td>Track simple counters.</td>
            <td>Toggle dropdowns, modals, and UI elements.</td>
            <td>Manage checkbox/radio selections.</td>
          </tr>

          <tr>
            <td>useEffect</td>
            <td>
              Performs side effects in function components like data fetching,
              subscriptions, and DOM updates. Replaces lifecycle methods like
              componentDidMount and componentDidUpdate.
            </td>
            <td>Fetch API data on component mount.</td>
            <td>Set up and clean up event listeners.</td>
            <td>Update the document title dynamically.</td>
            <td>Listen to window resize or scroll events.</td>
            <td>Sync state with localStorage.</td>
          </tr>

          <tr>
            <td>useContext</td>
            <td>
              Access context values directly without using a Consumer component.
              Useful for theming, language localization, or authentication state
              management.
            </td>
            <td>Toggle light/dark mode across app.</td>
            <td>Read current logged-in user details.</td>
            <td>Switch app language based on locale.</td>
            <td>Access global notification preferences.</td>
            <td>Share color or font settings across layout.</td>
          </tr>

          <tr>
            <td>useRef</td>
            <td>
              Holds a mutable reference that persists between renders. Commonly
              used to access DOM elements or hold values that don’t require
              re-rendering.
            </td>
            <td>Focus an input field programmatically.</td>
            <td>Track previous state or prop values.</td>
            <td>Access DOM for scroll or animation control.</td>
            <td>Store timeout/interval IDs safely.</td>
            <td>Hold mutable flag (e.g., hasSubmitted).</td>
          </tr>

          <tr>
            <td>useReducer</td>
            <td>
              Handles complex state logic using a reducer pattern. Useful for
              multiple related states or when next state depends on previous
              one.
            </td>
            <td>Manage wizard/multistep form data.</td>
            <td>Implement undo/redo feature.</td>
            <td>Centralize form validation logic.</td>
            <td>Manage multiple state branches cleanly.</td>
            <td>Model state machines for UI flows.</td>
          </tr>

          <tr>
            <td>useMemo</td>
            <td>
              Memoizes expensive calculations and avoids recalculating on every
              render unless dependencies change. Helps optimize performance.
            </td>
            <td>Filter or sort large lists.</td>
            <td>Perform heavy math operations only once.</td>
            <td>Reduce unnecessary computation in render.</td>
            <td>Generate derived data from props/state.</td>
            <td>Preserve value equality between renders.</td>
          </tr>

          <tr>
            <td>useCallback</td>
            <td>
              Memoizes function definitions so they remain stable unless
              dependencies change. Ideal for passing stable handlers to child
              components.
            </td>
            <td>Prevent unnecessary re-renders of children.</td>
            <td>Keep same function reference for dependencies.</td>
            <td>Handle user events in list items.</td>
            <td>Pass functions to useEffect properly.</td>
            <td>Improve performance of large components.</td>
          </tr>

          <tr>
            <td>useLayoutEffect</td>
            <td>
              Runs synchronously after DOM mutations, but before painting. Use
              when you need to read layout or apply immediate DOM changes.
            </td>
            <td>Measure element dimensions before paint.</td>
            <td>Fix layout glitches before render flicker.</td>
            <td>Scroll to an element on mount.</td>
            <td>Sync animations with layout shifts.</td>
            <td>Force scroll position restoration on nav.</td>
          </tr>

          <tr>
            <td>useImperativeHandle</td>
            <td>
              Customizes the instance value exposed to parent components using
              ref. Used with forwardRef to define controlled child behaviors.
            </td>
            <td>Trigger focus from parent component.</td>
            <td>Allow parent to reset child form field.</td>
            <td>Provide method like scrollIntoView() from child.</td>
            <td>Expose internal state from a child.</td>
            <td>Build reusable input components with ref APIs.</td>
          </tr>

          <tr>
            <td>useDebugValue</td>
            <td>
              Used inside custom hooks to label or visualize their current state
              in React DevTools. Only useful during development.
            </td>
            <td>Label current value of a hook.</td>
            <td>Show status like "idle", "loading", etc.</td>
            <td>Debug derived state.</td>
            <td>Display memoized output.</td>
            <td>Trace hook evaluation output in DevTools.</td>
          </tr>

          <tr>
            <td>useId</td>
            <td>
              Generates a unique, SSR-safe ID. Prevents hydration mismatches.
              Primarily for accessibility attributes like label/input pairing.
            </td>
            <td>Link label to input using for/id.</td>
            <td>Set unique aria-describedby attributes.</td>
            <td>Ensure stable ID across renders.</td>
            <td>Support form groups with shared components.</td>
            <td>Prevent collisions in reusable components.</td>
          </tr>

          <tr>
            <td>useTransition</td>
            <td>
              Marks updates as non-urgent. Improves user experience when
              deferring heavy renders during typing or searching.
            </td>
            <td>Keep search box responsive.</td>
            <td>Defer expensive filtering or sorting.</td>
            <td>Throttle dashboard re-rendering.</td>
            <td>Improve responsiveness on large tables.</td>
            <td>Render visual indicators while loading.</td>
          </tr>

          <tr>
            <td>useDeferredValue</td>
            <td>
              Delays value updates to allow React to prioritize urgent updates.
              Useful to balance responsiveness and rendering.
            </td>
            <td>Delay rendering search results while typing.</td>
            <td>Defer computation of heavy lists.</td>
            <td>Allow fast UI feedback during heavy loads.</td>
            <td>Improve perceived performance of filters.</td>
            <td>Render text immediately and update charts later.</td>
          </tr>

          <tr>
            <td>useSyncExternalStore</td>
            <td>
              Safely subscribes to external store (like Redux) in concurrent
              mode. Ensures consistent data across renders.
            </td>
            <td>Subscribe to external state managers (Redux/Zustand).</td>
            <td>Read values from native APIs like video state.</td>
            <td>Track browser tab focus or page visibility.</td>
            <td>Sync state from WebSocket servers.</td>
            <td>Track values from global services or stores.</td>
          </tr>

          <tr>
            <td>useInsertionEffect</td>
            <td>
              Runs before layout calculations, allowing styles to be injected
              without visual shifts. Especially useful in styling libraries.
            </td>
            <td>Inject dynamic styles via styled-components.</td>
            <td>Avoid layout shift on theme change.</td>
            <td>Sync design tokens before rendering.</td>
            <td>Prevent content flicker on SSR rehydration.</td>
            <td>Control third-party styles before layout.</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
