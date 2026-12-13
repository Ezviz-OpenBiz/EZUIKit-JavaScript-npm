import React, { lazy, Suspense, useState } from "react";
import ReactDOM from "react-dom/client";
import Player from "./Player";
import ThemePlayer from "./ThemePlayer";

const ImportPlayer = lazy(() => import("./ImportPlayer"));
const App = () => {
  const [tab, setTab] = useState<"ezuikit" | "theme" | "import">("ezuikit");

  return (
    <>
      <div className="tabs">
        <button disabled={tab === "ezuikit"} onClick={() => setTab("ezuikit")}>
          ezuikit-js
        </button>
        <button disabled={tab === "theme"} onClick={() => setTab("theme")}>
          @ezuikit/player-theme
        </button>
        <button disabled={tab === "import"} onClick={() => setTab("import")}>
          ezuikit.js import
        </button>
      </div>
      {tab === "ezuikit" ? (
        <Player />
      ) : tab === "theme" ? (
        <ThemePlayer />
      ) : (
        <Suspense fallback={<p>Loading...</p>}>
          <ImportPlayer />
        </Suspense>
      )}
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <App />
);
