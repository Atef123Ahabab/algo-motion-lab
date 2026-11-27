import "./styles/main.css";
import "./styles/animations.css";
import "./styles/algo-viz.css";
import { initGSAPAnimations } from "./scripts/gsap-animations.js";
import { initDOMFeatures } from "./scripts/dom-manipulation.js";
import { initSortingVisualizer } from "./scripts/sorting/visualizer.js";

document.addEventListener("DOMContentLoaded", () => {
  initGSAPAnimations();
  initDOMFeatures();
  initSortingVisualizer();
});