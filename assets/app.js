const SELECTORS = {
  focusable:
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
};

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function initHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  const syncHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

function initProofModal() {
  const modal = document.getElementById("proof-modal");
  const image = modal?.querySelector(".modal-image");
  const caption = modal?.querySelector(".modal-caption");
  const closeButton = modal?.querySelector(".modal-close");
  const openers = document.querySelectorAll("[data-modal-open]");
  let lastFocused = null;

  if (!modal || !image || !caption || !closeButton || openers.length === 0) return;

  const openModal = (opener) => {
    lastFocused = opener;
    image.src = opener.dataset.image ?? "";
    image.alt = opener.dataset.alt ?? "";
    caption.textContent = opener.dataset.caption ?? "";
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeButton.focus();
  };

  const closeModal = () => {
    if (modal.getAttribute("aria-hidden") === "true") return;
    modal.setAttribute("aria-hidden", "true");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    lastFocused?.focus();
  };

  const trapFocus = (event) => {
    if (event.key !== "Tab" || modal.getAttribute("aria-hidden") === "true") return;

    const focusable = [...modal.querySelectorAll(SELECTORS.focusable)].filter(
      (element) => !element.hasAttribute("hidden"),
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable.at(-1);

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  openers.forEach((opener) => {
    opener.addEventListener("click", () => openModal(opener));
  });

  modal.querySelectorAll("[data-modal-close]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
      event.preventDefault();
      closeModal();
      return;
    }
    trapFocus(event);
  });
}

function initRevealObserver() {
  const elements = document.querySelectorAll(".reveal");

  const showAll = () => {
    elements.forEach((element) => element.classList.add("is-visible"));
  };

  if (motionQuery.matches || !("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.08,
    },
  );

  elements.forEach((element) => observer.observe(element));
}

function initPayoutCounters() {
  const panel = document.querySelector("#dowod .evidence-panel");
  const counters = [...(panel?.querySelectorAll("[data-payout-counter]") ?? [])];
  if (!panel || counters.length === 0) return;

  const formatter = new Intl.NumberFormat("pl-PL", { useGrouping: "always" });
  const targets = counters.map((counter) =>
    Number.parseInt(counter.dataset.target, 10),
  );
  const duration = 1200;
  let frameId = 0;

  const render = (progress) => {
    counters.forEach((counter, index) => {
      const value = Math.round(targets[index] * progress);
      counter.textContent = `${formatter.format(value)} USD`;
    });
  };

  const cancel = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
  };

  const showFinal = () => {
    cancel();
    render(1);
  };

  if (motionQuery.matches || !("IntersectionObserver" in window)) {
    showFinal();
    return;
  }

  const reset = () => {
    cancel();
    render(0);
  };

  const start = () => {
    reset();
    let startedAt = null;

    const tick = (time) => {
      startedAt ??= time;
      const elapsed = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - (1 - elapsed) ** 3;
      render(eased);

      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        frameId = 0;
      }
    };

    frameId = requestAnimationFrame(tick);
  };

  reset();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
        start();
      } else {
        reset();
      }
    },
    { threshold: [0, 0.25] },
  );

  observer.observe(panel);
}

