# Algo-Motion Lab 🧪

**Algo-Motion Lab** is a student-friendly, interactive web application that merges two powerful concepts: **GSAP web animations** and **Sorting Algorithm Visualizations**. 

Built entirely with Vanilla JavaScript and Vite, this project serves as a practical sandbox for understanding how the DOM behaves under the hood, how animations are sequenced, and how classic computer science algorithms step through data.

---

## 🚀 Why is this project useful?

1. **Bridging the Gap:** Most tutorials teach UI animations and algorithms in isolation. This lab proves that DOM manipulation is the bridge between them.
2. **Algorithm Intuition:** Reading `O(n²)` in a textbook is boring. Watching bars turn red (swapping) and green (sorted) builds an intuitive understanding of time complexity.
3. **Vanilla JS Mastery:** No React, no Vue. Just raw DOM APIs, modular JavaScript (ES Modules), and direct state management.
4. **GSAP Best Practices:** Learn how to use `gsap.timeline()`, `ScrollTrigger`, and `stagger` in a real-world layout.

---

## 🛠️ How It Works

The project is split into three distinct sections, controlled by three separate JavaScript modules initialized in `src/main.js`.

### 1. Motion Lab (GSAP + DOM)
*   **Split-Text Animation:** The hero title is dynamically split into individual `<span>` elements and animated using `gsap.from()` with a `stagger` effect.
*   **ScrollTrigger:** As you scroll down, the section headings, cards, and the dashboard fade and slide in. This is powered by GSAP's `ScrollTrigger` plugin.
*   **Custom Cursor & Counter:** A custom circle tracks your mouse using `requestAnimationFrame`. A counter animates from 0 to 1500 using `IntersectionObserver` (so it only triggers when you actually look at it).
*   **DOM Manipulation:** Clicking "+ Add a Card" literally creates a new DOM element, appends it, and applies a CSS class to trigger a pure-CSS transition animation.

### 2. Algo-Viz (Sorting Visualizer)
*   **State Management:** A single `SortingVisualizer` class holds the array data, the current algorithm, the swap/comparison counts, and the animation speed.
*   **The Algorithms:** Bubble, Selection, and Insertion sort are written as `async` functions. They share two helper functions:
    *   `compare(i, j)`: Highlights two bars in orange, increments the comparison counter, and waits.
    *   `swap(i, j)`: Swaps the data in the array, turns the bars red, uses GSAP to animate their height, and waits.
*   **Cancellation Token:** If you click "Reset" or "New Array" while a sort is running, a `runToken` increments. The `async` loops check this token and throw a `"Cancelled"` error, safely aborting the sort without crashing the browser.
*   **Speed Control:** The delay between steps is dynamically calculated based on the slider input. Higher slider value = lower delay (faster sorting).

### 3. Learn (Cheat Sheet)
*   A simple layout providing a quick reference for the GSAP methods and algorithm complexities used in the app.

---

## 📂 Project Structure

```text
algo-motion-lab/
│
├── index.html                  # The main layout and structure
├── package.json                # Dependencies (GSAP, Vite)
├── README.md                   # This file!
│
└── src/
    ├── main.js                 # The entry point. Wires everything together.
    │
    ├── styles/
    │   ├── main.css            # Global layout, variables, typography, colors
    │   ├── animations.css      # Keyframes and pure-CSS transitions
    │   └── algo-viz.css        # Specific styles for the sorting dashboard
    │
    └── scripts/
        ├── gsap-animations.js  # All GSAP timelines, scroll triggers, and tweens
        ├── dom-manipulation.js # Counter logic, custom cursor, and "Add Card" button
        └── sorting/
            └── visualizer.js   # The SortingVisualizer class (logic + animation)