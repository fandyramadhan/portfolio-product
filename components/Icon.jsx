// Inline SVG icons (Font Awesome 6 free set), replacing the render-blocking
// Font Awesome CDN stylesheet. Deep imports keep only these icons in the bundle.
// Keys match the `icon` strings in data/content.js.
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons/faMagnifyingGlass";
import { faDiagramProject } from "@fortawesome/free-solid-svg-icons/faDiagramProject";
import { faPenNib } from "@fortawesome/free-solid-svg-icons/faPenNib";
import { faRocket } from "@fortawesome/free-solid-svg-icons/faRocket";
import { faBolt } from "@fortawesome/free-solid-svg-icons/faBolt";
import { faN } from "@fortawesome/free-solid-svg-icons/faN";
import { faWind } from "@fortawesome/free-solid-svg-icons/faWind";
import { faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons/faWandMagicSparkles";
import { faBookOpen } from "@fortawesome/free-solid-svg-icons/faBookOpen";
import { faFigma } from "@fortawesome/free-brands-svg-icons/faFigma";
import { faReact } from "@fortawesome/free-brands-svg-icons/faReact";
import { faJs } from "@fortawesome/free-brands-svg-icons/faJs";

const ICONS = {
  "fa-solid fa-magnifying-glass": faMagnifyingGlass,
  "fa-solid fa-diagram-project": faDiagramProject,
  "fa-solid fa-pen-nib": faPenNib,
  "fa-solid fa-rocket": faRocket,
  "fa-solid fa-bolt": faBolt,
  "fa-solid fa-n": faN,
  "fa-solid fa-wind": faWind,
  "fa-solid fa-wand-magic-sparkles": faWandMagicSparkles,
  "fa-solid fa-book-open": faBookOpen,
  "fa-brands fa-figma": faFigma,
  "fa-brands fa-react": faReact,
  "fa-brands fa-js": faJs,
};

export default function Icon({ name, className = "" }) {
  const def = ICONS[name];
  if (!def) return null;
  const [w, h, , , path] = def.icon;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={`${(w / h).toFixed(4)}em`}
      height="1em"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ overflow: "visible", verticalAlign: "-0.125em" }}>
      <path d={Array.isArray(path) ? path.join(" ") : path} />
    </svg>
  );
}
