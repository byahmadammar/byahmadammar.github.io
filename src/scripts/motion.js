const { gsap } = globalThis;
const motion = gsap?.matchMedia();
const revealedItems = new WeakSet();
let introPlayed = false;

motion?.add("(prefers-reduced-motion: no-preference)", (context) => {
  if (!introPlayed) {
    introPlayed = true;
    if (!location.hash && window.scrollY < 24) {
      const intro = gsap.utils.toArray(".masthead-intro > *, .selected-index-label, .selected-index-item")
        .filter((item) => item.getBoundingClientRect().top < window.innerHeight);
      intro.forEach((item) => revealedItems.add(item));
      gsap.from(intro, {
        opacity: 0.48,
        y: 20,
        duration: 0.58,
        stagger: 0.065,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
    }
  }

  if (typeof IntersectionObserver !== "function") return;

  context.add("revealItem", (item) => {
    gsap.from(item, {
      opacity: 0.52,
      y: 24,
      duration: 0.55,
      ease: "power2.out",
      clearProps: "opacity,transform",
    });
  });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      revealedItems.add(entry.target);
      context.revealItem(entry.target);
    }
  }, { rootMargin: "0px 0px -10% 0px" });

  const items = document.querySelectorAll(".selected-index-item, .section-header, .case-study, .section--contact .section-heading-group");
  for (const item of items) {
    if (!revealedItems.has(item) && item.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(item);
    }
  }

  const events = new AbortController();
  const eventOptions = { passive: true, signal: events.signal };
  let pressedPreview = null;
  const releasePreview = () => {
    pressedPreview?.classList.remove("is-touch-pressed");
    pressedPreview = null;
  };

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    releasePreview();
    pressedPreview = event.target.closest(".artifact-shot-trigger");
    pressedPreview?.classList.add("is-touch-pressed");
  }, eventOptions);
  document.addEventListener("pointerup", releasePreview, eventOptions);
  document.addEventListener("pointercancel", releasePreview, eventOptions);
  window.addEventListener("blur", releasePreview, eventOptions);

  return () => {
    events.abort();
    releasePreview();
    observer.disconnect();
  };
});
