export function initDOMFeatures() {
  const counter = document.getElementById("counter");
  const target = +counter.dataset.target;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        let current = 0;
        const step = target / 120;
        const tick = () => {
          current += step;
          if (current < target) { counter.textContent = Math.floor(current); requestAnimationFrame(tick); } 
          else { counter.textContent = target.toLocaleString(); }
        };
        tick();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  observer.observe(counter);
  const cursor = document.getElementById("cursor");
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  window.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  const follow = () => {
    curX += (mouseX - curX) * 0.15;
    curY += (mouseY - curY) * 0.15;
    cursor.style.left = curX + "px";
    cursor.style.top = curY + "px";
    requestAnimationFrame(follow);
  };
  follow();
  document.getElementById("cta").addEventListener("click", () => {
    const cards = document.querySelector(".cards");
    const newCard = document.createElement("div");
    newCard.className = "card";
    newCard.textContent = String(cards.children.length + 1).padStart(2, "0");
    cards.appendChild(newCard);
    newCard.classList.add("reveal");
    requestAnimationFrame(() => newCard.classList.add("visible"));
  });
}