const signatures = document.querySelectorAll(".signature");

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("arriving");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });

  signatures.forEach((signature) => observer.observe(signature));
}
