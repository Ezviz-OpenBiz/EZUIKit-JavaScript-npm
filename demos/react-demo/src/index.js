import React, { Suspense, useState } from "react";
import ReactDOM from "react-dom";
import "./index.css";
import Player from "./Player";
// import UmdPlayer from './Umd'
// import Player from "./PlayerClass";

const ImportPlayer = React.lazy(() => import("./ImportPlayer"));

const App = () => {
  const [showImportExample, setShowImportExample] = useState(false);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-eyebrow">EZVIZ · EZUIKit</p>
          <h1>播放器示例</h1>
          <p className="app-description">选择一种集成方式开始体验</p>
        </div>
        <nav className="demo-tabs" aria-label="播放器集成方式">
          <button
            aria-pressed={!showImportExample}
            className={`demo-tab${showImportExample ? "" : " is-active"}`}
            onClick={() => setShowImportExample(false)}
            type="button"
          >
            ezuikit-js
          </button>
          <button
            aria-pressed={showImportExample}
            className={`demo-tab${showImportExample ? " is-active" : ""}`}
            onClick={() => setShowImportExample(true)}
            type="button"
          >
            ezuikit.js import
          </button>
        </nav>
      </header>
      <main className="app-content">
        <Suspense
          fallback={
            <div className="loading-state" role="status">
              正在加载播放器示例…
            </div>
          }
        >
          {showImportExample ? <ImportPlayer /> : <Player />}
        </Suspense>
      </main>
    </div>
  );
};

ReactDOM.render(
    <App />,
  document.getElementById("root")
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
