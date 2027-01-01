import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "lenis/dist/lenis.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/caveat/latin-600.css";
import "./index.css";
import "./App.css";
import "./desk.css";
import "./book.css";
import "./studio.css";
import "./assistant.css";
import "./experience.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = <App pathname={window.location.pathname} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
