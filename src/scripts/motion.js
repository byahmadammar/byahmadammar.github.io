const { gsap } = globalThis;
const motion = gsap?.matchMedia();
const revealedSections = new WeakSet();
let introPlayed = false;

motion?.add("(prefers-reduced-motion: no-preference)", (context) => {
  if (!introPlayed) {
    introPlayed = true;
    if (!location.hash && window.scrollY < 24) {
      gsap.from(".masthead-intro > *, .masthead-selected", {
        opacity: 0.65,
        y: 10,
        duration: 0.46,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
    }
  }

  if (typeof IntersectionObserver !== "function") return;

  context.add("revealSection", (section) => {
    gsap.from(section, {
      opacity: 0.72,
      y: 12,
      duration: 0.42,
      ease: "power2.out",
      clearProps: "opacity,transform",
    });
  });

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      revealedSections.add(entry.target);
      context.revealSection(entry.target);
    }
  }, { rootMargin: "0px 0px -10% 0px" });

  const sections = document.querySelectorAll(".section-header, .section--contact .section-heading-group");
  for (const section of sections) {
    if (!revealedSections.has(section) && section.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(section);
    }
  }

  return () => observer.disconnect();
});
