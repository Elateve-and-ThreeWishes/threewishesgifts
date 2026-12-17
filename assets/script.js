// Three Wishes Gifts — shared site behaviour

document.addEventListener("DOMContentLoaded", () => {
  // Sticky header shadow/blur
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        toggle.classList.remove("open");
        links.classList.remove("open");
      })
    );
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // Twinkling star fields
  document.querySelectorAll("[data-stars]").forEach((sky) => {
    const count = parseInt(sky.dataset.stars, 10) || 10;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("i");
      star.style.top = Math.random() * 100 + "%";
      star.style.left = Math.random() * 100 + "%";
      star.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
      const scale = (0.5 + Math.random() * 1).toFixed(2);
      star.style.transform = `scale(${scale})`;
      sky.appendChild(star);
    }
  });
  // Slider (home page books): scroll-snap slides + arrows + dots + gentle auto-advance
  document.querySelectorAll("[data-slider]").forEach((root) => {
    const track = root.querySelector(".slides");
    const slides = [...root.querySelectorAll(".slide")];
    const dotsEl = root.querySelector(".dots");
    if (!track || slides.length < 2) return;
    let idx = 0, timer = null, paused = false;
    const dots = slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Show slide " + (i + 1));
      b.addEventListener("click", () => { go(i); stop(); });
      dotsEl && dotsEl.appendChild(b);
      return b;
    });
    const mark = () => dots.forEach((d, i) => d.classList.toggle("on", i === idx));
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[idx].offsetLeft - track.offsetLeft, behavior: "smooth" });
      mark();
    }
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== idx && i >= 0 && i < slides.length) { idx = i; mark(); }
    }, { passive: true });
    root.querySelector("[data-prev]")?.addEventListener("click", () => { go(idx - 1); stop(); });
    root.querySelector("[data-next]")?.addEventListener("click", () => { go(idx + 1); stop(); });
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function start() { if (reduce || timer) return; timer = setInterval(() => { if (!paused) go(idx + 1); }, 7000); }
    function stop() { clearInterval(timer); timer = null; }
    ["mouseenter", "focusin", "touchstart"].forEach((e) => root.addEventListener(e, () => { paused = true; }, { passive: true }));
    ["mouseleave", "focusout"].forEach((e) => root.addEventListener(e, () => { paused = false; }));
    mark();
    start();
  });

  // Mobile quick buttons: jump between the two halves of the site
  if (!document.querySelector(".dock") && !/^\/(solve|solve-)/.test(location.pathname)) {
    const path = location.pathname;
    const onStore = /\/shop(\.html)?\/?$/.test(path);
    const onBooks = /^\/books/.test(path);
    const dock = document.createElement("div");
    dock.className = "dock";
    dock.innerHTML =
      '<a href="/shop.html" class="' + (onStore ? "here" : "") + '">🛍 Online Store</a>' +
      '<a href="/books/" class="' + (onBooks ? "here" : "") + '">📚 Books</a>';
    document.body.appendChild(dock);
  }
});
