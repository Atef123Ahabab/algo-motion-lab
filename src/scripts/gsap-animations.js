import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function initGSAPAnimations() {
  const title = document.querySelector(".hero-title");
  if (title) {
    const text = title.textContent;
    title.innerHTML = "";
    text.split("").forEach((char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      title.appendChild(span);
    });
    gsap.from(".hero-title span", { y: 120, opacity: 0, rotateX: -90, stagger: 0.04, duration: 1, ease: "back.out(1.7)", delay: 0.2 });
  }
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero .eyebrow", { y: 20, opacity: 0, duration: 0.7 })
    .from(".hero-sub", { y: 20, opacity: 0, duration: 0.8 }, "-=0.3")
    .from(".hero-actions .btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4");
  gsap.from(".card", { scrollTrigger: { trigger: ".cards", start: "top 85%", toggleActions: "play none none reverse" }, y: 60, opacity: 0, rotate: -4, stagger: 0.1, duration: 0.8, ease: "power3.out" });
  gsap.to(".card", { y: -8, duration: 2.4, stagger: 0.18, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 });
  gsap.utils.toArray(".section-head").forEach((head) => {
    gsap.from(head.children, { scrollTrigger: { trigger: head, start: "top 85%" }, y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" });
  });
  gsap.from(".learn-card", { scrollTrigger: { trigger: ".learn-grid", start: "top 85%" }, y: 40, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out" });
  gsap.from(".dashboard", { scrollTrigger: { trigger: ".dashboard", start: "top 85%" }, y: 40, opacity: 0, duration: 0.9, ease: "power3.out" });
  gsap.from(".motion-extras", { scrollTrigger: { trigger: ".motion-extras", start: "top 90%" }, y: 30, opacity: 0, duration: 0.8, ease: "power3.out" });
}