function initSednoLoop() {
  const diagram = document.querySelector(".mechanism .loop-diagram");
  if (!diagram) return;

  const svg = diagram.querySelector(".loop-connectors");
  const namespace = "http://www.w3.org/2000/svg";
  const steps = [
    { n: "1", node: "1", side: "left", color: "blue" },
    { n: "2", node: "2", side: "left", color: "blue" },
    { n: "3", node: "3", side: "left", color: "blue" },
    { n: "4", node: "4", side: "right", color: "blue" },
    { n: "5", node: "5", side: "right", color: "blue" },
    { n: "6", node: "6", side: "right", color: "gold" },
  ];
  const items = steps.map((step) => {
    const card = diagram.querySelector(`.loop-card[data-step="${step.n}"]`);
    const node = diagram.querySelector(
      `.loop-node-dot[data-node="${step.node}"] .loop-node-ring`,
    );
    const glow = document.createElementNS(namespace, "path");
    const line = document.createElementNS(namespace, "path");
    const dot = document.createElementNS(namespace, "circle");
    glow.setAttribute("class", `conn-glow conn-${step.color}`);
    line.setAttribute("class", `conn-line conn-${step.color}`);
    dot.setAttribute("class", `conn-dot conn-${step.color}`);
    dot.setAttribute("r", "4");
    svg.append(glow, line, dot);
    return { step, card, node, glow, line, dot };
  });

  const draw = () => {
    const diagramRect = diagram.getBoundingClientRect();
    if (!diagramRect.width || getComputedStyle(svg).display === "none") return;
    svg.setAttribute("viewBox", `0 0 ${diagramRect.width} ${diagramRect.height}`);
    svg.setAttribute("width", String(diagramRect.width));
    svg.setAttribute("height", String(diagramRect.height));

    items.forEach((item) => {
      if (!item.card || !item.node) return;
      const cardRect = item.card.getBoundingClientRect();
      const nodeRect = item.node.getBoundingClientRect();
      const isLeft = item.step.side === "left";
      const startX = (isLeft ? cardRect.right : cardRect.left) - diagramRect.left;
      const startY = cardRect.top + cardRect.height / 2 - diagramRect.top;
      const nodeCenterX = nodeRect.left + nodeRect.width / 2 - diagramRect.left;
      const nodeCenterY = nodeRect.top + nodeRect.height / 2 - diagramRect.top;
      const nodeRadius = nodeRect.width / 2;
      const endX = nodeCenterX + (isLeft ? -nodeRadius : nodeRadius);
      const endY = nodeCenterY;
      const gap = 34;
      const middleX = isLeft ? startX + gap : startX - gap;
      const pathData = `M ${startX} ${startY} H ${middleX} V ${endY} H ${endX}`;
      item.glow.setAttribute("d", pathData);
      item.line.setAttribute("d", pathData);
      item.dot.setAttribute("cx", String(startX));
      item.dot.setAttribute("cy", String(startY));
    });
  };

  let frameId = 0;
  const schedule = () => {
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(draw);
  };

  schedule();
  window.addEventListener("load", schedule);
  window.addEventListener("resize", schedule);
  document.fonts?.ready.then(schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(diagram);

  const flow = diagram.querySelector(".loop-flow");
  const orbit = diagram.querySelector(".loop-orbit");
  const arrows = [...diagram.querySelectorAll(".loop-arrows path")];
  const nodes = [...diagram.querySelectorAll(".loop-node-dot[data-node]")];
  const gold = diagram.querySelector(".loop-goldarrow");
  const reduceMotion = motionQuery.matches;

  if (!flow || !orbit || arrows.length === 0 || reduceMotion || !orbit.getTotalLength) return;

  const pathLength = 2760;
  const period = 9000;
  const windowSize = 0.07;
  const orbitLength = orbit.getTotalLength();
  const samples = 1000;
  const points = [];

  for (let index = 0; index <= samples; index += 1) {
    points.push(orbit.getPointAtLength((index / samples) * orbitLength));
  }

  const fractionOf = (x, y) => {
    let bestDistance = Number.POSITIVE_INFINITY;
    let bestFraction = 0;
    for (let index = 0; index <= samples; index += 1) {
      const deltaX = points[index].x - x;
      const deltaY = points[index].y - y;
      const distance = deltaX * deltaX + deltaY * deltaY;
      if (distance < bestDistance) {
        bestDistance = distance;
        bestFraction = index / samples;
      }
    }
    return bestFraction;
  };

  arrows.forEach((arrow) => {
    arrow._flowFraction = fractionOf(
      Number(arrow.getAttribute("data-ax")),
      Number(arrow.getAttribute("data-ay")),
    );
  });
  nodes.forEach((node) => {
    const circle = node.querySelector(".loop-node-ring");
    node._flowFraction = fractionOf(
      Number(circle.getAttribute("cx")),
      Number(circle.getAttribute("cy")),
    );
  });

  const goldFraction = fractionOf(500, 50);
  const circularDistance = (a, b) => {
    const distance = Math.abs(a - b);
    return distance > 0.5 ? 1 - distance : distance;
  };
  const smooth = (value) =>
    value <= 0 ? 0 : value >= 1 ? 1 : value * value * (3 - 2 * value);
  const color = (value) =>
    `rgb(${Math.round(194 + 61 * value)},${Math.round(74 + 127 * value)},${Math.round(92 + 122 * value)})`;

  const tick = (time) => {
    const brightFraction = 1 - ((time % period) / period);
    flow.style.strokeDashoffset = (-brightFraction * pathLength).toFixed(1);

    arrows.forEach((arrow) => {
      const intensity = smooth(
        1 - circularDistance(arrow._flowFraction, brightFraction) / windowSize,
      );
      arrow.style.fill = color(intensity);
      arrow.style.filter =
        intensity > 0.02
          ? `drop-shadow(0 0 ${(9 * intensity).toFixed(1)}px rgba(224,17,58,${intensity.toFixed(2)}))`
          : "none";
    });

    nodes.forEach((node) => {
      const isOn =
        circularDistance(node._flowFraction, brightFraction) < windowSize * 0.9;
      if (isOn !== node._isOn) {
        node.classList.toggle("node-lit", isOn);
        node._isOn = isOn;
      }
    });

    const goldIntensity = smooth(
      1 - circularDistance(goldFraction, brightFraction) / (windowSize * 1.7),
    );
    if (gold) {
      gold.style.opacity = (0.5 + 0.5 * goldIntensity).toFixed(2);
      gold.style.filter =
        goldIntensity > 0.02
          ? `drop-shadow(0 0 ${(12 * goldIntensity).toFixed(1)}px rgba(255,150,40,${goldIntensity.toFixed(2)}))`
          : "none";
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

function syncReducedMotion() {
  const video = document.querySelector(".loop-brain-vid");
  if (!video) return;

  const sync = () => {
    if (motionQuery.matches) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  };

  sync();
  motionQuery.addEventListener("change", sync);
}

function init() {
  document.documentElement.classList.add("js");
  initHeader();
  initProofModal();
  initRevealObserver();
  initPayoutCounters();
  initSednoLoop();
  syncReducedMotion();
}

init();

export {
  initPayoutCounters,
  initSednoLoop,
  initProofModal,
  initRevealObserver,
  syncReducedMotion,
};
