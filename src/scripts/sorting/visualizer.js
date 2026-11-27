import { gsap } from "gsap";

const ALGORITHM_DETAILS = {
  bubble: { title: "Bubble Sort", description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
  selection: { title: "Selection Sort", description: "Divides the list into sorted and unsorted parts. Repeatedly selects the smallest element from the unsorted part.", best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
  insertion: { title: "Insertion Sort", description: "Builds the final sorted array one item at a time by repeatedly inserting a new element into the sorted portion.", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
  merge: { title: "Merge Sort", description: "Divides the array into halves, sorts them recursively, and then merges them back together.", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
  quick: { title: "Quick Sort", description: "Selects a pivot and partitions the array around it, recursively sorting the left and right sub-arrays.", best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)" }
};

const CODE_SNIPPETS = {
  bubble: [
    "for (let i = 0; i < n - 1; i++) {",
    "  for (let j = 0; j < n - i - 1; j++) {",
    "    if (array[j] > array[j + 1]) {",
    "      swap(j, j + 1);",
    "    }",
    "  }",
    "}"
  ],
  selection: [
    "for (let i = 0; i < n - 1; i++) {",
    "  let min = i;",
    "  for (let j = i + 1; j < n; j++) {",
    "    if (array[j] < array[min]) {",
    "      min = j;",
    "    }",
    "  }",
    "  if (min !== i) swap(i, min);",
    "}"
  ],
  insertion: [
    "for (let i = 1; i < n; i++) {",
    "  let key = array[i];",
    "  let j = i - 1;",
    "  while (j >= 0 && array[j] > key) {",
    "    array[j + 1] = array[j];",
    "    j--;",
    "  }",
    "  array[j + 1] = key;",
    "}"
  ],
  merge: [
    "function mergeSort(arr) {",
    "  if (arr.length <= 1) return arr;",
    "  const mid = Math.floor(arr.length / 2);",
    "  const left = mergeSort(arr.slice(0, mid));",
    "  const right = mergeSort(arr.slice(mid));",
    "  return merge(left, right);",
    "}"
  ],
  quick: [
    "function quickSort(arr, low, high) {",
    "  if (low < high) {",
    "    let pi = partition(arr, low, high);",
    "    quickSort(arr, low, pi - 1);",
    "    quickSort(arr, pi + 1, high);",
    "  }",
    "}"
  ]
};

export class SortingVisualizer {
  constructor() {
    this.canvas = document.getElementById("canvas");
    this.startBtn = document.getElementById("start");
    this.newArrayBtn = document.getElementById("new-array");
    this.resetBtn = document.getElementById("reset");
    this.sizeInput = document.getElementById("size");
    this.speedInput = document.getElementById("speed");
    this.codeViewer = document.querySelector("#code-viewer code");
    
    this.array = [];
    this.isSorting = false;
    this.algorithm = "bubble";
    this.comparisons = 0;
    this.swaps = 0;
    this.startTime = 0;
    this.elapsed = 0;
    this.runToken = 0;

    this.bindEvents();
    this.setAlgorithm("bubble");
    this.generateNewArray();
  }

  bindEvents() {
    document.querySelectorAll(".algo-btn").forEach((btn) => {
      btn.addEventListener("click", () => this.setAlgorithm(btn.dataset.algo));
    });
    this.startBtn.addEventListener("click", () => this.startSorting());
    this.newArrayBtn.addEventListener("click", () => this.generateNewArray());
    this.resetBtn.addEventListener("click", () => this.resetEngine());

    this.sizeInput.addEventListener("input", () => {
      document.getElementById("size-value").textContent = this.sizeInput.value;
      if (!this.isSorting) this.generateNewArray();
    });

    this.speedInput.addEventListener("input", () => {
      const v = Number(this.speedInput.value);
      document.getElementById("speed-value").textContent = v < 35 ? "Slow" : v < 70 ? "Medium" : "Fast";
    });
  }

  getDelay() { return Math.max(5, 105 - Number(this.speedInput.value)); }
  sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
  getBars() { return [...this.canvas.children]; }

  async highlightCode(lineIdx, token) {
    if (token !== this.runToken) return;
    const lines = this.codeViewer.children;
    for (let i = 0; i < lines.length; i++) {
      lines[i].classList.toggle("active", i === lineIdx);
    }
    // Small artificial delay for code readability
    await this.sleep(30);
  }

  randomArray() { return Array.from({ length: Number(this.sizeInput.value) }, () => Math.floor(Math.random() * 85) + 15); }

  renderArray() {
    this.canvas.innerHTML = "";
    this.array.forEach((value) => {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = `${value}%`;
      this.canvas.appendChild(bar);
    });
    document.getElementById("array-count").textContent = `${this.array.length} ELEMENTS`;
  }

  updateStats() {
    document.getElementById("comparisons").textContent = this.comparisons;
    document.getElementById("swaps").textContent = this.swaps;
    document.getElementById("time").textContent = `${this.elapsed.toFixed(2)}s`;
  }

  resetStats() { this.comparisons = 0; this.swaps = 0; this.elapsed = 0; this.updateStats(); }

  setControls(disabled) {
    this.startBtn.disabled = disabled;
    this.newArrayBtn.disabled = disabled;
    this.sizeInput.disabled = disabled;
    document.querySelectorAll(".algo-btn").forEach((btn) => { btn.disabled = disabled; });
  }

  setAlgorithm(algo) {
    if (this.isSorting) return;
    this.algorithm = algo;
    const info = ALGORITHM_DETAILS[algo];
    
    document.querySelectorAll(".algo-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.algo === algo));
    
    document.getElementById("algo-title").textContent = info.title;
    document.getElementById("algo-description").textContent = info.description;
    document.getElementById("complexity").textContent = info.avg;
    document.getElementById("best").textContent = info.best;
    document.getElementById("avg").textContent = info.avg;
    document.getElementById("worst").textContent = info.worst;
    document.getElementById("space").textContent = info.space;

    // Render Code
    this.codeViewer.innerHTML = CODE_SNIPPETS[algo].map((line, i) => 
      `<span class="code-line" data-line="${i}">${line}</span>`
    ).join("\n");
  }

  generateNewArray() {
    if (this.isSorting) return;
    this.runToken++;
    this.array = this.randomArray();
    this.resetStats();
    this.renderArray();
  }

  resetEngine() {
    this.runToken++;
    this.isSorting = false;
    this.setControls(false);
    this.array = this.randomArray();
    this.resetStats();
    this.renderArray();
    this.startBtn.textContent = "▶ START SORTING";
    if (this.codeViewer.children.length) {
      Array.from(this.codeViewer.children).forEach(el => el.classList.remove("active"));
    }
  }

  // --- Animation Primitives ---
  async compare(i, j, bars, token, lineIdx = null) {
    if (token !== this.runToken) throw new Error("Cancelled");
    if (lineIdx !== null) await this.highlightCode(lineIdx, token);
    
    this.comparisons++;
    bars[i].classList.add("comparing");
    bars[j].classList.add("comparing");
    this.updateStats();
    
    await this.sleep(this.getDelay());
    
    bars[i].classList.remove("comparing");
    bars[j].classList.remove("comparing");
    if (token !== this.runToken) throw new Error("Cancelled");
  }

  // Uses GSAP Timeline for perfect height syncing
  async swap(i, j, bars, token, lineIdx = null) {
    if (token !== this.runToken) throw new Error("Cancelled");
    if (lineIdx !== null) await this.highlightCode(lineIdx, token);

    bars[i].classList.add("swapping");
    bars[j].classList.add("swapping");
    
    [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
    this.swaps++;
    this.updateStats();

    await new Promise(resolve => {
      gsap.timeline({ onComplete: resolve })
        .to(bars[i], { height: `${this.array[i]}%`, duration: 0.1, ease: "power1.inOut" })
        .to(bars[j], { height: `${this.array[j]}%`, duration: 0.1, ease: "power1.inOut" }, "<");
    });

    bars[i].classList.remove("swapping");
    bars[j].classList.remove("swapping");
    await this.sleep(this.getDelay() / 2); // Small pause after swap
    if (token !== this.runToken) throw new Error("Cancelled");
  }

  async overwrite(i, val, bars, token, lineIdx = null) {
    if (token !== this.runToken) throw new Error("Cancelled");
    if (lineIdx !== null) await this.highlightCode(lineIdx, token);

    bars[i].classList.add("swapping");
    this.array[i] = val;
    this.swaps++;
    this.updateStats();

    await new Promise(resolve => {
      gsap.to(bars[i], { height: `${val}%`, duration: 0.1, ease: "power1.inOut", onComplete: resolve });
    });

    bars[i].classList.remove("swapping");
    await this.sleep(this.getDelay() / 2);
  }

  // --- Algorithms ---
  async bubbleSort(bars, token) {
    const n = this.array.length;
    for (let i = 0; i < n - 1; i++) {
      let changed = false;
      for (let j = 0; j < n - i - 1; j++) {
        await this.compare(j, j + 1, bars, token, 2);
        if (this.array[j] > this.array[j + 1]) {
          await this.swap(j, j + 1, bars, token, 3);
          changed = true;
        }
      }
      bars[n - i - 1].classList.add("sorted");
      if (!changed) break;
    }
    bars[0].classList.add("sorted");
  }

  async selectionSort(bars, token) {
    const n = this.array.length;
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      await this.highlightCode(1, token);
      for (let j = i + 1; j < n; j++) {
        await this.compare(min, j, bars, token, 3);
        if (this.array[j] < this.array[min]) {
          min = j;
          await this.highlightCode(4, token);
        }
      }
      if (min !== i) await this.swap(i, min, bars, token, 7);
      bars[i].classList.add("sorted");
    }
    bars[n - 1].classList.add("sorted");
  }

  async insertionSort(bars, token) {
    const n = this.array.length;
    for (let i = 1; i < n; i++) {
      let key = this.array[i];
      let j = i - 1;
      await this.highlightCode(1, token);
      
      while (j >= 0) {
        await this.compare(j, j + 1, bars, token, 3);
        if (this.array[j] > key) {
          await this.overwrite(j + 1, this.array[j], bars, token, 4);
          j--;
        } else {
          break;
        }
      }
      await this.overwrite(j + 1, key, bars, token, 7);
      bars.forEach((bar, idx) => { if (idx <= i) bar.classList.add("sorted"); });
    }
    bars.forEach(bar => bar.classList.add("sorted"));
  }

  // Merge and Quick Sort (Advanced implementation using tokens)
    async mergeSort(bars, token) {
    const merge = async (l, m, r) => {
      let left = this.array.slice(l, m + 1);
      let right = this.array.slice(m + 1, r + 1);
      let i = 0, j = 0, k = l;

      while (i < left.length && j < right.length) {
        if (token !== this.runToken) throw new Error('Cancelled');
        bars[k].classList.add('comparing');
        this.comparisons++;
        this.updateStats();
        await this.sleep(this.getDelay());

        if (left[i] <= right[j]) {
          await this.overwrite(k, left[i], bars, token);
          i++;
        } else {
          await this.overwrite(k, right[j], bars, token);
          j++;
        }
        bars[k].classList.remove('comparing');
        k++;
      }

      while (i < left.length) {
        await this.overwrite(k, left[i], bars, token);
        i++; k++;
      }
      while (j < right.length) {
        await this.overwrite(k, right[j], bars, token);
        j++; k++;
      }
    };

    const sort = async (l, r) => {
      if (l < r) {
        let m = Math.floor((l + r) / 2);
        await sort(l, m);
        await sort(m + 1, r);
        await merge(l, m, r);
      }
    };

    await sort(0, this.array.length - 1);
    bars.forEach(bar => bar.classList.add('sorted'));
  }

  async quickSort(bars, token) {
    const partition = async (low, high) => {
      let pivot = this.array[high];
      let i = low - 1;
      for (let j = low; j < high; j++) {
        await this.compare(j, high, bars, token);
        if (this.array[j] < pivot) {
          i++;
          await this.swap(i, j, bars, token);
        }
      }
      await this.swap(i + 1, high, bars, token);
      return i + 1;
    };

    const sort = async (low, high) => {
      if (low < high) {
        let pi = await partition(low, high);
        bars[pi].classList.add('sorted');
        await sort(low, pi - 1);
        await sort(pi + 1, high);
      } else if (low >= 0) {
        bars[low].classList.add('sorted');
      }
    };

    await sort(0, this.array.length - 1);
    bars.forEach(bar => bar.classList.add('sorted'));
  }


  async startSorting() {
    if (this.isSorting) return;
    this.isSorting = true;
    const token = ++this.runToken;
    
    this.setControls(true);
    this.startBtn.textContent = "SORTING...";
    this.resetStats();
    
    const bars = this.getBars();
    this.startTime = performance.now();

    try {
      if (this.algorithm === "bubble") await this.bubbleSort(bars, token);
      else if (this.algorithm === "selection") await this.selectionSort(bars, token);
      else if (this.algorithm === "insertion") await this.insertionSort(bars, token);
      else if (this.algorithm === "merge") await this.mergeSort(bars, token);
      else if (this.algorithm === "quick") await this.quickSort(bars, token);

      if (token === this.runToken) {
        // Final GSAP celebration animation
        gsap.fromTo(bars, 
          { y: -15 }, 
          { y: 0, duration: 0.3, stagger: 0.01, ease: "bounce.out" }
        );
      }
    } catch (error) {
      if (error.message !== "Cancelled") console.error(error);
    } finally {
      if (token === this.runToken) {
        this.elapsed = (performance.now() - this.startTime) / 1000;
        this.updateStats();
        this.isSorting = false;
        this.setControls(false);
        this.startBtn.textContent = "▶ START SORTING";
        Array.from(this.codeViewer.children).forEach(el => el.classList.remove("active"));
      }
    }
  }
}

export function initSortingVisualizer() {
  return new SortingVisualizer();
}